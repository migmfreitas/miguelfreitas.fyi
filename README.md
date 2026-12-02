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

## Deploy (GitHub Pages + custom domain)

The site is served by GitHub Pages from `main` / `(root)` on the custom domain
`miguelfreitas.fyi` (set by the `CNAME` file at the repo root).

DNS for `miguelfreitas.fyi` points at GitHub Pages:

| Type    | Host  | Value                                                                 |
|---------|-------|-----------------------------------------------------------------------|
| `A`     | `@`   | `185.199.108.153`, `185.199.109.153`, `185.199.110.153`, `185.199.111.153` |
| `AAAA`  | `@`   | `2606:50c0:8000::153`, `2606:50c0:8001::153`, `2606:50c0:8002::153`, `2606:50c0:8003::153` |
| `CNAME` | `www` | `migmfreitas.github.io`                                               |

**Enforce HTTPS** is turned on in **Settings → Pages** once GitHub has issued
the certificate.

Links use relative paths (`portfolio/`, not `/portfolio/`), so the site also
works at `https://migmfreitas.github.io/miguelfreitas.fyi/` (which redirects
to the custom domain once it is set).
