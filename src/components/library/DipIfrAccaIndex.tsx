import { ArrowUpRight, BookOpen, FileCheck2, Info, Monitor, ShieldCheck } from "lucide-react";
import { accaPastExams, accaPastIndex } from "@/data/dipifr-acca-past-exams";

export function DipIfrAccaIndex(){
  return <section id="dm-acca-past-exams" className="dm-acca-index" data-mock-acca-index aria-labelledby="dm-acca-heading" tabIndex={-1}>
    <header className="dm-acca-head">
      <div>
        <span className="dm-eyebrow"><BookOpen size={17} aria-hidden="true"/> مصادر أصلية خارجية</span>
        <h2 id="dm-acca-heading">امتحانات <bdi>ACCA</bdi> السابقة الرسمية</h2>
        <p>ست دورات لفهم نوع المطلوب وتوزيع الموضوعات. افتح ورقة السؤال في بيئة ACCA ثم ارجع إلى الإجابة الرسمية بعد المحاولة.</p>
      </div>
      <a className="dm-secondary dm-acca-official" href={accaPastIndex} target="_blank" rel="noopener noreferrer">فهرس ACCA الرسمي <ArrowUpRight size={17} aria-hidden="true"/></a>
    </header>
    <aside className="dm-acca-notice"><ShieldCheck size={20} aria-hidden="true"/><div><strong>الملكية الفكرية لـ ACCA</strong><p>الامتحانات والإجابات ملك ACCA وتفتح على موقعها الرسمي فقط. لا يستضيف موقع أحمد نسخًا منها. الموضوعات أدناه أوصاف تعليمية أصلية مختصرة للدورات الماضية، وليست دليلًا على نطاق المنهج الحالي.</p></div></aside>
    <div className="dm-acca-grid">
      {accaPastExams.map(session=><article className="dm-acca-card" key={session.key} data-acca-session={session.key}>
        <header><div><h3>{session.title.ar}</h3><small lang="en" dir="ltr">{session.title.en}</small></div><span className="dm-status-pill"><Info size={14} aria-hidden="true"/> أربعة أسئلة</span></header>
        <ol className="dm-acca-topics" role="list">{session.topics.map((topic,index)=><li key={topic.en}><span className="dm-acca-q"><bdi>Q{index+1}</bdi></span><div><p>{topic.ar}</p><small lang="en" dir="ltr">{topic.en}</small></div></li>)}</ol>
        <div className="dm-acca-actions">
          <a className="dm-primary" data-acca-question href={session.questionUrl} target="_blank" rel="noopener noreferrer"><Monitor size={17} aria-hidden="true"/> الأسئلة الرسمية <ArrowUpRight size={14} aria-hidden="true"/></a>
          <a className="dm-secondary" data-acca-answer href={session.answerUrl} target="_blank" rel="noopener noreferrer"><FileCheck2 size={17} aria-hidden="true"/> الإجابات الرسمية <ArrowUpRight size={14} aria-hidden="true"/></a>
        </div>
      </article>)}
    </div>
    <button type="button" className="dm-secondary dm-acca-return" onClick={()=>{const target=document.getElementById("dm-models-heading");target?.focus({preventScroll:true});target?.scrollIntoView({block:"start",behavior:"instant"});}}>ارجع إلى نماذج المحاكاة</button>
  </section>;
}
