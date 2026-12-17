import { useEffect, useId, useState } from 'react';

export default function CaseStudyNav({ sections, className = 'story-nav', label = 'Case study sections', showBack = true }) {
 const pickerId = useId();
 const [active, setActive] = useState(sections[0][0]);
 const sectionKey = sections.map(([id])=>id).join('|');
 useEffect(()=>{
  const ids = sectionKey.split('|');
  let frame;
  const update = ()=>{
   let current=ids[0];
   for(const id of ids){
    const target=document.getElementById(id);
    if(target && target.getBoundingClientRect().top<=125) current=id;
   }
   setActive(current);
  };
  const schedule=()=>{cancelAnimationFrame(frame);frame=requestAnimationFrame(update);};
  window.addEventListener('scroll',schedule,{passive:true});
  window.addEventListener('resize',schedule);
  schedule();
  return ()=>{cancelAnimationFrame(frame);window.removeEventListener('scroll',schedule);window.removeEventListener('resize',schedule);};
 },[sectionKey]);
 const jump = event=>{
  const id=event.target.value;
  setActive(id);
  window.location.hash=id;
  document.getElementById(id)?.scrollIntoView({behavior:'instant',block:'start'});
 };
 return <nav className={`${className} case-section-nav`} aria-label={label}>
  {showBack && <a className="case-nav-back" href={`${import.meta.env.BASE_URL}index.html#prototypes`}>← Selected work</a>}
  <div className="section-nav-links">{sections.map(([id,title])=><a key={id} href={`#${id}`} aria-current={active===id?'location':undefined}>{title}</a>)}</div>
  <div className="mobile-section-picker"><label htmlFor={pickerId}>On this page</label><select id={pickerId} value={active} onChange={jump}>{sections.map(([id,title])=><option key={id} value={id}>{title}</option>)}</select></div>
 </nav>;
}
