# Ameyam

Company website with a static HTML page for each service overview, project, article and enquiry flow. Fonts and artwork are served locally.

## Development

Use Node.js 20 or later. No installation step is required.

```sh
node build.mjs
node --test
python3 -m http.server 8080 --directory site
```

Open http://localhost:8080/. Edit the content and page templates in `build.mjs`, presentation in `site/style.css`, behaviour in `site/app.js` and artwork in `site/assets`. Regenerate and commit the HTML alongside any template changes.

## Publishing

Netlify publishes the prebuilt `site` directory. Run the build and tests before publishing. The form is named `project-enquiry`. Enable Netlify form detection before deployment and check the project’s Forms tab for submissions. Email notifications can be configured separately. The local server does not process POST requests.
