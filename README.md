# Jerry O. Rowlins — Portfolio

A single-page static portfolio site (HTML/CSS/vanilla JS) hosted on GitHub Pages at
[https://row-lins24.github.io/](https://row-lins24.github.io/).

## Repository layout

| Path | Purpose |
| --- | --- |
| `index.html` | All page content and structure |
| `index.css` | All styles, including the responsive/mobile-nav rules |
| `index.js` | Tab switching and mobile menu behavior |
| `images/` | Photos and project screenshots |
| `files/` | Downloadable documents (CV) |
| `vendor/fontawesome/` | Self-hosted Font Awesome 6 (no external kit/token) |
| `scripts/check-assets.mjs` | Verifies every local asset reference resolves |
| `.github/workflows/validate.yml` | CI: HTML validation, JS syntax check, asset check |

## Preview locally

Any static file server works:

```bash
npx serve .
# or
python3 -m http.server 8000
```

Then open the printed URL. (Opening `index.html` directly with `file://` also works,
but a server is closer to how GitHub Pages serves it.)

## Deploying

GitHub Pages serves this repository straight from the branch root
(**Settings → Pages → Source: Deploy from a branch**). Push to `master` and the
site updates; every push also runs the validation workflow.

## Editing content

- **Text, sections, projects:** edit `index.html`.
- **Colors/spacing:** `index.css` (accent color is `#F5B683` on the dark `#080808` background).
- **Contact form:** posts to [FormSubmit](https://formsubmit.co) → `jerryrowlins24@gmail.com`.
  The **first** submission triggers a one-time confirmation email you must click
  before messages start arriving. Swap the `<form action>` for another provider
  (Formspree, Netlify Forms) if preferred.
- **Icons:** Font Awesome 6 is vendored in `vendor/fontawesome/`. To upgrade:
  `npm pack @fortawesome/fontawesome-free@<version>`, then copy `css/all.min.css`
  and `webfonts/*.woff2` into `vendor/fontawesome/`.

## Validation / CI

Every push and pull request runs `.github/workflows/validate.yml`:

1. `html-validate` against `index.html` (config in `.htmlvalidate.json`)
2. `node --check index.js`
3. `node scripts/check-assets.mjs` — catches broken/missing local assets and
   `../` paths that only work at the domain root

Run the same checks locally with the commands above.

## Open TODOs

- Add real social-profile URLs (placeholder `#` links were removed rather than shipped broken).
- Replace the Education tab entries with real credentials.
- Consider adding real project details for "See More" or removing that section entry point.

## License

All content © 2026 Jerry O. Rowlins. All rights reserved.
