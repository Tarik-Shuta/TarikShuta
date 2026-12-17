# Tarik Šuta, portfolio

A one-page portfolio. Each project has its own colours, and the page shifts into them as you scroll.

Live: https://tarik-shuta.github.io/TarikShuta/

## Run

```sh
npm install
npm run dev      # local server
npm run build    # type-check and build to dist/
npm run deploy   # publish dist/ to GitHub Pages (build first)
```

## Change the content

- Projects, email, LinkedIn and CV links: `src/content.ts`. The CV itself is the PDF in `public/`.
- A project's colours: the `[data-world='…']` blocks in `src/App.css`. The name must match the project's `id`.

Font: [Mona Sans](https://github.com/github/mona-sans), SIL Open Font License (`src/assets/fonts/OFL.txt`).
