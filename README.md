# FunPhonemes — Next.js Website

A responsive bilingual (English/Arabic) phonics-learning website for children aged 4–7 and their families.

## Run locally

```bash
npm install
npm run dev
```

Open http://localhost:3000.

## Stack

- Next.js App Router, React and TypeScript
- Tailwind CSS with custom responsive styling
- GSAP dependency retained from the source project
- Lucide icons
- Nunito and Cairo variable fonts
- English/Arabic language switch and RTL layout
- Interactive A/B/C/D letter-practice cards, parent learning sections, guides, FAQ-style resources and contact actions

## Deployment

The project is configured for a static export. Run:

```bash
npm run build
```

Deploy the generated `out/` directory to a static host.

## Media note

Site photos live in `public/images/` as WebP. Section photos have a 1600px file and an `-800` version for small screens; gallery photos are in `public/images/gallery/` and are listed in `components/Photos.tsx`.

The audio clips are not in this repository. Add the original `public/audio/` directory before publishing: the letter-practice component expects `/audio/letter-a.mp3` through `/audio/letter-d.mp3`.

## Commerce and launch checklist

This is an informational learning website, not a live checkout. Product availability is inquiry-only. Before launch, confirm approval for educator and book photography, verify contact details and bilingual copy, and add required privacy/eCommerce disclosures.
