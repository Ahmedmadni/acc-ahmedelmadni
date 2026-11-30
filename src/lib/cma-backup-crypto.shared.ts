import { MAX_BACKUP_BYTES } from "./cma-progress-backup.shared";

export const ENCRYPTED_FORMAT = "cma-local-progress-encrypted";
export const BACKUP_KDF_ITERATIONS = 600000;
export const MAX_ENCRYPTED_BYTES = Math.ceil((MAX_BACKUP_BYTES+16)/3)*4+1024;
const aad = new TextEncoder().encode("cma-local-progress-encrypted:v1:PBKDF2-SHA256:600000:AES-256-GCM");
const encoder = new TextEncoder();
const decoder = new TextDecoder("utf-8",{fatal:true});
export function validBackupPassword(password:string){
  return password.length<=1024 && Array.from(password).length>=12;
}
function requireCrypto(){
  if(!globalThis.crypto?.subtle)throw Error("Secure Web Crypto unavailable");
  return globalThis.crypto;
}
function base64(bytes:Uint8Array){
  let binary="";
  for(let i=0;i<bytes.length;i+=8192)binary+=String.fromCharCode(...bytes.subarray(i,i+8192));
  return btoa(binary);
}
function decode64(value:unknown,max:number){
  if(typeof value!=="string"||value.length>Math.ceil(max/3)*4||!/^(?:[A-Za-z0-9+/]{4})*(?:[A-Za-z0-9+/]{2}==|[A-Za-z0-9+/]{3}=)?$/.test(value))throw Error("Invalid encoding");
  const binary=atob(value);
  const bytes=new Uint8Array(binary.length);
  for(let i=0;i<binary.length;i++)bytes[i]=binary.charCodeAt(i);
  if(bytes.length>max||base64(bytes)!==value)throw Error("Invalid encoding");
  return bytes;
}
async function derive(password:string,salt:Uint8Array<ArrayBuffer>,usage:"encrypt"|"decrypt"){
  if(!validBackupPassword(password))throw Error("Password length");
  const crypto=requireCrypto();
  const material=await crypto.subtle.importKey("raw",encoder.encode(password),"PBKDF2",false,["deriveKey"]);
  return crypto.subtle.deriveKey({name:"PBKDF2",hash:"SHA-256",salt,iterations:BACKUP_KDF_ITERATIONS},material,{name:"AES-GCM",length:256},false,[usage]);
}
export function isEncryptedBackup(raw:string){
  try{return JSON.parse(raw)?.format===ENCRYPTED_FORMAT;}catch{return false;}
}
export async function encryptBackup(raw:string,password:string){
  const plaintext=encoder.encode(raw);
  if(!plaintext.length||plaintext.length>MAX_BACKUP_BYTES)throw Error("Size limit");
  const crypto=requireCrypto();
  const salt=crypto.getRandomValues(new Uint8Array(16));
  const iv=crypto.getRandomValues(new Uint8Array(12));
  const key=await derive(password,salt,"encrypt");
  const ciphertext=await crypto.subtle.encrypt({name:"AES-GCM",iv,additionalData:aad,tagLength:128},key,plaintext);
  return JSON.stringify({format:ENCRYPTED_FORMAT,version:1,kdf:"PBKDF2-SHA256",iterations:BACKUP_KDF_ITERATIONS,cipher:"AES-256-GCM",salt:base64(salt),iv:base64(iv),ciphertext:base64(new Uint8Array(ciphertext))});
}
export async function decryptBackup(raw:string,password:string){
  if(encoder.encode(raw).length>MAX_ENCRYPTED_BYTES)throw Error("Size limit");
  const v=JSON.parse(raw);
  if(!v||typeof v!=="object"||Array.isArray(v)||Object.keys(v).length!==8||v.format!==ENCRYPTED_FORMAT||v.version!==1||v.kdf!=="PBKDF2-SHA256"||v.iterations!==BACKUP_KDF_ITERATIONS||v.cipher!=="AES-256-GCM")throw Error("Unsupported encrypted backup");
  const salt=decode64(v.salt,16),iv=decode64(v.iv,12),ciphertext=decode64(v.ciphertext,MAX_BACKUP_BYTES+16);
  if(salt.length!==16||iv.length!==12||ciphertext.length<=16)throw Error("Invalid encrypted backup");
  const key=await derive(password,salt,"decrypt");
  const plaintext=await requireCrypto().subtle.decrypt({name:"AES-GCM",iv,additionalData:aad,tagLength:128},key,ciphertext);
  if(plaintext.byteLength>MAX_BACKUP_BYTES)throw Error("Size limit");
  return decoder.decode(plaintext);
}
