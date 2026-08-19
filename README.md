# Shusen Ni - Academic Website

A single-page academic profile for Shusen Ni, built from the supplied LaTeX and
PDF CV. The structure follows the reference site's biography, news, selected
publications, projects, awards, and contact flow while keeping every personal
fact grounded in the CV.

## Run locally

Requirements: Node.js 22.13 or newer.

```bash
npm install
npm run dev
```

Open `http://localhost:3000`. Run `npm run build` before publishing.

## Main content files

- `app/page.tsx` - page structure and section components
- `app/data.ts` - publications, news, projects, awards, and academic service
- `app/globals.css` - typography, colors, responsive layout, and placeholders
- `app/layout.tsx` - page title, description, icons, and social metadata
- `MEDIA_CHECKLIST.md` - exact filenames and crop guidance for replacement images

## Replacing images

Place each image at the exact location listed in `MEDIA_CHECKLIST.md`. The page
uses neutral fallback panels until the file exists, so no code change is needed.

Examples:

```text
public/assets/profile/profile.jpg
public/assets/publications/J1.png
public/assets/projects/multiphase-propulsion.png
```

The current CV is already available at
`public/assets/cv/Shusen_Ni_Academic_CV.pdf`.

## Updating content

Edit structured entries in `app/data.ts`. Introductory biography, education,
teaching, work experience, mentoring, and contact copy are in `app/page.tsx`.
Keep publication identifiers and image filenames stable to avoid changing the
existing asset mapping.

