# Dork Meas — React Developer Portfolio

A responsive personal developer portfolio built with React and Vite. Designed for static hosting on GitHub Pages with automated deployment through GitHub Actions.

## Stack

- React 18
- Vite 6
- JavaScript (ES Modules)
- Custom responsive CSS
- GitHub REST API (public profile and repositories)
- GitHub Actions + GitHub Pages

## Local development

Requirements: Node.js 20.19+ or 22.12+.

```bash
npm install
npm run dev
```

Create a production build:

```bash
npm run build
npm run preview
```

## Deploy to `dorkmeas.github.io`

This repository is intended to be the user-site repository `dorkmeas.github.io`, so `vite.config.js` uses `base: "/"`.

1. Push the project to the `main` branch of `DorkMeas/dorkmeas.github.io`.
2. Open **Settings → Pages** in the repository.
3. Set **Build and deployment → Source** to **GitHub Actions**.
4. Push a commit. The workflow in `.github/workflows/deploy.yml` builds and deploys the `dist` directory.
5. Open `https://dorkmeas.github.io/`.

For a project site such as `https://dorkmeas.github.io/repository-name/`, change `base` in `vite.config.js` to `"/repository-name/"`.

## Personalize content

Edit `src/data/profile.js`:

- Update the biography and education details.
- Add your contact email to `profile.email` to enable the email action.
- Add or remove projects and repository links.
- Adjust skill groups to reflect your current experience.

The GitHub panel reads public information from `https://api.github.com/users/DorkMeas`. GitHub's unauthenticated API has rate limits; the portfolio gracefully displays an error message if the API is temporarily unavailable.

## Notes

- No backend or secret API keys are required.
- Contact currently links to the GitHub profile until a public email is configured.
- Skill labels represent technologies studied and explored; update them as your experience changes.
- `public/404.html` provides a custom not-found page for GitHub Pages.
