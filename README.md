# Bittu Kumar — Personal Portfolio

[View the live portfolio](https://bittu-kumar-729.github.io/)

A responsive portfolio for a CSE (AI & ML) undergraduate, built with React, Vite and CSS. It highlights projects, technical skills, education and certification.

## Local development

Requires Node.js 22.12+ and npm.

```bash
npm install
npm run dev
```

Run `npm test` to check the project data and filters. Run `npm run build` to regenerate the static site in `docs/`, then `npm run preview` to preview the production build.

## Structure

- `src/App.jsx`: page sections, project filters, theme switch and mobile navigation.
- `src/data.js`: project links and technical skills.
- `src/styles.css`: layout, dark/light themes and responsive styles.
- `docs/`: production files for GitHub Pages (main branch, /docs).
- `test/`: tests for project data and filters.

To update the content, edit the source files, build again, and commit the updated `docs/` directory. Project graphics are illustrations, not live demonstrations. The profile image comes from the public GitHub avatar.

The portfolio links to GitHub; it does not collect personal information or send messages through a backend.
