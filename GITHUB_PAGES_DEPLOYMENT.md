# GitHub Pages Deployment Checklist

This project is ready for GitHub Pages as a Vite React static site.

## What To Push

Push these important project files and folders:

- `.github/workflows/static.yml`
- `src/`
- `public/`
- `tools/`
- `server/`
- `images/`
- `legacy/`
- `index.html`
- `package.json`
- `package-lock.json`
- `vite.config.js`
- `README.md`
- `.gitignore`
- `GITHUB_PAGES_DEPLOYMENT.md`
- `multi-campus-national-private-network-master-report.pdf`
- `multi-campus-national-private-network-master-report.html`

## What Not To Push Manually

Do not manually upload these if using GitHub web drag-and-drop:

- `node_modules/`
- `dist/`
- `.DS_Store`
- `server/data/`
- `.env` files

If you use normal `git add .`, `.gitignore` already excludes those.

## Recommended Git Commands

```bash
git init
git add .
git commit -m "Add Summit Care multi-campus private network project"
git branch -M main
git remote add origin https://github.com/YOUR-USERNAME/YOUR-REPO.git
git push -u origin main
```

## GitHub Pages Settings

After pushing:

1. Open the GitHub repository.
2. Go to **Settings**.
3. Go to **Pages**.
4. Set **Source** to **GitHub Actions**.
5. Go to the **Actions** tab and confirm the Pages workflow completes successfully.

The workflow installs dependencies, runs `npm run build`, and publishes the `dist/` folder.

## Blank Page Prevention

This project is configured to avoid the common GitHub Pages blank-page problem:

- React uses `HashRouter`, so routes work under a GitHub Pages repository URL.
- Vite uses `base: './'`, so built assets load with relative paths.
- The GitHub Pages workflow publishes `dist/`, not the raw source folder.
- Static report files are copied into `public/docs/`, so they are included in the built site.

## Local Verification

Before pushing, you can verify locally:

```bash
npm install
npm run build
npm run dev
```

Then open:

```text
http://127.0.0.1:3000/
```

You should see the Summit Care Multi-Campus Private Network Infrastructure web page.
