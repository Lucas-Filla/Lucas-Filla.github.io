# My Personal Website

My portfolio website, designed to look and work like a book. 

**Visit it at [lucasfilla.com](https://lucasfilla.com)!**

[![A page turning from About to Projects](public/images/lucasfilla-com-demo-still.png)](https://lucasfilla.com)

## Features

- **Page flips** - Every turning page shows the real page behind it, and its tab turns with it.
- **High points map** - Click a state to see photos from its highest point.
- **Phone layout** - Phones get one page at a time, with the tabs along the bottom.
- **Blog** - Each post is a Markdown file.
- **Real HTML pages** - Every link has its own page that can be read without JavaScript.

## Tech Stack

- **Framework:** React and TypeScript (Vite)
- **Styling:** CSS
- **Design:** Figma
- **Deployment:** GitHub Pages

## Run it

You need [Node.js](https://nodejs.org) 22 or newer.

```bash
npm install
npm run dev
```

`npm run build` makes the finished site in `dist`. Pushing to `main` publishes it.

## Adding things

| To add       | Do this                                                             |
| ------------ | ------------------------------------------------------------------- |
| A project    | Copy a block in `src/data/projects.ts`                              |
| A job        | Copy a block in `src/data/experience.ts`                            |
| A high point | Copy a block in `src/data/highPoints.ts` (needs at least one photo) |
| A blog post  | Copy `src/posts/template.md`, rename it, and set `draft: false`     |
| A new resume | Put the PDF in `public/resumes` and update `src/data/links.ts`      |

Images and videos go in `public/images`. Colors, text sizes and animation times are at the top of `src/index.css`.

## How it works

- `src/spreads.tsx` turns a link into the pages to show.
- `src/components/Book.tsx` draws the book and flips the pages.
- `src/components/Phone.tsx` is the layout for screens under 1000px wide.
- `src/prerender.tsx` and `scripts/make-pages.mjs` make an HTML file for every page, plus the sitemap.

## License

The code is under the [MIT License](LICENSE). My photos, writing and resume are not, so please don't reuse them.
