# Kyanh Khuong: Graphic Design Portfolio

Portfolio website for Kyanh Khuong, a graphic designer based in Southern California. It shows his branding, merchandise, packaging, print, motion and drawing work.

![Work page showing the intro and project grid](docs/screenshot.jpg)

## Pages

- **Work** (`/`): short intro and a grid of 10 projects
- **About** (`/about`): portrait and bio
- **Project pages** (`/work/...`): description, full-width images or videos, and a link to the next project

Projects: Baja Racing, Sonic Powerbrush, Chem & Biochem Club, Faded magazine, Zoo Land Duh, Cafe Flora, Motion, Tsuka, Typography and Drawing.

## Built with

React 19, React Router 7 and Vite 6, with plain CSS and the Ubuntu Mono font.

## Run it locally

You need [Node.js](https://nodejs.org) 20 or newer.

```bash
git clone https://github.com/chuchainz/Graphic-Designer-Website.git
cd Graphic-Designer-Website
npm install
npm run dev
```

Open the link it prints, usually http://localhost:5173.

| Command | What it does |
|---|---|
| `npm run dev` | Runs the site and updates it as you edit |
| `npm run build` | Creates the finished site in `dist/` |
| `npm run preview` | Serves the finished build for a last check |

## Update the content

| To change | Edit |
|---|---|
| Project text and order, email, LinkedIn | `src/content.js` |
| Intro and bio | `src/App.jsx` |
| Colors, fonts and layout | `src/styles.css` |
| Portrait | `public/portrait.jpg` |
| Drawing on the Work page | `public/work/hero.webp` |

To add a project:

1. Put the images in `public/work/` as `.webp`, including a 1288 × 860 cover named `cover-<slug>.webp`. Videos are `.mp4` with a matching `.webp` still.
2. Add each gallery image or video still to `src/images.json` with its width and height. The cover doesn't need an entry.
3. Add the project to the list in `src/content.js`.

## Deploy

Every push to `main` publishes the site to GitHub Pages at https://chuchainz.github.io/Graphic-Designer-Website/, using `.github/workflows/pages.yml`. This needs **Settings > Pages > Source** set to **GitHub Actions**.

It can also be hosted on Netlify or Vercel with the build command `npm run build` and output folder `dist`.

## Credits

Artwork and designs by Kyanh Khuong, except where a project notes otherwise. Third-party names, logos, characters and article text shown in the work belong to their owners. Please don't reuse the artwork without permission.

The site layout is inspired by [joiecao.com](https://www.joiecao.com).
