# Yousef Portfolio

A bilingual, interactive portfolio built with Next.js, React, TypeScript, and CSS.

## Requirements

- Node.js 22 or newer
- npm

## Local development

```bash
npm install
npm run dev
```

Open `http://localhost:3000`.

## Validation

```bash
npm test
```

The command creates the same optimized Next.js build used by Vercel and runs the architecture, localization, animation, and asset checks.

## Deploy to Vercel with GitHub

1. Create an empty GitHub repository.
2. Push this project to the repository.
3. In Vercel, choose **Add New → Project** and import the GitHub repository.
4. Keep **Next.js** as the framework preset and the project root as `./`.
5. Leave the output directory on its automatic setting and deploy.

The repository includes `vercel.json`, so Vercel uses `npm run build` automatically. Every later push to the production branch triggers a new production build.

## Deploy with the Vercel CLI

```bash
npx vercel
npx vercel --prod
```

The first command links the local folder and creates a preview deployment. The second publishes the production deployment.

## Localization

Language files live under `languages/<locale>/`. Each locale contains page-only JSON text files and a separate `formatting.json`. The server catalog bundles each locale through static JSON imports so it runs in both Next.js and Cloudflare Workers. Add a new locale bundle to the catalog when introducing another language.

## Architecture

- `app/`: Next.js routes and root composition
- `frontend/src/core/`: shared localization and UI infrastructure
- `frontend/src/features/`: isolated feature modules with data, domain, integration, and presentation layers
- `languages/`: text and typography settings separated by locale
- `public/`: the original logo and social preview assets
