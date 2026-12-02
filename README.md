# miguelfreitas.fyi

Personal website. Plain HTML/CSS — no framework, no build step, no Framer.
Deploys via GitHub Pages.

This is a hand-built copy of the original Framer site (same content, layout,
fonts and images), meant as the base for adding CV, portfolio and interests
pages later.

## Structure

```
index.html              ← home: hero, about, skills, experience, portfolio, learning, contacts
portfolio/index.html    ← portfolio page (embeds the password-protected Figma prototype)
css/style.css           ← all styles; colours and spacing are CSS variables at the top
assets/fonts/           ← Outfit (300 + 600), self-hosted, SIL Open Font License
assets/images/          ← portrait, career-break photos, favicon, social share image
```

## Editing content

Everything is in `index.html`, one `<section>` per block. To add an entry,
copy an existing `<div class="entry">` in the same section and change the text.

- Experience / Learning entries: `item-title` (link or heading),
  `item-subtitle`, optional `item-note`.
- Career-break photos: swap files in `assets/images/` and update the
  `<img class="photo">` tags (four photos, positioned by CSS).
- New page: copy `portfolio/index.html` as a starting point, or make a new
  folder with an `index.html` that links `../css/style.css`.

Preview locally with `python3 -m http.server` from the repo root, then open
http://localhost:8000.

## Deploy (GitHub Pages)

Currently deployed at the default Pages URL, no custom domain attached yet:

1. Repo **Settings → Pages → Source: Deploy from a branch → `main` / `(root)`**
   → Save.
2. Site is live at `https://migmfreitas.github.io/miguelfreitas.fyi/`.

Links throughout the site use relative paths (`work.html`, not `/work.html`)
so it works correctly at that subpath. **If a custom domain is attached
later, that's no longer required but stays harmless.**

### Switching to the custom domain later

1. Add a `CNAME` file at the repo root containing `miguelfreitas.fyi`.
2. Repo **Settings → Pages → Custom domain** → enter `miguelfreitas.fyi` → Save.
3. Point DNS at GitHub Pages:
   - Apex domain (`miguelfreitas.fyi`) → four `A` records to:
     `185.199.108.153`, `185.199.109.153`, `185.199.110.153`, `185.199.111.153`
   - `www` subdomain (optional) → `CNAME` record to `migmfreitas.github.io`
4. Once DNS propagates, enable **Enforce HTTPS** in the Pages settings.
