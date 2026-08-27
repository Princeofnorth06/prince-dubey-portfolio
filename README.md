# Prince Dubey — Portfolio

Personal site for Prince Dubey, Flutter Developer & Full-Stack Mobile Developer. Cinematic near-black studio. Official BillBook and YoTrip assets live under `public/projects/`.

Content is typed in `content/site.ts` and `content/cases.ts`. Optional fields are omitted from the UI when empty. `siteUrl` is an empty placeholder — do not invent a domain.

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

## Routes

- `/` — identity, R3F workstation (CSS fallback on mobile / reduced-motion / no WebGL), bench cards, selected work, ClassNiti slice, experience, skills, achievements, education, contact
- `/work/apna-billbook`
- `/work/yotrip`
- `/work/classniti`
- `/work/election-logistics`

Store links live in `storeLinks` on each case. Apna BillBook: Google Play, App Store, Microsoft Store, and https://www.apnabillbook.com. YoTrip iOS App Store control is labeled “Available on the App Store”; Android is under Google Play review with no Play URL.

The homepage workstation uses Three.js / React Three Fiber behind `shouldMountBench()` in `lib/capability.ts`.

## Notes

- Resume is omitted (`resumeUrl` unset).
- Contact is mailto, phone, LinkedIn, and GitHub — no form.
- ClassNiti and Election Logistics have no public screenshots; visuals are labeled representations.
- Apna Driver is a quiet line under Apna experience only.
