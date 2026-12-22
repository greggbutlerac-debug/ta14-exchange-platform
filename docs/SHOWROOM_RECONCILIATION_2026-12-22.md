# Showroom inventory and placement reconciliation — 2026-12-22

Baseline: main commit `656f64d82247c657080d0145cfc1e61818ec36e8`. Scope: showroom-related PRs created from December 1 through December 22, their known public routes, central registry and institutional entrances. Navigation-only candidate; do not merge before build and live desktop/mobile review. A merged route is not independent proof of deployment or approval.

## Existing public navigation corrections

| Asset | Primary institutional entrance | Registry / cross-link disposition |
|---|---|---|
| PAIR v1.1 (#799) | Environmental Integrity Governance | Direct PAIR door repaired; central inventory entry added; environmental collection already links to PAIR |
| Global Open Indoor Air Quality Governance guided learning (#803, #805) | World 08 / EIG | Central inventory and environmental collection added; existing dedicated World 08 retained |
| Clean Air, Developing Minds | EIG / World 08 | Registry already contains it; environmental class and relevant worlds linked |
| GO AQS (#759) | World 08 / EIG | Existing environmental registry/class retained; direct world cross-links |
| EPA TA14-EPA-001 (#777, supersedes open #774) | EIG | Existing main route, registry and environmental class verified; link from EIG |
| WHO TA14-WHO-001 (#765) | International institutional research / EIG | Existing registry entry; separate international institutional link outside country count; environmental cross-link; preserve independent research and review caveats |
| RSACCC 2026 (#781) | EIG; Events & Presentations | Existing registry entry; environmental links |
| FGDT (#817) | Intelligent Buildings / Governed Autonomy | Existing public registry and Intelligent Buildings entrance retained; Governed Autonomy and AuthorityGate cross-links |
| RCG (#767) | Governed Autonomy / AuthorityGate | Existing registry retained; direct world links |
| AMSGA (#787) | Governed Autonomy / AuthorityGate | Existing registry retained; direct world links |
| FGBA v1.0 (#775) | Intelligent Buildings | Direct entrance; v1.1 revision #778 remains under review |
| ABGC-001 (#763) | Intelligent Buildings | Existing registry retained; direct entrance |
| IHDD (#788) | Academy HVAC | Existing registry retained; direct entrance |
| HVAC Diagnostic Record and Credential Registry | Academy HVAC | Existing main routes linked from Academy lobby; #807 enhancement remains review-only. Credential registry is a registry, not a duplicate showroom |
| Management Systems to Governed Consequences (#782, #784) | Institution & research | Public teaching page added to registry and foundational entrance |
| Fire Chief Electrical Shutoff | Global Institutional Engagement / examinations | Existing registry and related class link verified; #813 illustration/PDF enhancement pending |
| Integration Boundary | AuthorityGate / Interoperability & Systems | Existing registry retained; #815 updated artwork pending |
| Iraq and Malawi (#761) | Country & Institutional index | Both existing registry routes restored to country index, neutral statuses; three general-purpose routes reclassified without changing their URLs. Current country list has 27 unique country-facing URLs, all represented in the central registry. WHO is separately listed as an international institution. Reconcile #761 rather than merging its stale diff blindly. |

## Pending release or explicitly unlisted

| Review surface | Intended home after authorization | Reason not publicly indexed/promoted by this candidate |
|---|---|---|
| AIR illustrated showroom (#809, /atmospheric-integrity-records) | EIG, environmental collection, central library, World 08 | Route absent on main; review/noindex branch already links AIR from EIG. Merge approval and preview checks still outstanding. Upon release reconcile the EIG PAIR correction and add AIR registry + environmental class entry, cross-link World 08 and verify canonical/indexable metadata. Keep original records workspace available separately. |
| AuthorityGate Citadel four expanded rooms (#808) | AuthorityGate / Citadel | Existing room routes remain. Do not replace with unapproved preview or bypass qualification/readiness gates. |
| AuthorityGate Partner Program (#814) | AuthorityGate / Commercial Partnerships | Draft noindex; pricing/contract/readiness approval, live checks pending |
| Professional Services (#812) | Commercial Services | Existing production route retained, draft enhancement and delivery gates remain |
| Showroom Development (#802) | Commercial Services | Draft; validated delivery and founder approval pending |
| Refrigerant Integrity Governance (#818) | EIG / HVAC / Academy | Draft; noindex/QA and owner release gates; do not imply hardware or standards adoption |
| Air-pollution accountable action (#806) | EIG / environmental collection | Scientific review HOLD; do not promote as approved |
| Quali-Breeze Ghana (#793) | Global Engagement / Ghana | Partner identity, branding and consent hold |
| IoT Day Mauritania (#810) | Global Engagement / Africa; Academy education | Main has explicit noindex, unlisted educational review; local organizer/translation approval pending |
| Kubernetes and Beyond (#794, #801) | Governed Autonomy / AI Governance / Interoperability | Main layout explicitly noindex; private review status retained |
| ADCWG water governance (#795) | EIG / Intelligent Buildings / data centers | Merged review route, deliberately unlisted/noindex; release checks pending |
| Generational Intelligence (#783, #785) | Governed Autonomy / institutional research | Unlisted review route; noindex and independent review pending |
| Mauritius (#768, #770, #772, #773) | Global Engagement / Mauritius | Originally unlisted institutional review; no public authorization inferred from merge |
| Sandy Clarity (#771) | Global Engagement / People & Practitioners | Review-only; partner approval required |

## Verification and release protocol

- Each approved public showroom: canonical production path, one primary registry row, appropriate parent and secondary cross-links, discoverability/search and sitemap registration (sitemap derives public showroom paths from registry), existing content preserved.
- Explicit review-only/unlisted routes must not be added to public navigation or sitemap.
- Source comparison: all new internal destinations have a corresponding page on baseline main; no new duplicate registry routes; 27 country entries reconciled.
- Build/typecheck, preview deployment readiness, desktop/mobile visual and link verification are outstanding. No production merge or publication authorization is represented.
- On future showroom release, update the registry, parent doorway, cross-links, and navigation tests in the same pull request, while preserving review constraints.
