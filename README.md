# The Rememberer

A small, installable web app with fixed lists for Artificial Tears and F.M.L. Tap each product image to record the current time; each list shows its total for today. Lists reset on the next local calendar day. A reset control at the bottom clears today's lists after a randomized four-digit confirmation. Logs stay in the current browser on the current device; they do not sync or upload health information.

## Run locally

From this folder, run `python -m http.server 8000` and open `http://localhost:8000`.

## Publish with GitHub Pages

1. Create a GitHub repository and upload or push these project files to its `main` branch.
2. In the repository, open **Settings → Pages** and set the build and deployment source to **GitHub Actions**.
3. The workflow in `.github/workflows/deploy.yml` publishes the site after each push to `main`. The first deployment appears in the repository's **Actions** tab.
4. Open the published HTTPS address on your iPhone. In Safari, use **Share → Add to Home Screen** to install it.

## Privacy

This app records times only; it does not provide dosing instructions or reminders. Logs are stored in browser storage, may be lost if browser data is cleared, and are not shared across devices.
