# Taste Atlas

Taste Atlas V2 is an independent, beginner-friendly DIY design builder created by Sagar Paperwala. It helps people turn visual instincts into a readable product brief through a five-step guided journey, a live interface preview, 170 optional design choices, Quick starts, and 10 unofficial Company DNA studies.

V1 remains available at [taste-atlas-seven.vercel.app](https://taste-atlas-seven.vercel.app). V2 is developed separately on the `codex/v2` branch and is intended for the independent `taste-atlas-v2` Vercel project.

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
- Group-aware selection rules live in `lib/selection.ts`.
- Brief and advanced-prompt behavior lives in `lib/prompt.ts`.
- The V2 browser state uses the isolated `taste-atlas:v2:state` storage key, so V1 state is untouched.

Company names are used only as referential labels for independent educational studies. The project is not affiliated with or endorsed by those companies and includes no copied company logos or proprietary interface screenshots.

## Images

The source photographic collages under `public/images` were generated specifically for Taste Atlas. V2 adds 17 differentiated, purposefully cropped imagery studies under `public/images/imagery`. Next.js Image serves responsive AVIF/WebP variants where the browser supports them. Meaningful editorial images include descriptive alternative text; decorative option thumbnails use empty alt text.

## Publishing V2

1. Keep V1 on `main`; do not merge V2 unless that is an intentional later decision.
2. Push `codex/v2` to the existing public GitHub repository.
3. Create a separate Vercel project named `taste-atlas-v2` from this branch or deploy it directly with the Vercel CLI.
4. Keep the detected Next.js build settings. No environment variables or backend services are required.
5. Verify the production URL, metadata, guided flow, live preview, persistence, and 390×844 layout.

## Credit

Created by Sagar Paperwala. Company names are referential labels for independent educational studies and do not imply affiliation or endorsement.
