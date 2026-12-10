# Portfolio content requiring owner review

## FitJournal AI

- `public/projects/FitJournalAI-graphic.svg` is an illustrative graphic, **not an application screenshot**. `public/projects/FitJournalAI-social.png` is a raster copy for social previews. Replace these with approved public imagery if it becomes available. Do not use authenticated owner data.
- Confirm the wording in `app/[locale]/lib/projects-data.ts` against the public repository and your preferred recruitment tone. The public demo uses fictional data and no live provider calls; the owner application requires sign-in.

## Unavailable project links

These links returned HTTP 404 in an anonymous check during Sprint 7 and are hidden from the portfolio UI. Recheck them before restoring; enter a verified working URL in the corresponding `gitHubLink` or `demoLink` field in `app/[locale]/lib/projects-data.ts`. Empty strings mean no external button is shown.

| Project ID | Link | Last checked result |
| --- | --- | --- |
| 1 QuickShop frontend | `https://quickshop-frontend-vite.vercel.app/` | 404 |
| 2 QuickShop API | `https://quickshopapi-844fd64d6465.herokuapp.com/api` | 404 |
| 4 MovieScope API | `https://cezarszlmyflix-0212aa467a8d.herokuapp.com/` | 404 |
| 5 Meet | `https://github.com/cezarszl/Meet-App` | 404 |
| 5 Meet | `https://cezarszl.github.io/meet/` | 404 |
| 6 Chat App | `https://github.com/cezarszl/chatapp` | 404 |
| 7 MovieScope Angular | `https://github.com/cezarszl/MovieScope-client-Angular` | 404 |
| 7 MovieScope Angular | `https://cezarszl.github.io/MovieScope-client-Angular/` | 404 |

Project records and routes remain intact. Anonymous HTTP 404 can also mean a private or moved repository; the owner can supply an accessible replacement.

## CV and contact details

- The previous CV URL at `https://coach-courses-us.s3.amazonaws.com/exercises/723/61551/0835f576ed5066d2f35ccab4acc12a23/cezary-szal-resume--1-.pdf` returned HTTP 403 with S3 `AccessDenied`. No CV/PDF exists in this repository. Home and About now invite visitors to request a CV via the contact route. Supply a public, current PDF and approve its wording before restoring a download button.
- The contact form page shows `cezarszal@gmail.com`; the legal notice shows `cezarszl@gmail.com`. Decide which address should be used and review the legal notice before any changes. The form uses Web3Forms; its delivery was not tested with a real submission.
- Review legal and privacy text for current accuracy; no legal claims or addresses were changed in this sprint.
