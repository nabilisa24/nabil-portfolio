# Muhammad Nabil — Internship Portfolio

A single-page internship portfolio built from `PRD.md`, with seven chapters, a
scroll-tracking sidebar and accessible accordions.

Built with Vite, React, TypeScript and Tailwind CSS v4.

## Run locally

```bash
npm install
npm run dev
```

Open http://localhost:5173.

```bash
npm run build     # type-check + production build
npm run preview   # serve the built site
```

## Where to edit

- **All text and facts:** `src/data/content.ts`. Every `[square bracket]` value
  is an intentional placeholder for a missing fact.
- **Colours and fonts:** `src/index.css` (`@theme` tokens).
- **Components:** `src/components/`. **Chapters:** `src/sections/`.

## Add the real images

Drop these files into `public/images/` (the site shows a neat placeholder until
they exist):

| File | Used for |
| --- | --- |
| `portrait.jpg` | Home arched portrait (Fig. 01) |
| `my-story.jpg` | My Story photo (Fig. 02) |
| `emenoxr-1.jpg` | EmeNoxr case study screenshot |
| `price-observatory.png` | The Price Observatory screenshot |
| `certificates/bengkel-tampin.jpg` | Bengkel Cabaran Inspirasi Inovasi Pintar, Tampin photo |
| `certificates/cabaran-negeri-sembilan.jpg` | Cabaran Inovasi Pintar, Negeri Sembilan photo |

## CV

`public/cv.pdf` is Muhammad Nabil's resume; the **View My CV** button links to
this file.

## Deploy to GitHub Pages

```bash
npm run build
```

Upload the `dist/` folder (or serve it from a `gh-pages` branch). `vite.config.ts`
uses `base: './'`, so assets work from a project subpath. There is no router, so
no 404 fallback is needed.
