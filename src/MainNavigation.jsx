import { useEffect, useRef, useState } from 'react';

export default function MainNavigation({ page, home, resume }) {
  const [mobile, setMobile] = useState(() => window.innerWidth <= 980);
  const [open, setOpen] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [position, setPosition] = useState(null);
  const launcher = useRef(null);
  const panel = useRef(null);
  const drag = useRef(null);
  const timer = useRef(null);
  const armTimer = () => {
    clearTimeout(timer.current);
    timer.current = setTimeout(() => {
      if (!panel.current?.contains(document.activeElement)) setOpen(false);
    }, 12000);
  };
  useEffect(() => {
    let last = window.scrollY;
    const scroll = () => {
      const next = window.scrollY;
      if (Math.abs(next - last) < 8) return;
      setHidden(next > last && next > 140);
      last = next;
    };
    const resize = () => { setMobile(window.innerWidth <= 980); setPosition(null); setOpen(false); };
    window.addEventListener('scroll', scroll, { passive: true });
    window.addEventListener('resize', resize);
    return () => { window.removeEventListener('scroll', scroll); window.removeEventListener('resize', resize); clearTimeout(timer.current); };
  }, []);
  useEffect(() => {
    document.documentElement.style.setProperty('--main-header-offset', hidden ? '0px' : '94px');
    return () => document.documentElement.style.removeProperty('--main-header-offset');
  }, [hidden]);
  useEffect(() => {
    if (!open) return;
    armTimer();
    const dismiss = event => {
      if (!panel.current?.contains(event.target) && !launcher.current?.contains(event.target)) setOpen(false);
    };
    const escape = event => { if (event.key === 'Escape') { setOpen(false); launcher.current?.focus(); } };
    document.addEventListener('pointerdown', dismiss);
    document.addEventListener('keydown', escape);
    return () => { clearTimeout(timer.current); document.removeEventListener('pointerdown', dismiss); document.removeEventListener('keydown', escape); };
  }, [open]);
  const links = <>
    <a href={`${home}#prototypes`}>Work</a>
    <a href={`${import.meta.env.BASE_URL}about.html`} aria-current={page === 'about' ? 'page' : undefined}>About</a>
    <a href="#contact">Contact</a> 
    <a href={resume}>Resume</a>
    <a href="https://www.shainagonzalesdesigns.com/index.html">Software Portfolio ↗</a>
   
  </>;
  const move = event => {
    if (!drag.current) return;
    const dx = event.clientX - drag.current.x, dy = event.clientY - drag.current.y;
    if (Math.abs(dx) + Math.abs(dy) > 6) drag.current.moved = true;
    if (drag.current.moved) setPosition({ left: Math.max(12, Math.min(window.innerWidth - 128, drag.current.left + dx)), top: Math.max(12, Math.min(window.innerHeight - 68, drag.current.top + dy)) });
  };
  return <>
    <header className={`site-header adaptive-header${hidden ? ' header-hidden' : ''}`} onFocusCapture={() => setHidden(false)}>
      <a className="brand" href={home} aria-label="Shaina Gonzales, Product Designer, home"><span>SHAINA GONZALES</span><small>PRODUCT DESIGNER</small></a>
      <nav className="nav desktop-main-nav" aria-label="Primary navigation">{links}</nav>
    </header>
    <div className="floating-navigation">
      <button ref={launcher} className="floating-menu-button" style={position ? { ...position, right: 'auto', bottom: 'auto' } : undefined} aria-expanded={open} aria-controls="floating-main-nav" aria-label={open ? (mobile ? 'Close main menu' : 'Close contact menu') : (mobile ? 'Open main menu; drag to reposition' : 'Open contact menu; drag to reposition')}
        onPointerDown={event => { const rect = event.currentTarget.getBoundingClientRect(); drag.current = { x:event.clientX, y:event.clientY, left:rect.left, top:rect.top, moved:false }; event.currentTarget.setPointerCapture(event.pointerId); }}
        onPointerMove={move} onPointerCancel={() => { drag.current = null; }}
        onPointerUp={() => { if (drag.current?.moved) { setOpen(false); } drag.current = { moved:drag.current?.moved }; }}
        onClick={() => { if (!drag.current?.moved) setOpen(value => !value); drag.current = null; }}>
        <span aria-hidden="true">{open ? '×' : (mobile ? '☰' : '↗')}</span> {open ? 'Close' : (mobile ? 'Menu' : 'Contact')}
      </button>
      {open && <nav ref={panel} id="floating-main-nav" className="floating-menu-panel" style={position ? { left: Math.max(12, Math.min(window.innerWidth - Math.min(mobile ? 320 : 280, window.innerWidth - 32) - 12, position.left - (mobile ? 216 : 176))), top: Math.max(12, Math.min(window.innerHeight - (mobile ? 410 : 260), position.top - (mobile ? 400 : 250))), right: 'auto', bottom: 'auto' } : undefined} aria-label={mobile ? "Floating primary navigation" : "Contact links"} onPointerMove={armTimer} onKeyDown={armTimer} onBlur={armTimer} onClick={event => { if (event.target.closest('a')) setOpen(false); }}>
        <p>{mobile ? 'Explore the portfolio' : 'Let’s connect'}</p>{mobile ? links : <>
          <a href="https://www.linkedin.com/in/shainag3">LinkedIn ↗</a>
          <a href="mailto:shaina.gonzales@outlook.com">Email me ↗</a>
        </>}
        <button className="menu-reset" onClick={() => setPosition(null)}>Reset menu position</button>
      </nav>}
    </div>
  </>;
}
