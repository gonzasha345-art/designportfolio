import { useEffect, useId, useRef, useState } from 'react';

export default function CaseStudyNav({ sections, className = 'story-nav', label = 'Case study sections', showBack = true, children }) {
 const pickerId = useId();
 const navRef = useRef(null);
 const [active, setActive] = useState(sections[0][0]);
 const [isStuck, setIsStuck] = useState(false);
 const sectionKey = sections.map(([id])=>id).join('|');
 useEffect(()=>{
  const ids = sectionKey.split('|');
  let frame;
  const update = ()=>{
   const nav = navRef.current;
   if (children && nav?.previousElementSibling) {
    const stickyTop = parseFloat(getComputedStyle(nav).top);
    setIsStuck(nav.previousElementSibling.getBoundingClientRect().bottom <= stickyTop + 1);
   }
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
 },[sectionKey, Boolean(children)]);
 const jump = event=>{
  const id=event.target.value;
  setActive(id);
  window.location.hash=id;
  document.getElementById(id)?.scrollIntoView({behavior:'instant',block:'start'});
 };
 return <nav ref={navRef} className={`${className} case-section-nav${isStuck ? ' simba-stuck' : ''}`} aria-label={label}>
  {children}
  {showBack && <a className="case-nav-back" href={`${import.meta.env.BASE_URL}index.html#prototypes`}>← Selected work</a>}
  <div className="section-nav-links">{sections.map(([id,title])=><a key={id} href={`#${id}`} aria-current={active===id?'location':undefined}>{title}</a>)}</div>
  <div className="mobile-section-picker"><label htmlFor={pickerId}>On this page</label><select id={pickerId} value={active} onChange={jump}>{sections.map(([id,title])=><option key={id} value={id}>{title}</option>)}</select></div>
 </nav>;
}
