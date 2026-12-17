const fields = [
 ['Broadcast format','Live, virtual, or prerecorded broadcasts.'],
 ['Location & people','Where the event would take place, who was covering it, and how many people would be involved.'],
 ['Production ownership','The selected administrator and the people responsible for broadcast links and coverage.'],
 ['Recording & captions','Whether recording, subtitles, or captions were needed.'],
];
export default function BsaRequestFlow() {
 return <div id="request-flow" className="story-block bsa-request-flow">
  <p className="eyebrow">04 / REQUESTS, APPROVALS & ACCESS</p>
  <h2>Turn an event request into a production-ready schedule.</h2>
  <p className="story-lede">Across GM, including executive broadcasts, an event needed more than a date. The request form brought together broadcast format, production responsibilities, location, and recording requirements before administrative review.</p>
  <div className="bsa-request-fields">{fields.map(([title,copy])=><article key={title}><h3>{title}</h3><p>{copy}</p></article>)}</div>
  <section className="bsa-approval-story" aria-labelledby="approval-flow-title"><h3 id="approval-flow-title">Approval connects the request to the calendar.</h3>
   <ol className="bsa-approval-steps">
    <li><span>01</span><h4>Create & submit</h4><p>The user completed the event request and selected an administrator.</p></li>
    <li><span>02</span><h4>Route to an admin</h4><p>The request went to the selected administrator for handling.</p></li>
    <li><span>03</span><h4>Review & decide</h4><p>Administrators reviewed requests in the admin site and could approve or decline them.</p></li>
    <li><span>04</span><h4>Populate the schedule</h4><p>Approved events appeared on the calendar.</p></li>
   </ol><p className="bsa-flow-note">The approval decision controlled whether a request became a scheduled event.</p>
  </section>
  <section className="bsa-access-story" aria-labelledby="bsa-access-title"><h3 id="bsa-access-title">Different responsibilities. Different access.</h3><div className="bsa-access-table"><table><caption>Original product access model</caption><thead><tr><th scope="col">Capability</th><th scope="col">Regular users</th><th scope="col">Administrators</th></tr></thead><tbody><tr><th scope="row">User site</th><td>Access</td><td>Access</td></tr><tr><th scope="row">Admin site</th><td>No access</td><td>Access</td></tr><tr><th scope="row">Edit event requests</th><td>Admin-only action</td><td>Can edit</td></tr><tr><th scope="row">Approve or decline requests</th><td>Admin-only action</td><td>Can decide</td></tr></tbody></table></div></section>
  <aside className="bsa-event-updates"><h3>Keep event owners informed.</h3><p>The user site offered a personalized view of upcoming events and videos. Email notifications communicated event milestones, including when an event was scheduled, changed, or started.</p></aside>
 </div>;
}
