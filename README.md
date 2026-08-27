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

Store links live in `storeLinks` on each case in `content/cases.ts`. Apna BillBook is live on Android (Google Play), iOS (App Store), and Windows (Microsoft Store). YoTrip iOS is live on the App Store; Android is under Google Play review and has no Play URL. The YoTrip control is labeled “Available on the App Store”.

## Notes

- Resume is omitted (`resumeUrl` unset).
- Contact is mailto, phone, LinkedIn, and GitHub — no form.
- Bench cards are keyboard-focusable HTML links. `lib/capability.ts` gates a future canvas; this pass does not mount one.
