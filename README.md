# Ameyam

Ameyam’s website and its flagship project Aditya. The site uses static HTML, locally hosted fonts and artwork, and small browser scripts without runtime dependencies.

## Development

Use Node.js 20 or later.

```sh
node build.mjs
node --test
python3 -m http.server 8080 --directory site
```

Open http://localhost:8080/. Edit text and templates in `build.mjs`, styling in `site/style.css`, form and language interactions in `site/app.js`, and animation in `site/motion.js`. Commit the generated HTML alongside template changes. The example answers are editorial samples. The chat link opens the live model.

## Deployment

Netlify builds and tests the main branch and publishes `site`. The legacy routes are mapped in `site/_redirects`. Maintain form detection for `project-enquiry`. The local server does not process POST requests or Netlify redirects.

## Release checks

Verify scrolling from the hero to the footer, keyboard access, motion controls, reduced motion, the language examples and the enquiry form. Check the mobile menu and that the model illustration changes as each chapter comes into view. Confirm the deployed commit and Netlify form schema in the project dashboard.
