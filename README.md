# First Line: a security awareness course

A short course for new hires, designed as a case file: eight exhibits on the scams that actually reach people, a ten-question "scam or legit?" quiz, and a printable certificate. Everything a trainee types stays in their own browser.

The content is for a fictional company, Example Co. Every name, address and phone number is made up: addresses use the reserved `example.com` and `.example` names, and phone numbers use the reserved 555-0100 to 555-0199 range.

## Try it

```bash
npm install
npm run dev
```

Open http://localhost:5175.

## What's in it

- **Exhibits (lessons).** Each lesson is an exhibit sheet: a drawn evidence plate, a few points, one sentence to remember, and often a realistic example drawn in HTML (an email, a text thread, a link with its real destination, or a sign-in prompt) with its red flags marked by numbered evidence markers.
- **Quiz (rulings).** One message per screen; the trainee rules scam or legit. The ruling is stamped at once, and only then are the red flags marked on the exhibit.
- **Results and certificate.** The pass mark is set in the content (80% here). A pass unlocks a certificate with the trainee's name, which prints on its own page. A fail lists what to review, with a retake.
- **Report it.** A quick reference for what to do when something looks wrong, with the organization's contacts.

## Make it your own course

All content lives in three JSON files in `content/`. The course is named First Line. Swapping to another subject, or another organization, means editing those files; no code changes.

| File | Holds |
|---|---|
| `course.json` | Title, organization, duration, pass mark, the "Report it" steps, and `contacts` |
| `lessons.json` | The lessons, in order, grouped by `section`, each with a `plate` (one of the eight drawn illustrations) |
| `questions.json` | The quiz: a scenario, an optional example, the answer (`scam` or `legit`), an explanation, and red flags |

- **Evidence markers.** Any example can list `marks`: each pins a short note to one part of it (`from`, `subject`, `body-2`, `message-1`, `actual`, `detail`, and so on). The validator rejects a mark on a part the example doesn't have.
- **Tokens.** Write a contact once in `course.json` under `contacts` and use it anywhere as `{{name}}`, for example `{{helpdeskPhone}}`.
- **Validation.** `src/course/parse.ts` checks all three files at start-up and in the tests: missing fields, a wrong answer value, a scam with no red flags, a repeated id, an unknown token, an unknown example kind. It lists every problem with its location, and the build stops.
- **Versioning.** Bump `version` in `course.json` when the lessons or questions change, so trainees' saved progress from the old version is dropped.

## How it's built

- **App:** React 19, TypeScript 7 and Vite 8. No router, state or UI library: hash routes and two small hooks.
- **Content:** JSON, validated into typed objects; tokens are filled in before validation.
- **Examples:** one component per kind, chosen from a lookup table, so adding a kind is one entry and one component. Marked parts carry numbered tents; hovering or focusing a finding outlines its part.
- **Plates:** eight SVG illustrations in one grammar (ink keyline, flat palette fills, photo grid, scale ruler, one evidence marker), colored by CSS classes so they follow the color scheme and forced colors.
- **Design:** documented in `DESIGN.md`; product context in `PRODUCT.md`.
- **Saved progress:** `localStorage`, under a key that includes the course version. Reading it back keeps only what still fits the course. Nothing is sent anywhere, and the course works without storage.
- **Certificate:** printed with the browser's own dialog (or saved as PDF from it); a print stylesheet leaves only the certificate on the page. No email service.
- **Accessibility:** native buttons and links, a skip link, focus moved to each new view and to quiz feedback, a native `<progress>` meter, text labels alongside every color, light and dark schemes, forced-colors and reduced-motion support.
- **Tests:** Node's built-in runner: the shipped content parses, only reserved names and numbers appear in it, validation catches each kind of mistake, scoring passes at exactly the pass mark, and stale saved progress is cleaned.
- **Hosting:** a static build; `wrangler.jsonc` and `public/_headers` (a strict Content-Security-Policy) are ready for Cloudflare Workers.

## Scripts

| Command | What it does |
|---|---|
| `npm run dev` | The course with live reload |
| `npm test` | All tests |
| `npm run typecheck` | Type-check everything |
| `npm run build` | Type-check, test, then build into `dist/` |

Node 22.18 or later (tests run TypeScript directly through Node's type stripping).

## Not built

- No tracking of who completed the course: there is no server, by design. An organization that needs records would add one.
- The certificate is not verifiable; it is a printout for the trainee.
- One course per build.

## How this was made

Designed by Carlos Encinas Guerrero and built with Claude Code, an AI coding agent: he set the requirements and the design and reviewed the result; the agent wrote most of the code and the course text.

## License

The code is under the [MIT License](LICENSE): the course engine, views and styles in `src/`, and the configuration files.

The content is not. It is © 2026 Carlos Encinas Guerrero, all rights reserved:

- the course text in `content/` (lessons, quiz questions, course details)
- the drawn plates in `src/web/plates/` and the example messages in `src/web/examples/`
- `PRODUCT.md`, `DESIGN.md` and the text of this README

Where one file holds both, the code is MIT and the words and drawings are not. To make it your own course, replace the content with your own.
