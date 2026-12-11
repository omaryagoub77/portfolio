# Portfolio design audit

Baseline and follow-up completed December 10, 2026. P0 means a critical blocker, P1 a high-impact issue, P2 a medium-impact issue, and P3 minor polish. No P0 issue was confirmed.

## Scope and overall assessment

The site uses static HTML, shared CSS, vanilla JavaScript, and Firebase Authentication and Firestore. GitHub Pages serves the static files directly. Reviewed the homepage hero, projects, skills, about, education, writing, contact and footer, plus the public header, blog list and detail, sign-in, sign-up, and the dashboard’s access gate, overview, post list, editor, inbox and confirmation dialog. `src/components` is empty. `guide.css` is an unlinked Figma export, and `black-hole.js-master/` is an upstream example. Neither is part of the portfolio UI. Original images and the optional portrait effect are retained.

The portrait, geometric type and real project imagery established the site’s identity. The baseline desktop starfield, outlined title, and glowing controls competed for attention. Decorative numbering, repeated cards, and tiny project captions delayed the work. On smaller screens, a large gap separated the hero copy and portrait, while competing compact menu rules complicated navigation.

Impeccable’s `init`, `document`, `critique`, `audit`, `polish`, and `harden` playbooks guided the source and browser review. The `critique` review used independent design and detector assessments. `PRODUCT.md` records the brief and marks the inferred audience, and `DESIGN.md` and its sidecar document the design system. `npx impeccable detect` separately ran the deterministic source checks. Its direct localhost scan timed out, so the rendered scans used Impeccable’s Chromium CDP support.

## Findings and disposition

| Priority | Baseline finding and affected area | Disposition |
| --- | --- | --- |
| P1 | Public and account primary buttons displayed white on orange at 3.1:1. The admin delete button was also below 4.5:1. | Dark text on orange measures 6.03:1. The delete action uses light text on a darker red. |
| P1 | Compact Home and Blog navigation could disappear when JavaScript failed, lose focus on close, and report an incorrect current destination. | Consolidated the breakpoint and added accessible state, Escape, managed focus and visible links without JavaScript. |
| P1 | Desktop starfield reduced hero legibility. The role wrapped awkwardly at wide desktop sizes, and mobile left a 120–200px gap before the portrait. | Made the hero title solid, capped its scale, tightened mobile spacing, and moved visual effects inside the portrait frame. |
| P1 | Contact could submit through the default browser action while Firebase was unavailable. Blog, dashboard and auth could appear stuck in loading. | Network controls wait for their handlers. Explicit loading, error and retry states cover missing services, and contact retains input after a failed write. |
| P1 | Dashboard Cancel and New post could discard edits. Saving a draft of a published post also took it offline without warning. | Confirm discard and unpublish, explicitly label the two publish states, validate fields, and make fields read-only during writes. |
| P1 | Signup refers to terms and a privacy policy the site does not supply, while Google signup takes a different path. | Open. The owner needs to supply approved policy content and decide where both signup paths should show it. |
| P2 | Home had repeated glows, gradient panels, static card motion, generic numbered labels and shallow buttons or tags. | Used solid surfaces and dividers, removed the repeated motion, and applied consistent rounded controls, compact tags and preview frames. |
| P2 | Skills and self-assessments arrived before the work. Project previews had tiny captions and, in two cases, duplicate destinations. | Moved Selected work up, enlarged and clarified linked captions, and added the existing HabitFlow app screens in an expandable gallery. Individual project contributions and a skill-rating scale require the owner’s input. |
| P2 | Public pages lacked skip links. Blog article pages could expose two H1s, list headings skipped a level, and short auth pages could hide their main heading. | Added skip links and logical heading structure. Blog detail puts the article first, and the form heading stays visible on compact auth pages. |
| P2 | Project images loaded eagerly without dimensions. The original WebGL portrait effect was loaded on idle even if unused. | Added dimensioned, lazy-loaded WebP variants. The seven linked project images fell from about 2.0 MB to 265 KB. The original effect remains on desktop mouse entry. |
| P2 | Auth copy implied a collaboration workspace that the forms do not expose. Education described interrupted high-school and university studies. | Aligned account copy to the actions. Preserved education wording pending confirmation of the timeline. |
| P2 | Dashboard destinations were difficult to identify on mobile and long titles could truncate. | Made the public blog link available on mobile, moved focus to the active panel heading and allowed long text to wrap. Panel history and shareable panel URLs remain open. |
| P3 | Shared CSS used mismatched cache versions. Unused UI experiments were still present and the site lacked a favicon. | Unified the cache revision, removed disconnected scripts, and added a favicon and basic social metadata. |

## Follow-up critique and technical audit

The independent design critique improved from **21/40 to 28/40**. The revised home puts the role and work first, and the account screens put their task first. The most consequential open usability issue is the missing signup policy. The technical score summarizes the observed checks and leaves full WCAG conformance unverified.

| Technical audit dimension | Before | After | Evidence |
| --- | ---: | ---: | --- |
| Accessibility | 2/4 | 3/4 | Improved CTA contrast, focus, headings, landmarks, fallback and motion handling |
| Performance | 2/4 | 3/4 | Compressed screenshots, lazy loading and bounded visual effects |
| Theming | 2/4 | 3/4 | Shared surface, focus and rounded control styles |
| Responsiveness | 2/4 | 4/4 | No horizontal overflow in the seven checked widths |
| Implementation integrity | 2/4 | 3/4 | Fewer disconnected styles and consistent feedback for asynchronous forms |
| **Total** | **10/20** | **16/20** | |

## Detector comparison

| Impeccable check | Primary before | Primary after | Advisory before → after |
| --- | ---: | ---: | ---: |
| Installed detector, five HTML files with shared styles | 54 | 4 | 59 → 10 |
| Installed detector, five live routes at 1280×800 | 41 | 0 | 9 → 7 |
| Installed detector, five live routes at 390×844 | 37 | 0 | 9 → 5 |

The npm baseline scan over the five HTML files, active stylesheet and scripts reported 55 primary findings and 15 advisories. Including the unused Figma export yielded 89 primary findings and 15 advisories. No findings were filtered with ignore rules. The remaining source warnings concern About, Writing and Contact padding and homepage typography. The sections compute to 115px and 64px vertical padding at 1280px and 390px, and the homepage H1/H2 compute to 74px/58px and 40px/32px. Those warnings reflect static parsing of responsive styles. Remaining rendered advisories concerned short final lines of copy.

## LightRays follow-up

React Bits’ LightRays shader now runs in a plain HTML canvas inside the portrait. CSS keeps the lighting contained and provides a static fallback. JavaScript renders a brief opening and follows a desktop pointer within the portrait. The canvas rests once the movement settles, pauses offscreen and in hidden tabs, and draws a static frame when reduced motion is requested. The original desktop starfield remains available on portrait hover. The React Bits license notice is included with the adapted source. [React Bits Light Rays](https://reactbits.dev/backgrounds/light-rays)

## Verification and remaining manual checks

- GitHub Pages serves static files directly. This repository has no declared build, lint, or type-check command. Local checks covered static packaging, HTML validity, CSS and JavaScript syntax, relative URLs, form labels, assets and fragments.
- Browser coverage included 35 layout and console checks across five routes and seven widths from 320px to 1920px. Interaction coverage included keyboard and touch navigation, the floating header, project images, blog list/detail, password visibility, contact validation and retry, dashboard confirmation, CDN failure, reduced motion, and no-JavaScript navigation. Firebase write-path testing used local fixtures. Live read checks covered the homepage feed, blog and signed-out admin gate.
- Axe found no violations in the selected WCAG A/AA and best-practice rules on the five routes and a blog detail fixture. Chromium verified LightRays rendering, pointer response, its idle state, offscreen pausing, reduced motion, and the CSS fallback with WebGL2 unavailable. The rendered detector repeated all ten desktop/mobile checks after the effect was added, again with zero primary findings and 12 advisories.
- Seven external project URLs and the GitHub profile returned HTTP 200. LinkedIn returned HTTP 999 to the automated request. External project sign-in was outside the portfolio review.
- Live Google sign-in, account creation, contact submission and owner dashboard writes remain unverified. The published site was left alone.
- Impeccable and the VS Code extension were present before the audit. The project hook is enabled and wired for GitHub Copilot with a PowerShell command for Windows. Its launcher was invoked locally. Reload an already-open VS Code window and start a trusted Copilot session to load the updated config. Automatic execution inside an authenticated Copilot session remains unverified.

Questions skipped because the brief supplied the improvement scope and asked for implementation after the critique.
