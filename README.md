# hagalecrm.com

Bilingual commercial site (ES at `/`, EN at `/en`) and blog for HágaleCRM, the open-source CRM for agencies that sell leads. Astro, static, deployed on Vercel.

- Copy for both languages: `src/i18n/es.ts` and `src/i18n/en.ts`
- Links, analytics and company data: `src/data/site.ts`
- SEO landing pages: `src/data/seo.ts`; legal pages: `src/data/legal.ts`
- Blog posts: `src/content/blog/es` and `src/content/blog/en` (pair translations with `translationKey`, `pillar` links each post to an SEO page)

```sh
pnpm install
pnpm dev
pnpm build
```
