# Reserved assets

No personal images, screenshots, email or résumé have been supplied. Keep visible labeled placeholders until real files exist. Content fields should use null for unavailable media; only render an image when a supplied path is configured. Asset files alone do not enable UI: set the corresponding editable content field too.

| Asset | Intended public path |
| --- | --- |
| Hero portrait (portrait 4:5) | /images/portraits/hero.webp |
| About photograph (portrait 4:5) | /images/portraits/about.webp |
| Paddock Labs screenshots (landscape 16:10) | /images/projects/paddock-labs-01.webp, -02.webp |
| EatWhat screenshots (landscape 16:10) | /images/projects/eatwhat-01.webp, -02.webp |
| Campus Slot screenshots (landscape 16:10) | /images/projects/campus-slot-01.webp, -02.webp |
| NEX Installer screenshots (landscape 16:10) | /images/projects/nex-installer-01.webp, -02.webp |
| Interest photos | /images/interests/tennis.webp, design.webp (photography and motorcycling removed at the user's request, Dec 2026) |
| Résumé | /resume/sanupa-gunarathne.pdf |

Put files under public/ using these paths. Provide meaningful alt text based on actual image content. Keep photographs authentic; do not generate substitutes. Set contact email in src/data/personal.ts once provided. Project links, roles, milestones and statuses still require verification.

## Editable fields

Hero/about portraits: `personal.heroPortrait` / `personal.aboutPortrait`. Project screenshots: each entry's `screenshot` field in projects.ts. Interest photos: each `image` field in interests.ts. All use local paths under public/ and render through Next Image once configured; existing placeholders remain until then. Multiple case-study screenshots will be connected in Phase 5.

## Case-study screenshots (Phase 5)

Set overview images in `src/data/projects.ts` (`screenshot`). Each study in `src/data/case-studies.ts` has two gallery entries; set their `image`, `alt` and `caption` fields individually. Use `/images/projects/<slug>-01.webp` and `/images/projects/<slug>-02.webp`, where the exact slugs are `paddock-labs`, `eatwhat`, `campus-slot`, and `nex-installer`. These render real screenshots in the native viewer once supplied. Placeholder captions and descriptions must be replaced with accurate image descriptions.

## Supplied hero portrait — crimson refinement

The user supplied a full-length outdoor photograph and requested a halftone interpretation. Its edited, cropped monochrome/crimson treatment is bundled as `/images/portraits/sanupa-halftone.webp` and selected in `personal.heroPortrait`. The treatment was made from that supplied photograph; it is not a substitute portrait or stock person. The untouched upload is not bundled in this checkout. Change the editable path to replace the treatment later. About and project/gallery media remain placeholders until supplied.

## Background-free portrait (latest)

`personal.heroPortrait` now selects `/images/portraits/sanupa-cutout.webp`, an alpha-enabled, optimized background-removal edit of the existing halftone portrait. It is about 158 KiB and has verified transparency. The previous halftone asset is retained. No stock/replacement person was introduced; the available source was the already edited portrait, not an untouched original photograph. Hero AI logo SVGs are local under `/images/ai/`; credits and the bundled MIT license are recorded in ATTRIBUTIONS.md.
