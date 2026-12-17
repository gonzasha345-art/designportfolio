export default function BsaDiscovery() {
  return <div id="discovery" className="story-block bsa-discovery">
    <p className="eyebrow">02 / THE STARTING POINT</p>
    <h2>From a spreadsheet-like tool to a cohesive product.</h2>
    <p className="story-lede">The existing experience was built in SharePoint and resembled an Excel file. It lacked a cohesive visual design. The work called for a full redesign and rebrand, with accessibility included in the design requirements.</p>
    <div className="bsa-discovery-sequence" aria-label="Starting point and redesign direction">
      <article><span className="discovery-number">01 / EXISTING EXPERIENCE</span><h3>A file-like starting point</h3><p>A SharePoint-based interface with a spreadsheet-like appearance and little visual cohesion.</p></article>
      <article><span className="discovery-number">02 / DESIGN RESPONSE</span><h3>A complete redesign</h3><p>Rework the experience and visual identity as a connected product, with scheduling, event details, and approval workflows considered together.</p></article>
      <article><span className="discovery-number">03 / DESIGN REQUIREMENT</span><h3>Accessibility throughout</h3><p>Accessibility was part of the redesign scope, alongside the visual and interaction design.</p></article>
    </div>
    <div className="bsa-discovery-contribution"><h3>My involvement, beginning to end</h3><p>I was involved from the beginning through the end of the project, leading the UX/UI redesign, contributing to frontend implementation, and working on accessibility as part of the design.</p></div>
    <section id="accessibility" className="bsa-accessibility" aria-labelledby="bsa-accessibility-title">
      <p className="eyebrow">ACCESSIBILITY / PART OF THE REDESIGN</p>
      <h3 id="bsa-accessibility-title">An experience more people can use.</h3>
      <p className="accessibility-intro">My accessibility work covered color contrast, keyboard navigation, screen-reader support, and form labels. These were part of the redesign scope from beginning to end.</p>
      <div className="accessibility-focus-grid">
        <article><h4>Color contrast</h4><p>Focus: readable text and distinguishable interface controls within the redesigned visual identity.</p></article>
        <article><h4>Keyboard navigation</h4><p>Focus: navigating and operating the experience without relying on a mouse.</p></article>
        <article><h4>Screen-reader support</h4><p>Focus: making content and controls understandable through assistive technology.</p></article>
        <article><h4>Form labels</h4><p>Focus: clearly identifying inputs so people can understand what information is requested.</p></article>
      </div>
      <p className="accessibility-scope-note">These areas describe my original project scope. They do not represent a published accessibility audit or a WCAG certification of the portfolio remake.</p>
    </section>
    <p className="bsa-evidence-note">This describes the original project. The SharePoint interface is not reproduced here; the portfolio visuals are independent remakes.</p>
  </div>;
}
