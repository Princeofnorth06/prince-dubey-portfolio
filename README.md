# Prince Dubey — Portfolio

Personal site for Prince Dubey, Flutter Developer & Full-Stack Mobile Developer. Cinematic near-black studio. Official BillBook, YoTrip, and ClassNiti assets live under `public/projects/`. Portrait at `public/prince/portrait.jpg`.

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

Store links live in `storeLinks` on each case. Apna BillBook: Google Play, App Store, Microsoft Store, and https://www.apnabillbook.com. YoTrip iOS App Store control is labeled “Available on the App Store”; Android is under Google Play review with no Play URL. `https://yotrip.com` is linked as the official site, not a store.

Todo and Quiz GitHub repos are listed as other public Flutter repositories with stock READMEs — not case studies. Election Logistics may link `https://github.com/Princeofnorth06/police` as a public Flutter repo named police (stock README, not a store listing).

The homepage workstation uses Three.js / React Three Fiber behind `shouldMountBench()` in `lib/capability.ts`. The monitor uses an official Microsoft Store BillBook screenshot.

## Notes

- Resume is omitted (`resumeUrl` unset).
- Contact is mailto, phone, LinkedIn, and GitHub — no form.
- ClassNiti, Election Logistics, and Apna Driver have no public product screenshots; case visuals are labeled representations. ClassNiti uses official app icons (`icon-dark.png` on charcoal, `icon-light.png` on light) — those are brand marks, not UI screenshots. No ClassNiti store links.
- Apna Driver is a quiet line under Apna experience only.

## Deployment

Production deploys from GitHub branch main via Vercel Git integration. Other branches and pull requests get preview deployments.

Future updates:

    git add .
    git commit -m description
    git push


