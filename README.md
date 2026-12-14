# Pushkar Kolhe

Astro builds this personal site as static HTML. The original Minimal Mistakes theme by Michael Rose is preserved in `public/assets/css/main.css`.

## Local development

Use Node.js 24 with npm. Run these commands from the repository root.

```sh
npm ci
npm run dev
```

Open http://localhost:4000/. Run `npm run build` to generate `dist/` and `npm run preview` to serve that build locally.

## Editing

- Edit the Markdown pages in `src/pages/`. Research and comedy generate their overview links from headings.
- Edit the photo list in `src/pages/index.astro`. Place original JPEGs in `public/images/`. They are served as-is.
- Edit navigation in `src/layouts/Site.astro` and the author sidebar in `src/layouts/Page.astro`.
- Add new pages to `src/pages/sitemap.xml.ts`. The blog and its Atom feed currently have no entries.

## GitHub Pages

Before pushing the migration, select **Settings → Pages → Build and deployment → Source → GitHub Actions** in the repository. Keep the custom domain set to `www.pushkar.name`. GitHub Pages uses the domain in repository settings for Actions deployments.

The workflow builds pull requests targeting `master`. Pushes to `master` build and publish the site. You can also run the workflow manually on `master`.
