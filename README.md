# Ameyam Infotech Private Limited

Company site and the flagship Aditya AI project.

## Stack

- React and TypeScript for reusable page sections, navigation, language examples and forms
- Vite for fast development and production bundling
- Tailwind CSS utilities with the original visual system in `src/styles.css`
- TypeScript Canvas and browser animation APIs for the solar scene and scroll motion
- Static prerendering of all routes for search engines, initial load and Netlify form detection

## Development

Use Node.js 24.

```sh
npm ci
npm run dev
npm run build
npm test
npm run preview
```

Page components live under `src/pages`, shared components under `src/components`, and routes in `src/routes.tsx`. Company identity and links are in `src/config.ts`. Motion is handled in `src/motion.ts` with reduced-motion support and animation cleanup. The production build generates all 11 HTML pages in `dist/` from React components and hydrates them in the browser.

## Deployment

Netlify builds the main branch with `npm run build && npm test`, then publishes `dist`. Public assets, security headers and legacy redirects are in `public/`. Maintain form detection for `project-enquiry`. No runtime backend is needed for the website. The example answers are illustrative.

Verify navigation, keyboard support, language selection, contact links, the Netlify form, reduced motion and the solar pause control on desktop and mobile after releases.
