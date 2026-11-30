import { Component, Suspense, type ReactNode } from "react";

class ToolBoundary extends Component<{lang:"ar"|"en";children:ReactNode},{failed:boolean}> {
  state={failed:false};
  static getDerivedStateFromError(){return {failed:true};}
  render(){
    if(this.state.failed){
      const ar=this.props.lang==="ar";
      return <div role="alert" className="rounded-lg border border-[#A88765]/30 bg-[#FCFBF9] p-3 text-sm text-[#40382F]">
        <p>{ar?"تعذر تحميل الأداة. احفظ عملك غير المحفوظ قبل إعادة تحميل الصفحة.":"Unable to load this tool. Save unsaved work before reloading the page."}</p>
        <button type="button" className="mt-2 min-h-11 rounded-lg border border-[#A88765]/40 px-3 py-2 font-bold" onClick={()=>window.location.reload()}>{ar?"إعادة تحميل الصفحة":"Reload page"}</button>
      </div>;
    }
    return this.props.children;
  }
}
export function CmaDeferredTool({lang,children}:{lang:"ar"|"en";children:ReactNode}){
  return <ToolBoundary lang={lang}><Suspense fallback={<p data-cma-tool-loading role="status" className="rounded-lg bg-[#FCFBF9] p-3 text-sm text-[#40382F]">{lang==="ar"?"جارٍ تحميل الأداة…":"Loading study tool…"}</p>}>{children}</Suspense></ToolBoundary>;
}
