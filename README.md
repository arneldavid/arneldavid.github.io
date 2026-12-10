# Arnel David — Portfolio

A static, responsive portfolio built with HTML, CSS, and vanilla JavaScript. It has no build step, package dependencies, or server-side form handling, and is ready to host with GitHub Pages.

## Update the portfolio

Edit [`assets/js/site-config.js`](assets/js/site-config.js) to change profile details, contact links, pages, projects, experience, credentials, and featured project IDs. Keep public contact information and case-study media free of credentials and confidential client data.

Project thumbnails use `thumbnail` at 800 × 520 pixels and optional `thumbnailCompact` at 320 × 520 pixels. Project case studies and card content are configured in the same file. Homepage project lists are capped at four real projects; a theme with fewer than four configured projects shows only those projects. Projects-page lists are independent and have no four-card limit.

Project modals include a **Copy Link** action. It copies a shareable page URL such as `https://arneldavid.github.io/projects/<slug>/`. Each of those pages (in [`projects/`](projects)) has its own title, description, and preview image for link previews, then opens the matching case study on the main site.

These pages are generated. After adding, renaming, or retitling a project in `site-config.js`, regenerate them and commit the result:

```powershell
powershell -ExecutionPolicy Bypass -File tools/generate-project-pages.ps1
```

The contact form validates its fields and opens the visitor's default email app with a prepared message. It does not send or store submissions.

## Preview locally

Serve this folder with a local HTTP server or a static-site preview extension such as VS Code Live Server. This allows YouTube embeds and browser routing to work as they do on the hosted site.

## Publish with GitHub Pages

1. Create a GitHub repository. A repository named `your-username.github.io` publishes at `https://your-username.github.io/`; other repository names publish under `https://your-username.github.io/repository-name/`.
2. Upload the contents of this folder to the repository root, keeping `index.html`, `.nojekyll`, and the `assets` folder together.
3. In the repository, open **Settings → Pages**, choose **Deploy from a branch**, and select the `main` branch and `/ (root)` folder.
4. Open the Pages URL shown in repository settings and check the homepage, project filters and modals, navigation, contact links, and mobile layout.

All local asset references are relative, so they work both at a domain root and under a GitHub project path. No custom domain, build workflow, or dependency installation is required.
