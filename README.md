# Prince Dubey — Portfolio

Personal site for Prince Dubey, Flutter Developer & Full-Stack Mobile Developer. Studio Nocturne design. HTML-first: no WebGL, React Three Fiber, or three.js.

Content is typed in `content/site.ts` and `content/cases.ts`. Optional fields are omitted from the UI when empty. `siteUrl` is an empty placeholder — do not invent a domain; set it before deploying if you need absolute sitemap and Open Graph URLs.

## Run locally

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Build

```bash
npm run build
```

Typecheck:

```bash
npm run typecheck
```

That runs `tsc --noEmit`.

## Routes

- `/` — identity, bench artifacts, selected work, ClassNiti slice, experience, skills, achievements, education, contact
- `/work/apna-billbook`
- `/work/yotrip`
- `/work/classniti`
- `/work/election-logistics`

YoTrip iOS is live on the App Store; Android is under Google Play review. There is no App Store URL in this repo, so no store button is rendered.

## Notes

- Resume is omitted (`resumeUrl` unset).
- Contact is mailto, phone, LinkedIn, and GitHub — no form.
- Bench cards are keyboard-focusable HTML links. `lib/capability.ts` gates a future canvas; this pass does not mount one.
