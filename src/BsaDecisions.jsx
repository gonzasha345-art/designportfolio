const decisions = [
  {title:'Match the view to the planning task',feature:'Monthly, weekly, and daily views',detail:'People could move between a broad schedule overview and a more detailed view of a week or day.',reason:'A single calendar scale cannot show both a busy month and the detail of overlapping events equally well.'},
  {title:'Make a shared schedule personal',feature:'Event ownership and admin views',detail:'People could identify who an event was associated with or focus on their own events. Administrators had views suited to their responsibilities.',reason:'The same schedule needed to support individual event owners and the people coordinating broadcasts.'},
  {title:'Start an event where planning happens',feature:'Create event → Request form → Submit',detail:'An added Create event action on the calendar opened the event request form, where people entered the information needed to submit an event.',reason:'Connecting the calendar to the form gave the scheduling overview a direct path into event submission.'},
  {title:'Support individual ways of organizing',feature:'Custom admin colors',detail:'Administrators could choose their own calendar colors using a color picker, including an eyedropper feature, or by entering a hex value.',reason:'Personal color choices gave administrators a way to organize the calendar around their own working preferences.'},
  {title:'Handle busy schedules without losing the overview',feature:'Overlapping events, event counts, and bulk actions',detail:'The calendar supported overlapping events. In the month view, a count indicated additional events instead of trying to display every item inside a crowded date. Events could also be added or deleted in bulk.',reason:'The design balanced event visibility with the limited space available in a month cell, while supporting work across multiple events.'},
];
export default function BsaDecisions() {
 return <div id="decisions" className="story-block bsa-decisions">
  <p className="eyebrow">03 / CALENDAR DESIGN DECISIONS</p>
  <h2>One calendar. Different ways to work.</h2>
  <p className="story-lede">The redesign needed to accommodate personal schedules, administrative coordination, and days with overlapping broadcasts. I designed the calendar around flexible views, ownership, customization, and event-management actions.</p>
  <div className="bsa-decision-list">{decisions.map((d,i)=><article key={d.title}>
   <div className="bsa-decision-heading"><span className="discovery-number">0{i+1}</span><h3>{d.title}</h3></div>
   <div className="bsa-decision-detail"><p className="bsa-feature-label">{d.feature}</p><p>{d.detail}</p><p className="bsa-decision-reason"><strong>Design rationale</strong>{d.reason}</p></div>
  </article>)}</div>
  <aside className="bsa-calendar-tradeoff" aria-labelledby="calendar-tradeoff-title"><p className="eyebrow">THE KEY TRADEOFF</p><h3 id="calendar-tradeoff-title">Show that the day is busy. Keep the month readable.</h3><p>Overlapping events needed to remain represented without turning every date into a long list. The month-view counter preserved a compact overview, alongside weekly and daily views for a different level of detail.</p></aside>
 </div>;
}
