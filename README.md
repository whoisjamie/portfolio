# Jamshidbek Boynazarov | Portfolio

Personal site for an Android and Kotlin Multiplatform developer. It presents selected projects, career history, and downloadable resumes in English, Uzbek, and Russian.

[Live portfolio](https://jamshiddev.uz) · [GitHub profile](https://github.com/whoisjamie)

## Local development

Use Node.js 22 and npm.

```sh
npm ci
npm run dev
```

## Build and verify

```sh
npm run lint
npm run build
npm test
```

Vite builds the React and TypeScript app, and the prerender script generates localized HTML in `dist/`. Serve that directory on a static host. Set `VITE_SITE_URL` at build time to generate canonical URLs and a sitemap for your deployment.

## Update content

Project entries, career history, and translations are maintained in `src/constants/`. Static assets and resume PDFs live in `public/`. This repository contains the public site source. Production deployment configuration is managed separately.
