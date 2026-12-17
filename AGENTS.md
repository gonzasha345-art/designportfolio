# Prototype Instructions

Run the local server yourself and open the preview in the browser available to this environment. Do not give the user server-start instructions when you can run it.

Before making substantial visual changes, use the Product Design plugin's `get-context` skill when the visual source is unclear or no longer matches the current goal. When the user gives durable prototype-specific design feedback, preferences, or decisions, record them in `AGENTS.md`.

When implementing from a selected generated mock, treat that image as the source of truth for layout, component anatomy, density, spacing, color, typography, visible content, and hierarchy.

Build app UI in `src/`. Keep `.openai/hosting.json`, `worker/index.js`, `scripts/prepare-sites-build.mjs`, and `tests/sites-worker.test.mjs` intact so the same local prototype can be handed to Sites. Before a Sites handoff, run `npm run build` and `npm run test:sites`; the build must leave `dist/client/index.html`, `dist/server/index.js`, and `dist/.openai/hosting.json`.

## Portfolio presentation preferences

- Feature interactive project experiences alongside concise design stories: problem, contribution, design decisions, and outcome.
- Include BSA Calendar / Broadcasting Event Platform and borrow the engineering portfolio's clear project previews and exploration links while keeping design reasoning central.
- Label recreated demos and representative previews accurately; do not present sample data as production evidence.
- Use a multipage portfolio: a concise homepage with project previews and a short introduction, dedicated project case studies with prototype links, and an About page containing practice, experience, and resumes. Keep contact available on every page.

- Keep “Practice” out of the primary navigation; the user considers that navigation item unnecessary.

- About page: omit the “Background / Practice / Experience” eyebrow and use a compact “About Shaina” heading on the cream background that flows into the page content.

- In the About heading, color only “Shaina” purple (#76558a); keep the cream background.
- Present the About biography as a single reading column with a full-width strengths grid below; avoid the previous split heading/body columns and narrow wrapping.
- Clearly identify project visuals and prototypes as independent portfolio remakes, not actual GM applications, production screenshots, or official GM products. Distinguish original work history from recreated design explorations.
- Feature Gamification & Learning with its Figma remake prototype: https://grain-fluid-14768550.figma.site/.
- The dedicated BSA remake prototype is in progress; identify the existing local calendar as a sample interaction demo.
- Use an interface preview with a subtle labeled overlay for the Electron AI gallery card.

- Electron card: use the actual exported Figma frame (file PECexQvNxp0jLedKtJRZZk, node 3:3), saved as public/assets/electron-figma.png, instead of the engineering portfolio concept image.

- ISE replacement prototype: https://www.figma.com/make/Jo6o4zhUv1Y7vPxtPbuwIl/iseexampleprototype?t=HNOiXZn6KcWP4UDI-20&fullscreen=1 — use this Figma Make destination for every ISE prototype link.

- Keep design-portfolio experience aligned with the engineering About page: GM (January 2023–May 2026), Trinetica (January 2020–January 2023), All American Petting Zoo (March 2021–January 2023), and Purdue University Graphic Design & Computer Science (2016–2022), with Purdue presented as education/foundations.

- Include Growing Minds and Pin Seekers Golf Club as selected freelance engagements within the resume-supported 2017–2023 period; do not invent individual employment dates or formal titles.

- Include Lincoln Financial Group alongside the selected 2017–2023 freelance engagements, with resume-supported full-stack, database, API, and data-pipeline scope.

- Omit “Selected Work” from the primary navigation; retain the “Explore the work” call to action.

- Include the Figma profile in the shared footer: https://www.figma.com/@shainagonzales1.

- Use Shaina_Elizabeth_Gonzales_Design_Resume.pdf as the current design resume. Show one Design Resume download in the header, About page, and shared footer instead of the older two resume variants.

## October 2026 redesign brief
- Position Shaina as a product designer for complex systems, with 7+ years across design/software and former GM credibility.
- Feature Gamification, Broadcasting, ASA, and ISE; preserve existing secondary projects, resumes, and remake labels.
- User confirmed conversations, workflow observation, stakeholder feedback, testing, and retrospectives as GM process activities. No project-specific findings, counts, or metrics were supplied; do not invent them.

## October 5, 2026 complementary brand overhaul
- Use the engineering site's Avenir/Helvetica typography, compact navigation, 7px button radius, 14px preview radius, shared spacing, and footer proportions as the brand reference.
- Design retains a dark neutral foundation with accessible coral (#FF5C8A) and lavender (#B9A7FF) accents. Preserve factual case-study content and independent-remake disclosures.
- Primary navigation is Work, About, Resume, Software Portfolio, Contact. This supersedes the earlier preference to omit Work. Identify the current Product Design discipline and offer a Software Engineering switch.

## Case-study strengthening
- Ground expanded Gamification and Broadcasting context and contribution lists in the existing engineering case studies.
- Keep present-day remake considerations and future exploration separate from original GM history. Do not invent alternatives evaluated, feedback received, or test findings.
- Use explanatory preview annotations and guided prototype tasks to make the design reasoning easier to inspect.

- Deployment integration: prioritize BSA, ISE, and Electron as the three flagships; retain newer remote brand improvements and ASA/Gamification as Additional Work.

- Canonical design portfolio domain: https://shainagdesigns.com/. Keep engineering portfolio links on shainagonzalesdesigns.com. Use relative built asset and navigation paths to support both custom-domain and repository previews.

- BSA independent Figma remake is available: https://www.figma.com/make/bP3yRnDpcBmg8Btom9YLF2/BSAremake?t=976D9hJX7mWyDDdr-20&fullscreen=1. Promote it as the primary BSA prototype; keep the local calendar labeled a separate sample demo. Supersedes the earlier in-progress status.

- Warm-redesign local review: user approved the simplified homepage cards (one design challenge, role, and contribution; reduced metadata). Continue refinements one step at a time in the separate warm preview until adoption is requested.

- BSA original experience: user confirmed it was SharePoint-based, resembled an Excel file, and lacked visual cohesion. The project involved a full redesign and rebrand; Shaina participated from beginning to end and worked on accessibility. Do not infer specific usability findings, accessibility standards achieved, tests, or feedback-driven changes from this account.

- BSA accessibility: user confirmed color contrast, keyboard navigation, screen-reader support, and form labels were in scope. Describe these areas without inventing test methods, measured results, or WCAG conformance.

- BSA calendar decisions confirmed by user: month/week/day views; ownership and own-event filtering; admin-specific views; calendar Create event action opens submission form; admin colors via picker/eyedropper or hex; bulk adding/deleting; overlapping events; month-view count for crowded dates. No exact overflow threshold, feedback/test results, or automatic color-contrast validation provided.

- BSA request/approval facts: enterprise-wide including executive broadcasts; form captured live/virtual/prerecorded format, location, coverage, selected admin, broadcast-link responsibility, recording/captions/subtitles needs, and people involved. Requests routed to a selected admin and reviewed in admin site; approval populated the calendar. Only admins could edit requests and approve/decline; admins had user/admin sites, regular users only user site. User site personalized events/videos; emails covered scheduled/changed/started milestones. Exact routing/acceptance stages and decline follow-up were not established.

- BSA submission refinement: users had varied technical backgrounds; form guidance had to be precise. Submission emails to requesters were intended within seconds, admins needed submissions and emails promptly, and visual pending-approval states communicated the waiting period. No measured latency, exact review deadline, specific feedback session, or before/after revision evidence was supplied.

- BSA feedback/delivery: feedback requested a proper end-to-end flow, complete cohesive design, and a separate admin portal that did not exist previously. User corrected v1 timeline to approximately FIVE months to production/use (not seven); v2 approximately TWO months. Do not assign particular features to a release or claim measured delivery improvements without more detail.

- BSA launch outcome: user recalls strongly positive feedback, easier navigation and form completion, improved email communication, and greater efficiency/traffic. Traffic, button interactions, and submission counts were recorded. No exact values, baseline, period, direct quotes, or causal measurement supplied; present as qualitative reported feedback and analytics scope only.

- Case-study section navigation should follow readers while scrolling; use a compact sticky bar with horizontally scrollable links on mobile and anchor offsets so headings remain visible.

- Mobile case-study navigation: replace the awkward horizontal link strip with a sticky labeled “On this page” selector that follows the current section. Keep sticky links on desktop.

- Include a persistent Selected work return link in the sticky case-study section bar on desktop and mobile.

- Mobile sticky nav layout: Selected work occupies its own top row; the labeled section selector sits below. Avoid squeezing the back link alongside the selector.

- Navigation preference: desktop main header should hide while scrolling down and return on upward scroll. On mobile, use a draggable floating Menu launcher with a dismissible main-links panel; close after navigation/inactivity and preserve keyboard focus. Keep the case-study return link and section picker sticky.

- Make the floating main-menu launcher draggable on desktop as well as mobile.

- Desktop floating launcher is a draggable Contact menu with LinkedIn and email, rather than duplicate main navigation. Mobile keeps the floating main Menu.
