import {useState,useRef} from "react";
import {makeBackup,parseBackup,restoreBackup,MAX_BACKUP_BYTES,type ProgressBackup} from "@/lib/cma-progress-backup.shared";
import {allowedProgressKey,validateProgressEntry} from "@/lib/cma-progress-backup-validation";

export function CmaProgressBackup({lang}:{lang:"ar"|"en"}){
  const ar=lang==="ar";
  const [preview,setPreview]=useState<ProgressBackup|null>(null);
  const [message,setMessage]=useState("");
  const [busy,setBusy]=useState(false);
  const [restored,setRestored]=useState(false);
  const fileInput=useRef<HTMLInputElement>(null);
  const generation=useRef(0);
  const button="min-h-11 rounded-lg border border-[#A88765]/40 bg-white px-3 py-2 text-sm font-bold disabled:opacity-50";
  const download=()=>{
    setMessage("");
    try{
      const backup=makeBackup(window.localStorage,allowedProgressKey,validateProgressEntry,Date.now());
      if(!backup.entries.length){setMessage(ar?"لا توجد بيانات تقدم محفوظة للتصدير.":"No saved progress to export.");return;}
      const url=URL.createObjectURL(new Blob([JSON.stringify(backup)],{type:"application/json"}));
      const a=document.createElement("a");
      a.href=url;a.download="cma-progress-"+new Date().toISOString().slice(0,10)+".json";
      document.body.appendChild(a);a.click();a.remove();
      window.setTimeout(()=>URL.revokeObjectURL(url),1000);
      setMessage(ar?"تم تجهيز ملف النسخة الاحتياطية.":"Backup file prepared.");
    }catch{setMessage(ar?"تعذر إنشاء النسخة: بعض البيانات غير متوافقة أو التخزين غير متاح. لم تتغير بياناتك.":"Backup could not be created: some data is incompatible or storage unavailable. Your records were not changed.");}
  };
  const selectFile=async(file:File|undefined)=>{
    const request=++generation.current;
    setPreview(null);setMessage("");
    if(!file){setBusy(false);return;}
    setBusy(true);
    try{
      if(file.size>MAX_BACKUP_BYTES)throw Error("size");
      const next=parseBackup(await file.text(),allowedProgressKey,validateProgressEntry);
      if(request!==generation.current)return;
      if(!next.entries.length)throw Error("empty");
      setPreview(next);
    }catch{if(request===generation.current)setMessage(ar?"الملف غير صالح أو غير متوافق مع المحتوى الحالي، أو يتجاوز 2 ميجابايت. لم تُستبدل أي بيانات.":"Invalid or incompatible backup, or over 2 MB. No records were replaced.");}
    finally{if(request===generation.current)setBusy(false);}
  };
  const restore=()=>{
    if(!preview||busy||restored)return;
    if(!window.confirm(ar?"سيتم استبدال السجلات الموجودة في الملف فقط، ثم إعادة تحميل الصفحة. احفظ أي عمل غير محفوظ وأغلق التبويبات الأخرى قبل المتابعة. هل تريد الاستعادة؟":"Only records contained in the file will be replaced, then the page will reload. Save other work and close other tabs first. Restore now?"))return;
    try{
      // Check again immediately before writing, then restore only the validated allowlist.
      const checked=parseBackup(JSON.stringify(preview),allowedProgressKey,validateProgressEntry);
      const result=restoreBackup(window.localStorage,checked);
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
    <p className="mt-2 text-xs leading-6">{ar?"نسخة محلية اختيارية لإجابات التدريب والاختبارات وسجلاتها والبطاقات والجداول والمؤقت. لا تحتوي بنك الأسئلة أو محتوى الدروس أو الملاحظات أو بيانات الحساب. الملف غير مشفر؛ احفظه بأمان. تستمر مواعيد الاختبارات المحفوظة ولا يُعاد ضبطها عند الاستعادة.":"Optional local backup of practice answers, exams and history, flashcards, schedules and timer records. Excludes the question bank, lesson content, notes and account data. The file is unencrypted; store it securely. Saved exam deadlines continue and are not reset on restore."}</p>
    <button type="button" className={button+" mt-3"} onClick={download} disabled={restored}>{ar?"تنزيل نسخة احتياطية":"Download progress backup"}</button>
    <label className="mt-4 block text-sm font-bold">{ar?"اختر ملف النسخة للاستعادة":"Choose backup file"}<input ref={fileInput} type="file" accept=".json,application/json" data-backup-file disabled={restored} className="mt-2 block w-full min-w-0 text-xs" onChange={e=>void selectFile(e.target.files?.[0])}/></label>
    {busy&&<p role="status" className="mt-2 text-xs">{ar?"جارٍ التحقق من الملف…":"Validating file…"}</p>}
    {preview&&<section data-backup-preview data-entries={preview.entries.length} className="mt-3 rounded-xl bg-white p-3 text-sm">
      <p className="font-bold">{ar?"نسخة صالحة للاستعادة":"Validated backup"}</p>
      <p>{ar?"تاريخ الإنشاء":"Created"}: {new Date(preview.createdAt).toLocaleString(ar?"ar-SA":"en-US",{calendar:"gregory"})}</p>
      <p>{ar?"عدد سجلات التخزين":"Storage records"}: {preview.entries.length}</p>
      <p className="mt-2 text-xs">{ar?"السجلات المطابقة ستُستبدل وليست عملية دمج. السجلات غير الموجودة في الملف لن تتغير. نزّل نسخة من بياناتك الحالية قبل الاستعادة.":"Matching records will be replaced, not merged. Records absent from the file remain unchanged. Download your current progress before restoring."}</p>
      <div className="mt-3 flex flex-wrap gap-2"><button type="button" className={button} disabled={restored} onClick={restore}>{ar?"استعادة وإعادة تحميل":"Restore and reload"}</button><button type="button" className={button} onClick={()=>{generation.current++;setPreview(null);setMessage("");if(fileInput.current)fileInput.current.value="";}}>{ar?"إلغاء":"Cancel"}</button></div>
    </section>}
    {message&&<p role="status" className="mt-3 text-xs" data-backup-message>{message}</p>}
  </details>;
}
