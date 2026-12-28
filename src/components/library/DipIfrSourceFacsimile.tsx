import { useEffect, useState } from "react";
import { fetchSourceRange, planSourceRanges } from "@/lib/dipifr-source-range";
import type { MockQuestion } from "@/lib/dipifr-mock-types";

type Source = NonNullable<MockQuestion["sourceScan"]>;
type Kind = "question" | "answer";
export type SourcePageBoundary = { page: number; start: number; end: number; unit: string };
type PageLocation = SourcePageBoundary & {
  file: string; offset: number; length: number; width: number; height: number; sha256: string;
};
type Manifest = Record<Kind, Record<string, PageLocation[]>>;
type RenderedPage = PageLocation & {url: string};

const manifestCache = new Map<string, Promise<Manifest>>();
function getManifest(edition: Source["edition"]) {
  let result = manifestCache.get(edition);
  if (!result) {
    result = fetch(`/dipifr-source-facsimiles/${edition}/manifest.json`).then(async response => {
      if (!response.ok) throw new Error("Facsimile manifest unavailable");
      return await response.json() as Manifest;
    }).catch(error => { manifestCache.delete(edition); throw error; });
    manifestCache.set(edition, result);
  }
  return result;
}
function sameBoundary(actual: SourcePageBoundary, expected: SourcePageBoundary) {
  return actual.page === expected.page && actual.start === expected.start &&
    actual.end === expected.end && actual.unit === expected.unit;
}

export function DipIfrSourceFacsimile({source,kind,pages}: {source:Source;kind:Kind;pages:SourcePageBoundary[]}) {
  const id = `${source.edition}/${kind}/${source.entryId}`;
  const [state,setState] = useState<{id:string;pages?:RenderedPage[];error?:boolean}>({id});
  const [retry,setRetry] = useState(0);
  useEffect(()=>{
    let active = true;
    const controller = new AbortController();
    const urls:string[] = [];
    const release = () => urls.splice(0).forEach(url => URL.revokeObjectURL(url));
    setState({id});
    (async()=>{
      const manifest=await getManifest(source.edition);
      const locations=manifest[kind]?.[source.entryId];
      if (!locations || locations.length!==pages.length ||
          locations.some((location,index)=>!sameBoundary(location,pages[index]))) {
        throw new Error("Facsimile identity mismatch");
      }
      const files=new Map<string,Promise<ArrayBuffer>>();
      const pattern=new RegExp(`^${kind}-[0-9]{3}\\.bin$`);
      for(const p of locations) {
        if(!pattern.test(p.file) || !Number.isSafeInteger(p.offset) || p.offset<0 ||
          !Number.isSafeInteger(p.length) || p.length<12 ||
          !Number.isSafeInteger(p.width) || p.width<=0 || !Number.isSafeInteger(p.height) || p.height<=0) {
          throw new Error("Invalid source page location");
        }
      }
      const ranges=planSourceRanges(locations);
      for(const [file,range] of ranges) {
        files.set(file,fetchSourceRange(`/dipifr-source-facsimiles/${source.edition}/${file}`,range,controller.signal));
      }
      // Observe every request before processing images so parallel failures cannot
      // become unhandled promise rejections.
      await Promise.all(files.values());
      const rendered:RenderedPage[]=[];
      for(const p of locations) {
        const data=await files.get(p.file)!;
        if(!active)return;
        const offset=p.offset-ranges.get(p.file)!.start;
        if (offset<0 || offset+p.length>data.byteLength)throw new Error("Truncated source page");
        const bytes=data.slice(offset,offset+p.length);
        const header=new Uint8Array(bytes,0,12);
        if(String.fromCharCode(...header.slice(0,4))!=="RIFF"||String.fromCharCode(...header.slice(8,12))!=="WEBP")throw new Error("Invalid source image");
        if(globalThis.crypto?.subtle){
          const digest=new Uint8Array(await globalThis.crypto.subtle.digest("SHA-256",bytes));
          if(Array.from(digest,v=>v.toString(16).padStart(2,"0")).join("")!==p.sha256)throw new Error("Source image integrity mismatch");
        }
        if(!active)return;
        const url=URL.createObjectURL(new Blob([bytes],{type:"image/webp"}));
        urls.push(url);rendered.push({...p,url});
      }
      if(active)setState({id,pages:rendered});
    })().catch(()=>{release();if(active)setState({id,error:true});});
    return()=>{active=false;controller.abort();release();};
  },[id,kind,source.edition,source.entryId,pages,retry]);

  if(state.id!==id || (!state.pages&&!state.error))return <p role="status" dir="rtl">جارٍ تحميل قصاصات المصدر المطابقة…</p>;
  if(state.error || !state.pages)return <div role="alert" dir="rtl"><p>تعذّر تحميل صورة المصدر المطابقة. يمكنك العودة إلى النص المستخرج.</p><button className="dm-secondary" type="button" onClick={()=>setRetry(value=>value+1)}>إعادة المحاولة</button></div>;
  return <div className="dm-source-facsimile" data-source-facsimile={kind} data-source-entry={source.entryId}>
    {state.pages.map((p,index)=><figure key={index} className="dm-source-facsimile-page">
      <figcaption dir="rtl">صفحة PDF الأصلية {p.page} · <a href={p.url} target="_blank" rel="noopener noreferrer">فتح الصورة للتكبير</a></figcaption>
      <img src={p.url} width={p.width} height={p.height} alt={`${kind==="question"?"Question":"Answer"} ${source.entryId} — source PDF page ${p.page}`} loading={index===0?"eager":"lazy"} decoding="async" />
    </figure>)}
  </div>;
}
