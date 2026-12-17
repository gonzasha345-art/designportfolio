import { bsaPrototypeHref } from './projectLinks';
const base = import.meta.env.BASE_URL;

export default function BsaIntro() {
  return <section className="bsa-intro" aria-labelledby="bsa-title">
    <a className="bsa-back" href={`${base}index.html#prototypes`}>← Selected work</a>
    <div className="bsa-intro-grid">
      <div className="bsa-intro-copy">
        <p className="eyebrow">GENERAL MOTORS · SCHEDULING & APPROVALS</p>
        <h1 id="bsa-title">Broadcasting Services</h1>
        <p className="bsa-intro-lede">Bringing schedules, event requests, and approvals into one understandable workflow.</p>
        <p>Employees submitting events and administrators coordinating production needed a shared experience for corporate broadcasts—from executive communications to events serving 1,000+ attendees.</p>
        <div className="actions"><a className="button primary" href={bsaPrototypeHref}>Try the Figma remake <span aria-hidden="true">↗</span></a><a className="bsa-story-link" href="#context">Read the design story <span aria-hidden="true">↓</span></a></div>
        <p className="bsa-remake-note">Original GM project experience. The preview and linked prototype are independent portfolio remakes.</p>
      </div>
      <figure className="bsa-intro-visual"><a href={bsaPrototypeHref} aria-label="Explore the independent BSA Figma remake"><img src={`${base}assets/broadcasting.png`} alt="Representative BSA calendar concept showing event dates and calendar view controls" width="1448" height="1086" /></a><figcaption>Recreated interface preview · not a GM production screen</figcaption></figure>
    </div>
    <dl className="bsa-summary">
      <div><dt>My role</dt><dd>UX/UI design lead<br/>Frontend contributor</dd></div>
      <div><dt>The design challenge</dt><dd>Connect scheduling with event details and administrative approvals.</dd></div>
      <div><dt>Delivered</dt><dd>Led the UX/UI redesign and contributed to frontend implementation.</dd></div>
    </dl>
  </section>;
}
