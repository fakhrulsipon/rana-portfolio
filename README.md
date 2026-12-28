# Rana — Portfolio

Next.js (App Router) + TypeScript, frontend only. Design follows the Portfolio Guide (dark `#121110`, accent `#ff3b2f`, Geist / Geist Mono).

## Run

```bash
npm install
npm run dev      # http://localhost:3000
npm run build && npm start
```

## Edit content

All text, contact details, skills and projects live in `lib/content.ts`.
Images: `public/images/` (profile) and `public/work/` (project screenshots, WebP).

## Structure

- `components/Loader.tsx`: timecode loader (fires `app:ready`)
- `components/Cursor.tsx`: dot + ring + halo cursor follower
- `components/Hero.tsx` (name + framed portrait), `SkillsStrip.tsx`, `Work.tsx`, `Process.tsx`, `About.tsx`, `Contact.tsx`
- `components/Nav.tsx`: frosted pill nav + rainbow progress line
- `components/Collab.tsx`: floating glossy "let's collab" pill

## Deploy

Push to GitHub and import on Vercel, or run `npx vercel deploy --prod`.
