# Taste Atlas

Taste Atlas is an independent editorial design-vocabulary builder. It helps people turn visual instincts into a structured, editable AI design prompt through 170 selectable ingredients, recipes, and 10 unofficial Company DNA studies.

## Local development

```bash
npm install
npm run dev
```

Open `http://localhost:3000`. Production checks:

```bash
npm run lint
npm test
npm run build
npm run test:e2e
```

## Content model

- Base design ingredients live in `data/catalog.ts`.
- Company studies live in `data/company-themes.ts` and must reference valid catalog option IDs.
- Complete starting recipes live in `data/recipes.ts`.
- Product metadata and the optional creator credit live in `config/site.ts`.
- Prompt behavior is implemented as pure utilities in `lib/prompt.ts`.

Company names are used only as referential labels for independent educational studies. The project is not affiliated with or endorsed by those companies and includes no copied company logos or proprietary interface screenshots.

## Images

The photographic collages under `public/images` were generated specifically for Taste Atlas. Next.js Image serves responsive AVIF/WebP variants where the browser supports them. Every meaningful image has descriptive alternative text.

## Publishing later

GitHub and Vercel publishing are intentionally deferred. When ready:

1. Create an empty GitHub repository.
2. Add it as `origin`, commit this project, and push `main`.
3. Import that repository in Vercel.
4. Keep the detected Next.js build settings; no environment variables are required.
5. Replace `siteConfig.url` with the production domain before the final deployment.

## Credits

Personal attribution is intentionally unset. Add `creator: { name, url? }` in `config/site.ts` when a public credit is wanted.
