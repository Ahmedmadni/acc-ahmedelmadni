import {useState,useRef} from "react";
import {makeBackup,parseBackup,restoreBackup,previewRestore,inspectProgress,MAX_BACKUP_BYTES,type ProgressBackup,type RestorePreview} from "@/lib/cma-progress-backup.shared";
import {encryptBackup,decryptBackup,isEncryptedBackup,validBackupPassword,MAX_ENCRYPTED_BYTES} from "@/lib/cma-backup-crypto.shared";
import {allowedProgressKey,validateProgressEntry} from "@/lib/cma-progress-backup-validation";

export function CmaProgressBackup({lang}:{lang:"ar"|"en"}){
  const ar=lang==="ar";
  const [preview,setPreview]=useState<ProgressBackup|null>(null);
  const [message,setMessage]=useState("");
  const [changes,setChanges]=useState<RestorePreview|null>(null);
  const [inventory,setInventory]=useState<ReturnType<typeof inspectProgress>|null>(null);
  const [inventoryError,setInventoryError]=useState(false);
  const [busy,setBusy]=useState(false);
  const [restored,setRestored]=useState(false);
  const [exportPassword,setExportPassword]=useState("");
  const [exportConfirm,setExportConfirm]=useState("");
  const [encryptedRaw,setEncryptedRaw]=useState<string|null>(null);
  const [importPassword,setImportPassword]=useState("");
  const [exporting,setExporting]=useState(false);
  const fileInput=useRef<HTMLInputElement>(null);
  const generation=useRef(0);
  const button="min-h-11 rounded-lg border border-[#A88765]/40 bg-white px-3 py-2 text-sm font-bold disabled:opacity-50";
  const refreshInventory=()=>{
    try{setInventory(inspectProgress(window.localStorage,allowedProgressKey,validateProgressEntry));setInventoryError(false);}
    catch{setInventory(null);setInventoryError(true);}
  };
  const categories=[
    {id:"practice",label:ar?"تدريب الموضوعات":"Topic practice",matches:(k:string)=>k==="cma-topic-practice-v1"},
    {id:"exams",label:ar?"الاختبارات والتدريب المخصص":"Exams and personalized practice",matches:(k:string)=>["cma-personalized-session-v1","cma-timed-mock-v1","cma-case-practice-v1","cma-comprehensive-practice-v1"].includes(k)},
    {id:"flashcards",label:ar?"بطاقات المراجعة":"Flashcards",matches:(k:string)=>k.startsWith("cma-flashcards-v1:")},
    {id:"plans",label:ar?"الجداول الأسبوعية":"Weekly schedules",matches:(k:string)=>k.startsWith("cma-weekly-plan-v1:")},
    {id:"timer",label:ar?"المؤقت":"Study timer",matches:(k:string)=>k==="cma-study-timer-v1"},
  ];
  const download=async(encrypted=false)=>{
    if(exporting||busy)return;
    setMessage("");
    if(encrypted&&(!validBackupPassword(exportPassword)||exportPassword!==exportConfirm)){setMessage(ar?"استخدم عبارة مرور من 12 حرفًا على الأقل وتأكد من تطابقها.":"Use a matching passphrase of at least 12 characters.");return;}
    setExporting(true);
    try{
      const backup=makeBackup(window.localStorage,allowedProgressKey,validateProgressEntry,Date.now());
      if(!backup.entries.length){setMessage(ar?"لا توجد بيانات تقدم محفوظة للتصدير.":"No saved progress to export.");return;}
      const raw=JSON.stringify(backup);
      const payload=encrypted?await encryptBackup(raw,exportPassword):raw;
      const url=URL.createObjectURL(new Blob([payload],{type:"application/json"}));
      const a=document.createElement("a");
      a.href=url;a.download="cma-progress-"+new Date().toISOString().slice(0,10)+(encrypted?"-encrypted.json":".json");
      document.body.appendChild(a);a.click();a.remove();
      window.setTimeout(()=>URL.revokeObjectURL(url),1000);
      setExportPassword("");setExportConfirm("");
      setMessage(ar?"تم تجهيز ملف النسخة الاحتياطية.":"Backup file prepared.");
    }catch{setMessage(ar?"تعذر إنشاء النسخة: بعض البيانات غير متوافقة أو التخزين غير متاح. لم تتغير بياناتك.":"Backup could not be created: some data is incompatible or storage unavailable. Your records were not changed.");}
    finally{setExporting(false);}
  };
  const selectFile=async(file:File|undefined)=>{
    const request=++generation.current;
    setPreview(null);setChanges(null);setEncryptedRaw(null);setImportPassword("");setMessage("");
    if(!file){setBusy(false);return;}
    setBusy(true);
    try{
      if(file.size>MAX_ENCRYPTED_BYTES)throw Error("size");
      const raw=await file.text();
      if(request!==generation.current)return;
      if(isEncryptedBackup(raw)){setEncryptedRaw(raw);return;}
      const next=parseBackup(raw,allowedProgressKey,validateProgressEntry);
      if(request!==generation.current)return;
      if(!next.entries.length)throw Error("empty");
      const diff=previewRestore(window.localStorage,next);
      setChanges(diff);setPreview(next);
    }catch{if(request===generation.current)setMessage(ar?"الملف غير صالح أو غير متوافق مع المحتوى الحالي، أو يتجاوز الحد المسموح. لم تُستبدل أي بيانات.":"Invalid or incompatible backup, or too large. No records were replaced.");}
    finally{if(request===generation.current)setBusy(false);}
  };
  const unlock=async()=>{
    if(!encryptedRaw||busy||exporting)return;
    const request=++generation.current;
    setBusy(true);setMessage("");setPreview(null);setChanges(null);
    try{
      const raw=await decryptBackup(encryptedRaw,importPassword);
      const next=parseBackup(raw,allowedProgressKey,validateProgressEntry);
      if(!next.entries.length)throw Error("empty");
      if(request!==generation.current)return;
      setChanges(previewRestore(window.localStorage,next));setPreview(next);
      setEncryptedRaw(null);setImportPassword("");
    }catch{if(request===generation.current){setImportPassword("");setMessage(ar?"تعذر فك التشفير: كلمة مرور خاطئة أو ملف تالف أو غير متوافق. لم تتغير البيانات.":"Unable to decrypt: incorrect password, damaged or incompatible file. No records changed.");}}
    finally{if(request===generation.current)setBusy(false);}
  };
  const restore=()=>{
    if(!preview||!changes||busy||exporting||restored)return;
    if(!window.confirm(ar?"سيتم استبدال السجلات الموجودة في الملف فقط، ثم إعادة تحميل الصفحة. احفظ أي عمل غير محفوظ وأغلق التبويبات الأخرى قبل المتابعة. هل تريد الاستعادة؟":"Only records contained in the file will be replaced, then the page will reload. Save other work and close other tabs first. Restore now?"))return;
    try{
      // Check again immediately before writing, then restore only the validated allowlist.
      const checked=parseBackup(JSON.stringify(preview),allowedProgressKey,validateProgressEntry);
      const result=restoreBackup(window.localStorage,checked,changes);
      if(result.conflict){setChanges(previewRestore(window.localStorage,checked));setMessage(ar?"تغيرت بعض السجلات منذ المعاينة. لم تُكتب أي بيانات؛ راجع المعاينة الجديدة وأكد مجددًا.":"Records changed since preview. Nothing was written; review the refreshed preview and confirm again.");return;}
      if(!result.ok){
        setMessage(result.rollbackFailed?(ar?"تعذر إكمال الاستعادة والتراجع بالكامل. احتفظ بالنسخ المتاحة وأعد تحميل الصفحة للتحقق.":"Restore and full rollback failed. Keep available backups and reload to verify records."):(ar?"تعذرت الاستعادة؛ أُعيدت السجلات السابقة.":"Restore failed; previous records were rolled back."));
        return;
      }
      setRestored(true);
      window.location.reload();
    }catch{setMessage(ar?"تعذرت الاستعادة. تحقق من الملف ومساحة التخزين.":"Restore failed. Check the file and storage availability.");}
  };
  return <details data-cma-progress-backup className="mt-7 rounded-3xl border border-[#A88765]/30 bg-[#F5F1EB] p-5 text-[#40382F] sm:p-6" dir={ar?"rtl":"ltr"}>
    <summary className="cursor-pointer font-bold text-[#76543F]">{ar?"النسخ الاحتياطي للتقدم الدراسي":"Study progress backup"}</summary>
    <p className="mt-2 text-xs leading-6">{ar?"نسخة محلية اختيارية لإجابات التدريب والاختبارات وسجلاتها والبطاقات والجداول والمؤقت. لا تحتوي بنك الأسئلة أو محتوى الدروس أو الملاحظات أو بيانات الحساب. يمكن تشفير الملف بكلمة مرور، أما النسخة العادية فغير مشفرة. تستمر مواعيد الاختبارات المحفوظة ولا يُعاد ضبطها عند الاستعادة.":"Optional local backup of practice answers, exams and history, flashcards, schedules and timer records. Excludes the question bank, lesson content, notes and account data. You can encrypt the file with a passphrase; a standard backup is unencrypted. Saved exam deadlines continue and are not reset on restore."}</p>
    <details data-progress-inventory className="mt-3 rounded-xl bg-white p-3" onToggle={event=>{if(event.currentTarget.open)refreshInventory();}}>
      <summary className="cursor-pointer text-sm font-bold">{ar?"إدارة السجلات المحلية":"Local record inventory"}</summary>
      <p className="mt-2 text-xs">{ar?"حصر لمفاتيح التقدم المخزنة وحجم بياناتها التقريبي، لا عدد الأسئلة أو الجلسات. لا يقرأ بيانات الحساب أو الملاحظات.":"Counts saved progress keys and their approximate data size, not questions or sessions. Excludes account data and notes."}</p>
      {inventoryError?<p role="status" className="mt-2 text-xs">{ar?"تعذر قراءة التخزين":"Storage unavailable"}</p>:inventory&&<div className="mt-2 space-y-2">{categories.map(category=>{
        const rows=inventory.filter(row=>category.matches(row.key));
        return <div key={category.id} data-inventory-category={category.id} data-count={rows.length} data-invalid={rows.filter(row=>!row.valid).length} className="rounded-lg border border-[#A88765]/20 p-2 text-xs">
          <p className="font-bold">{category.label}</p><p>{ar?"سجلات":"Records"}: {rows.length} · {(rows.reduce((s,r)=>s+r.bytes,0)/1024).toFixed(1)} KiB · {ar?"غير متوافقة":"Incompatible"}: {rows.filter(row=>!row.valid).length}</p>
        </div>;
      })}</div>}
      <button type="button" className={button+" mt-2"} onClick={refreshInventory}>{ar?"تحديث الحصر":"Refresh inventory"}</button>
    </details>
    <button type="button" className={button+" mt-3"} onClick={()=>void download(false)} disabled={restored||exporting||busy}>{ar?"تنزيل نسخة احتياطية":"Download progress backup"}</button>
    <details data-encrypted-export className="mt-3 rounded-xl bg-white p-3">
      <summary className="cursor-pointer text-sm font-bold">{ar?"نسخة مشفرة بكلمة مرور":"Encrypted backup"}</summary>
      <p className="mt-2 text-xs">{ar?"استخدم عبارة مرور قوية وفريدة من 12 حرفًا على الأقل. التشفير AES-256-GCM محلي ولا تُحفظ كلمة المرور. لا يمكن استعادة الملف إذا نسيتها. لا يشفر هذا بيانات المتصفح الأصلية.":"Use a strong unique passphrase of at least 12 characters. AES-256-GCM encryption is local and the passphrase is not saved. A forgotten passphrase cannot be recovered. This does not encrypt the original browser storage."}</p>
      <label className="mt-2 block text-xs">{ar?"كلمة مرور النسخة":"Backup passphrase"}<input type="password" autoComplete="new-password" maxLength={1024} value={exportPassword} disabled={exporting||restored} onChange={e=>setExportPassword(e.target.value)} className="mt-1 block w-full rounded-lg border border-[#A88765]/40 p-2"/></label>
      <label className="mt-2 block text-xs">{ar?"تأكيد كلمة المرور":"Confirm passphrase"}<input type="password" autoComplete="new-password" maxLength={1024} value={exportConfirm} disabled={exporting||restored} onChange={e=>setExportConfirm(e.target.value)} className="mt-1 block w-full rounded-lg border border-[#A88765]/40 p-2"/></label>
      <button type="button" className={button+" mt-2"} disabled={exporting||busy||restored||!validBackupPassword(exportPassword)||exportPassword!==exportConfirm} onClick={()=>void download(true)}>{ar?"تنزيل نسخة مشفرة":"Download encrypted backup"}</button>
    </details>
    <label className="mt-4 block text-sm font-bold">{ar?"اختر ملف النسخة للاستعادة":"Choose backup file"}<input ref={fileInput} type="file" accept=".json,application/json" data-backup-file disabled={restored||exporting||busy} className="mt-2 block w-full min-w-0 text-xs" onChange={e=>void selectFile(e.target.files?.[0])}/></label>
    {encryptedRaw&&<section data-encrypted-import className="mt-3 rounded-xl bg-white p-3"><label className="block text-sm">{ar?"كلمة مرور الملف المشفر":"Encrypted file passphrase"}<input type="password" autoComplete="off" maxLength={1024} value={importPassword} disabled={busy} onChange={e=>setImportPassword(e.target.value)} className="mt-1 block w-full rounded-lg border border-[#A88765]/40 p-2"/></label><button type="button" className={button+" mt-2"} disabled={busy||!validBackupPassword(importPassword)} onClick={()=>void unlock()}>{ar?"فك التشفير والتحقق":"Decrypt and validate"}</button><button type="button" className={button+" mt-2 ms-2"} disabled={busy} onClick={()=>{generation.current++;setEncryptedRaw(null);setImportPassword("");setMessage("");if(fileInput.current)fileInput.current.value="";}}>{ar?"إلغاء":"Cancel"}</button></section>}
    {busy&&<p role="status" className="mt-2 text-xs">{ar?"جارٍ التحقق من الملف…":"Validating file…"}</p>}
    {preview&&<section data-backup-preview data-entries={preview.entries.length} className="mt-3 rounded-xl bg-white p-3 text-sm">
      <p className="font-bold">{ar?"نسخة صالحة للاستعادة":"Validated backup"}</p>
      <p>{ar?"تاريخ الإنشاء":"Created"}: {new Date(preview.createdAt).toLocaleString(ar?"ar-SA":"en-US",{calendar:"gregory"})}</p>
      <p>{ar?"عدد سجلات التخزين":"Storage records"}: {preview.entries.length}</p>
      {changes&&<div data-restore-diff data-new={changes.filter(row=>row.status==="new").length} data-replace={changes.filter(row=>row.status==="replace").length} data-unchanged={changes.filter(row=>row.status==="unchanged").length} className="mt-2 grid grid-cols-3 gap-2 text-xs">
        {(["new","replace","unchanged"] as const).map(status=><div key={status} className="rounded border border-[#A88765]/25 p-2"><p>{ar?{new:"جديدة",replace:"ستُستبدل",unchanged:"مطابقة"}[status]:{new:"New",replace:"Replace",unchanged:"Unchanged"}[status]}</p><p className="font-bold text-lg">{changes.filter(row=>row.status===status).length}</p></div>)}
      </div>}
      <p className="mt-2 text-xs">{ar?"السجلات المطابقة ستُستبدل وليست عملية دمج. السجلات غير الموجودة في الملف لن تتغير. نزّل نسخة من بياناتك الحالية قبل الاستعادة.":"Matching records will be replaced, not merged. Records absent from the file remain unchanged. Download your current progress before restoring."}</p>
      <div className="mt-3 flex flex-wrap gap-2"><button type="button" className={button} disabled={restored||exporting||busy} onClick={restore}>{ar?"استعادة وإعادة تحميل":"Restore and reload"}</button><button type="button" className={button} onClick={()=>{generation.current++;setPreview(null);setChanges(null);setMessage("");if(fileInput.current)fileInput.current.value="";}}>{ar?"إلغاء":"Cancel"}</button></div>
    </section>}
    {message&&<p role="status" className="mt-3 text-xs" data-backup-message>{message}</p>}
  </details>;
}
