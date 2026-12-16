# For Vicky, with love

A personal, responsive love-letter website featuring Vicky's photos and videos. No installation or build required.

To preview locally, run `python3 -m http.server 4175 --directory dist` from this folder, then visit http://localhost:4175.

Edit `dist/index.html` to personalize the letter, captions, or notes; `dist/style.css` contains the design and `dist/script.js` handles the interactions. Photos and videos are served locally.

To deploy on Vercel, import this repository and use the repository root as the Root Directory. The included `vercel.json` serves `dist` without a build step.
