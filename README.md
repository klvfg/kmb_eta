# 九巴到站預報 KMB ETA (PWA)

## Deploy
Upload everything in this folder, keeping the structure, to any HTTPS static host
(GitHub Pages, Netlify, Cloudflare Pages, your own server). A sub-folder is fine.
Opening index.html directly from disk will not enable PWA features.

Local test: `python3 -m http.server 8000`, then open http://localhost:8000

## Install on a phone
- iPhone (Safari): Share > Add to Home Screen
- Android (Chrome): menu > Install app / Add to Home screen

## Cannot install?
Open `check.html` on the phone (add it to the end of your app address).

## Release a new version
1. Edit your files.
2. Change the number in `version.js` (e.g. 1.0.0 -> 1.0.1).
3. Upload. Users see an update prompt; the label next to the status line shows the version in use.
   Tapping the label checks for updates.

If you add new files, list them in `SHELL` in `sw.js`.

`tailwind.css` is pre-built. If you use new Tailwind classes, rebuild it
(`tailwind.config.js` and `tailwind.input.css` are in `dev/`; run from this folder):

    npx tailwindcss@3 -c dev/tailwind.config.js -i dev/tailwind.input.css -o tailwind.css --minify

## Offline
The app opens offline and keeps saved routes. Live arrival times need a connection.
