export const BACKUP_FORMAT = "cma-local-progress";
export const BACKUP_VERSION = 1;
export const MAX_BACKUP_BYTES = 2 * 1024 * 1024;
export const MAX_BACKUP_ENTRIES = 520;
type Entry = {key:string; value:unknown};
export type ProgressBackup = {format:typeof BACKUP_FORMAT;version:typeof BACKUP_VERSION;createdAt:number;entries:Entry[]};
export type BackupStorage = Pick<Storage,"length"|"key"|"getItem"|"setItem"|"removeItem">;
export type ValidateEntry = (key:string,value:unknown)=>boolean;
const object=(v:unknown):v is Record<string,unknown>=>!!v&&typeof v==="object"&&!Array.isArray(v);
export function equalBackupValue(a:unknown,b:unknown):boolean{
  if(a===b)return true;
  if(Array.isArray(a)&&Array.isArray(b))return a.length===b.length&&a.every((v,i)=>equalBackupValue(v,b[i]));
  if(!object(a)||!object(b))return false;
  const keys=Object.keys(a);
  return keys.length===Object.keys(b).length&&keys.every(key=>Object.hasOwn(b,key)&&equalBackupValue(a[key],b[key]));
}
export function makeBackup(storage:BackupStorage,isAllowed:(key:string)=>boolean,validate:ValidateEntry,now:number):ProgressBackup{
  const entries:Entry[]=[];
  for(let i=0;i<storage.length;i++){
    const key=storage.key(i);
    if(!key||!isAllowed(key))continue;
    const raw=storage.getItem(key);
    if(raw===null)continue;
    const value:unknown=JSON.parse(raw);
    if(!validate(key,value))throw Error("Invalid progress entry: "+key);
    entries.push({key,value});
  }
  entries.sort((a,b)=>a.key.localeCompare(b.key));
  const backup:ProgressBackup={format:BACKUP_FORMAT,version:BACKUP_VERSION,createdAt:now,entries};
  // Ensure the generated file meets the same size and structure limits as imports.
  return parseBackup(JSON.stringify(backup),isAllowed,validate);
}
export function parseBackup(raw:string,isAllowed:(key:string)=>boolean,validate:ValidateEntry):ProgressBackup{
  if(new TextEncoder().encode(raw).length>MAX_BACKUP_BYTES)throw Error("Backup exceeds size limit");
  const data:unknown=JSON.parse(raw);
  if(!object(data)||data.format!==BACKUP_FORMAT||data.version!==BACKUP_VERSION||
    typeof data.createdAt!=="number"||!Number.isSafeInteger(data.createdAt)||data.createdAt<=0||data.createdAt>8.64e15||
    !Array.isArray(data.entries)||data.entries.length>MAX_BACKUP_ENTRIES)throw Error("Unsupported or malformed backup");
  if(Object.keys(data).length!==4)throw Error("Unexpected backup metadata");
  const seen=new Set<string>();
  const entries:Entry[]=[];
  for(const entry of data.entries){
    if(!object(entry)||Object.keys(entry).length!==2||typeof entry.key!=="string"||!Object.hasOwn(entry,"value")||!isAllowed(entry.key)||seen.has(entry.key))
      throw Error("Unknown or duplicate backup entry");
    if(!validate(entry.key,entry.value))throw Error("Invalid or outdated progress entry: "+entry.key);
    seen.add(entry.key);
    entries.push({key:entry.key,value:entry.value});
  }
  return {format:BACKUP_FORMAT,version:BACKUP_VERSION,createdAt:data.createdAt,entries};
}
/** Restore only keys explicitly contained in the validated backup; missing keys are untouched.
 * A write failure triggers rollback. Browser storage is not transactional across tabs. */
export type RestorePreview = {key:string;raw:string|null;status:"new"|"replace"|"unchanged"}[];
/** Capture only the target keys. The raw values are kept in memory, never displayed. */
export function previewRestore(storage:BackupStorage,backup:ProgressBackup):RestorePreview{
  return backup.entries.map(entry=>{
    const raw=storage.getItem(entry.key);
    let status:RestorePreview[number]["status"]=raw===null?"new":"replace";
    if(raw!==null)try{if(equalBackupValue(JSON.parse(raw),entry.value))status="unchanged";}catch{/* malformed existing record will be replaced */}
    return {key:entry.key,raw,status};
  });
}
export function inspectProgress(storage:BackupStorage,isAllowed:(key:string)=>boolean,validate:ValidateEntry){
  const records:{key:string;bytes:number;valid:boolean}[]=[];
  for(let i=0;i<storage.length;i++){
    const key=storage.key(i);
    if(!key||!isAllowed(key))continue;
    const raw=storage.getItem(key);
    if(raw===null)continue;
    let valid=false;
    try{valid=validate(key,JSON.parse(raw));}catch{/* report incompatible record */}
    records.push({key,bytes:new TextEncoder().encode(raw).length,valid});
  }
  return records.sort((a,b)=>a.key.localeCompare(b.key));
}
export function restoreBackup(storage:BackupStorage,backup:ProgressBackup,expected?:RestorePreview){
  const before=backup.entries.map(entry=>({key:entry.key,raw:storage.getItem(entry.key)}));
  if(expected&&(expected.length!==before.length||before.some(row=>!expected.some(old=>old.key===row.key&&old.raw===row.raw))))return {ok:false,rollbackFailed:false,conflict:true};
  const written:string[]=[];
  try{
    for(const entry of backup.entries){
      const previous=before.find(row=>row.key===entry.key)!;
      if(previous.raw!==null){try{if(equalBackupValue(JSON.parse(previous.raw),entry.value))continue;}catch{/* replace invalid JSON */}}
      storage.setItem(entry.key,JSON.stringify(entry.value));
      written.push(entry.key);
    }
  }catch{
    let rollbackFailed=false;
    for(const key of written.reverse()){
      const previous=before.find(row=>row.key===key)!;
      try{if(previous.raw===null)storage.removeItem(key);else storage.setItem(key,previous.raw);}catch{rollbackFailed=true;}
    }
    return {ok:false,rollbackFailed,conflict:false};
  }
  return {ok:true,rollbackFailed:false,conflict:false};
}
