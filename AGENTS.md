# Architecture rules

- Email designs live on a standalone preview route with URL-based device selection and scoped theme tokens; preview links never imply a real saved checkout or email sending.
- Email comparison variations are separate renderers beneath the original and share its device-width selection, so experiments preserve the initial design.
- Email variations share reassurance cards and a preview-only structured footer, so confirmed review and guarantee wording stays consistent across designs.
- Email reassurance presentation varies through an explicit prop, so a design change to one email leaves other comparison versions untouched.

- PDP v2's bottom promotional CTA scrolls to the existing package selector rather than starting checkout, so shoppers can choose their bundle first.
- V4's comparison receives its feature list from the page as props so comparison content remains separate from presentation.
- Shared comparison image placement is selected by page props so powder-specific sizing does not alter capsule pages.
- PDP v3's bottom promotional CTA scrolls to its existing package selector with reduced-motion support rather than starting checkout, so shoppers choose their powder bundle first.
- Powder selectors keep numeric quantities separate from labels and calculate dollar savings from the offer's total and comparison price.
- Powder bundle thumbnails composite the supplied photograph without generative label edits, preserving the product's appearance.
- PDP v3 loads its reference variable fonts through a head stylesheet link while mounted so unavailable static font requests do not silently substitute heading fonts.
- The powder benefits variation is an isolated component with scoped theme and fonts so experimental styling does not change existing sections; its #deal link targets the existing package selector.
- Trial powder benefit layouts live in one component chosen by a layout prop with one scoped theme, so rejected options can be removed without touching other sections.
- V3's selected centered editorial benefits section owns the Benefits navigation target and uses shared grid rows around a page-supplied photo so opposing benefits align and its image can change independently.
- V3's single-ingredient showcase is isolated above Benefits and uses an ingredient-only photograph so product photos and other page versions remain unchanged.
- V3 section transitions are styled under its page scope with thin straight borders and alternating surfaces so shared components do not change other versions.
- V3's published research section scopes its own theme tokens and inherits the page's fonts, so its palette and type follow the v3 page while its styling stays isolated.
- PDP v3's phone-only buy-box elements (benefit tiles, dots, short bullets, savings pill, in-button guarantee, moved review) are separate md:hidden copies beside the desktop ones, so the under-768px layout can change without altering desktop.
- Site images are real files in src/assets imported directly by Vite (no .asset.json pointers), so a clone of the repo contains every image the pages use.
- V3's timeline is an isolated component with milestone content separate from markup and the existing powder section theme, so copy can change without affecting other sections or page versions.
- V3's timeline owns its decorative photo backdrop separately from milestone content, so background styling does not change the approved copy.
- V3's selected guarantee pairs left-side promise text with the existing lifestyle photo and a package-scroll CTA in one scoped component, so its layout stays isolated from other sections and pages.
- The powder advertorial uses URL-selected styles and one shared item list; corrected Mistakes content is opt-in through an explicit prop so original comparisons remain unchanged.
- The powder advertorial's buy buttons are plain links to one shop URL constant rather than in-app routes, so the destination changes in one place.
- The Canada capsule page is its own page file beside v4, with numeric bottle counts in its package table, so Canadian prices and copy never alter the original page; shared sections take regional wording and corner style through props.
