# QUETAX AI services website

A responsive React and Vite landing page for QUETAX model development, AI agents, and engineering services.

```sh
npm install
npm run dev
npm run build
```

Service descriptions live in `src/data/services.js`, page sections in `src/components/` and the guide directory in `src/pages/Guides.jsx`. The project form opens a WhatsApp draft. Only the visitor can send it.

## Check the published build locally

Run `npm ci`, `npm run build`, `npm run test:search` and `npm run preview`. The development server previews the React landing page. Use the built preview for the static guides and to check navigation with JavaScript disabled.

The render step reads the same React catalogue as the homepage and emits directory indexes for GitHub Pages. It creates the final sitemap and guide links in dist. The Pages workflow publishes dist on main. Keep review branches separate.

For a standalone, non-indexable team review, run `node scripts/make-demo.mjs dist ../review <commit-sha>` with an empty output directory. Serve that directory separately from production. It has its own review index, blocks outbound enquiries, and omits the production domain configuration. Only use fictional briefs. Build checks establish page availability in the artifact. Search performance requires independent evidence.
