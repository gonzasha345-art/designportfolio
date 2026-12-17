export default function BsaIteration() {
 return <div id="iteration" className="story-block bsa-iteration">
  <p className="eyebrow">05 / FEEDBACK, REFINEMENT & DELIVERY</p>
  <h2>A cohesive flow. A dedicated admin experience.</h2>
  <p className="story-lede">People across the enterprise used the form, with different roles and levels of technical experience. The submission and approval flow needed precise guidance, visible status, and timely communication to both requesters and administrators.</p>
  <div className="bsa-feedback-response">
   <article><p className="bsa-iteration-label">THE FEEDBACK</p><h3>Make the whole experience work together.</h3><p>Feedback called for a proper end-to-end flow and a complete, cohesive design across the site—not isolated screens. The first production release also had a defined delivery window.</p></article>
   <article><p className="bsa-iteration-label">THE REQUESTED CAPABILITY</p><h3>Give administrators their own portal.</h3><p>The previous experience did not have a dedicated admin portal. A separate admin site was requested so administrators could manage event requests and approvals through their own experience.</p></article>
  </div>
  <section className="bsa-release-story" aria-labelledby="bsa-release-title"><h3 id="bsa-release-title">Two releases, with a clear first milestone.</h3><ol className="bsa-release-list"><li><span>VERSION ONE</span><strong>Approximately 5 months</strong><p>The full first version reached production and was released for use.</p></li><li><span>VERSION TWO</span><strong>Approximately 2 months</strong><p>A quicker follow-on release continued the product’s development.</p></li></ol><p className="bsa-release-note">Approximate project durations, recalled from the original delivery timeline.</p></section>
  <h3 className="bsa-refinement-subtitle">Carry that clarity through submission.</h3>
  <div className="bsa-iteration-grid">
   <article><p className="bsa-iteration-label">THE DESIGN REQUIREMENT</p><h3>A form people could follow.</h3><p>The form had to work for people without a technical background as well as technical users. Guidance needed to be precise throughout the path to submission.</p></article>
   <article><p className="bsa-iteration-label">THE FOLLOW-THROUGH</p><h3>Submission needed a clear response.</h3><p>The experience needed to carry people through submission and send an email promptly afterward. The intended timing was within seconds, rather than leaving the requester waiting for confirmation.</p></article>
   <article><p className="bsa-iteration-label">THE ADMIN HANDOFF</p><h3>Get the request to the reviewer.</h3><p>Administrators needed to receive new submissions and their email notifications promptly so they could begin the approval process.</p></article>
   <article><p className="bsa-iteration-label">THE VISIBLE STATE</p><h3>Show that approval is still pending.</h3><p>While a request awaited a decision, visual status communicated that it was pending approval. The interface made the approval state part of the experience.</p></article>
  </div>
  <aside className="bsa-iteration-takeaway"><h3>Submitting the form was only part of the task.</h3><p>The design also had to communicate what happened next: the requester received an email, the administrator received the submission, and the request remained visibly pending until a decision.</p></aside>
 </div>;
}
