# Shivam Shinde — Portfolio

A responsive, static portfolio site built with HTML, CSS, and vanilla JavaScript. It has no package installation or build step.

## Run locally

Open `index.html` in a browser, or start a local server from the project folder:

```powershell
python -m http.server 8000
```

Then visit <http://localhost:8000>.

## Project files

- `index.html` — page content and metadata
- `css/1-base.css` — layout and utility styles
- `css/2-theme.css` — colors and visual theme
- `css/3-interactions.css` — interaction and animation styles
- `js/script.js` — menus, photo viewer, and scroll effects
- `assets/shivam.jpg` — profile photo
- `assets/Shivam_Shinde_Resume.pdf` — linked resume
- `assets/favicon.svg` — browser icon
- `assets/preview.jpg` — social sharing preview image

Keep these paths and filenames when replacing the photo or resume, or update their references in `index.html` and `js/script.js`.

## Publish with GitHub Pages

This site is static, so GitHub Pages can serve it directly from the repository root. The metadata in `index.html` currently points to `shivam-shinde-31.github.io`; for that address, the GitHub repository should be named `shivam-shinde-31.github.io`.

1. On GitHub, create a repository named `shivam-shinde-31.github.io`. If that repository already exists, use it instead of creating another one.
2. Open PowerShell in this project folder and run the following commands. This folder currently sits inside another Git working tree, so `git init` here creates a separate repository for the portfolio. Confirm `git rev-parse --show-toplevel` points to this project folder before staging files. Replace the remote URL if your GitHub username or repository name is different.

```powershell
git init
git add index.html README.md assets css js
git commit -m "Publish portfolio site"
git branch -M main
git remote add origin https://github.com/shivam-shinde-31/shivam-shinde-31.github.io.git
git push -u origin main
```

3. On GitHub, open the repository's **Settings → Pages**. Set the build and deployment source to **Deploy from a branch**, choose **main** and **/(root)**, then save.
4. Wait for the Pages deployment to finish. The site will be available at <https://shivam-shinde-31.github.io/>.

For later updates, save your changes and run:

```powershell
git add .
git commit -m "Update portfolio"
git push
```

If Git says `remote origin already exists`, update it with `git remote set-url origin https://github.com/shivam-shinde-31/shivam-shinde-31.github.io.git` instead of adding it again. GitHub may prompt you to authenticate when pushing.
