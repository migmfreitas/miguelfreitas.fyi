# miguelfreitas.fyi

Personal website. Plain HTML/CSS/JS — no framework, no build step, no Framer.
Deploys via GitHub Pages.

## Structure

```
index.html          ← home / about
work.html            ← work listing, reads data/work.json
writing.html          ← writing listing, reads data/writing.json
writing/
  example-post.html  ← template for a post — copy it, don't edit in place
data/
  work.json          ← array of { title, year, description, url }
  writing.json        ← array of { title, date, description, slug }
css/style.css        ← shared styles
js/render-list.js     ← renders the work/writing lists from their JSON files
```

## Editing content

- **Home page copy** — edit `index.html` directly (bio, links).
- **Add a work item** — add an entry to `data/work.json`.
- **Add a post** — copy `writing/example-post.html` to
  `writing/<slug>.html`, write it, then add a matching entry to
  `data/writing.json` with the same `slug`.

Nothing here is auto-generated, so just edit and commit.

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
