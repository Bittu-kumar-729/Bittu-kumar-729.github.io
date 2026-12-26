# Bittu Kumar — Personal Portfolio

[View the live portfolio](https://bittu-kumar-729.github.io/)

A responsive React portfolio covering software development and AI/ML, with project showcases, education, Oracle certifications, an accessible theme switch, and a viewable résumé PDF.

## Local development

Requires Node.js 22.12+ and npm.

```bash
npm install
npm run dev
npm test
npm run build
npm run preview
```

## Structure

- `src/App.jsx`: page sections, filters, mobile navigation, theme switch and contact actions.
- `src/data.js`: project links, skills, education, certifications and publicly approved contact information.
- `src/styles.css`: responsive layout, dark/light themes and motion preferences.
- `public/resume.pdf`: public-facing résumé.
- `public/certificates/`: original Oracle certificate pages and rendered previews for the certificate viewer.
- `public/demos/`: static production snapshots of Daylist and Skylens from [React-Projects](https://github.com/Bittu-kumar-729/React-Projects). Refresh snapshots from their production builds when updating the apps.
- `docs/`: deployable production build (GitHub Pages: main branch, /docs).
- `test/`: project data, filter, asset and contact checks.

After editing source or public assets, run the tests and regenerate `docs/` before committing. Project preview graphics are illustrative; the live demos link to the working applications.

The website is static, with no backend, contact form or tracking. Weather data is retrieved from Open-Meteo only when using the Skylens demo.

Source files in `src/` and tests are formatted for readability. The compiled assets in `docs/assets/` and bundled demo assets are intentionally minified for production.
