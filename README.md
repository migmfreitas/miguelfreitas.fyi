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
CNAME                 ← custom domain for GitHub Pages
```

## Editing content

- **Home page copy** — edit `index.html` directly (bio, links).
- **Add a work item** — add an entry to `data/work.json`.
- **Add a post** — copy `writing/example-post.html` to
  `writing/<slug>.html`, write it, then add a matching entry to
  `data/writing.json` with the same `slug`.

Nothing here is auto-generated, so just edit and commit.

## Deploy (GitHub Pages)

1. Repo **Settings → Pages → Source: Deploy from a branch → `main` / `(root)`**
   → Save.
2. Under **Settings → Pages → Custom domain**, enter `miguelfreitas.fyi`
   (the `CNAME` file already carries this, but GitHub also stores it in
   repo settings).
3. Point your domain's DNS at GitHub Pages:
   - Apex domain (`miguelfreitas.fyi`) → four `A` records to:
     `185.199.108.153`, `185.199.109.153`, `185.199.110.153`, `185.199.111.153`
   - `www` subdomain (optional) → `CNAME` record to `migmfreitas.github.io`
4. Once DNS propagates, enable **Enforce HTTPS** in the Pages settings.
