# IT Department Website

This static website is deployed to GitHub Pages with the workflow in `.github/workflows/pages.yml`.

## Deployment

1. In the repository, open **Settings → Pages** and set **Build and deployment → Source** to **GitHub Actions**.
2. Push changes to `main` (or `master`) to deploy automatically. You can also start the workflow from the **Actions** tab.
3. After the workflow succeeds, open the Pages URL shown in the workflow run or under **Settings → Pages**.

The workflow publishes the HTML files and the `assets/`, `css/`, and `js/` folders.
