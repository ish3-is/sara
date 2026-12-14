# Sara Abdullah

Bilingual portfolio for Sara Abdullah, an AI engineer and software developer. The production address is [ish3-is.github.io/sara/](https://ish3-is.github.io/sara/). Her personal [GitHub profile](https://github.com/soso24101425-oss) and [AgriStressAI repository](https://github.com/soso24101425-oss/AgriStressAI) are independent of this deployment repository.

## Local development

Use Node.js 22 or later. Build and test from the project root. No dependency installation, paid API, backend or environment secrets are needed.

```sh
node build.mjs
node test.mjs
node serve.mjs
```

Open [the local site](http://127.0.0.1:4196/sara/) to test the same path used in production. The preview server only binds to the loopback interface. Stop it with Ctrl+C. Rebuild after editing source or static assets and refresh the browser. Set the PORT environment variable to change the port.

## Project structure

- `src/content.mjs` holds the English and Arabic text, profile links and project details.
- `src/layout.mjs` holds the shared document head, navigation, page addresses, device mockups and footer. Update the site origin and base path here if hosting changes.
- `src/home.mjs` and `src/cases.mjs` render semantic HTML. Both language versions use the same components.
- `src/icons.mjs` contains the monogram and icon system. The local technology SVGs in `src/logos` are from [Simple Icons](https://simpleicons.org/), distributed under CC0. Brand marks belong to their respective owners.
- `public/style.css` defines the theme tokens, typography, logical spacing and responsive layouts.
- `public/app.js` handles language, settings, navigation, skills and project controls. Preferences stay on the visitor’s device.
- `public/sculpture.js` renders three parametric surfaces with WebGL. A still render appears immediately. Phones and visitors using reduced motion or data saving can start the renderer with the controls. Motion stops when the artwork is off screen or the page is hidden.
- `public/assets` holds the still renders, two localized social previews, apple touch icon, original project imagery and four real [Techraco](https://techraco.com/) screenshots. The legacy S illustration remains available as signal.webp.
- `public/fonts` includes local Newsreader, DM Sans, Noto Naskh Arabic and Readex Pro fonts with their OFL licenses.
- `public/Sara-Abdullah-CV.pdf` is the original CV. The site serves this file unchanged, including its contact information and embedded links.
- `dist/` is the generated site. The release ZIP includes a ready-to-serve copy. GitHub Actions generates a fresh copy on each build.

## Routes

| English | Arabic |
| --- | --- |
| `/sara/` or `index.html` | `ar.html` |
| `agristressai.html` | `agristressai-ar.html` |
| `techraco.html` | `techraco-ar.html` |
| `404.html` | `404-ar.html` |

English is the default. Returning visitors who selected Arabic are directed to the Arabic homepage at the site root. Language-specific URLs remain directly addressable. All regular assets use relative links. Error pages set an explicit base so nested missing URLs recover correctly. The sitemap lists only the six content pages.

## Deployment

The [GitHub Pages workflow](.github/workflows/pages.yml) publishes on pushes to main or via manual dispatch. In **Settings → Pages → Build and deployment**, the source must be **GitHub Actions**. The workflow checks out the source, sets up Node 24, configures Pages, builds, validates and uploads only `dist`, then deploys using the github-pages environment. Only the deploy job has Pages write and ID-token permissions. GitHub provides the deployment credentials. See [GitHub’s Pages workflow guide](https://docs.github.com/en/pages/getting-started-with-github-pages/using-custom-workflows-with-github-pages).

For manual publication, serve the contents of dist under the /sara/ path. Do not serve the project root. The build emits the sitemap, robots file, SVG favicon, structured data, canonical and alternate-language links, and Open Graph metadata. A project-specific robots.txt can be downloaded below /sara/. Crawlers consult the origin-level robots.txt, which is controlled separately by the domain owner.

## Verification

`node test.mjs` validates localized routes, anchors, linked files, metadata, structured data and the SHA-256 digest of the CV. Update the digest only if intentionally replacing the CV. After deployment, test both languages and themes, all three shapes, pause and play, both interactive demos, the PDF, external links, copy email, mobile navigation and an unknown URL.

The image-preparation example uses a generated leaf illustration. Its three stages run locally in the browser. The final step remaps normalized channel values for display. It never sends the image to a server or claims a model result. The Techraco demonstration compares English and Arabic screenshots of the real website. The NVIDIA certificate links to the issuer's verification page. Contact uses email and a copy control without a server-side form.
