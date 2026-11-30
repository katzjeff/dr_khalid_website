# Academic website

A responsive personal site with dark mode, built with plain HTML, CSS and JavaScript. No build step or install needed.

## Run it
Double-click `index.html`, or serve the folder locally:

    python3 -m http.server 8000

then open http://localhost:8000. An internet connection is needed to load the Google Fonts.

## Files
- `index.html`: all content (name, research, publications, grants, talks, news, team, contact)
- `styles.css`: colours and layout. Theme colours are the variables at the top (`--bg`, `--ink`, `--accent`)
- `script.js`: dark-mode toggle, the hexagon portrait effect, and the SDG filter
- `images/`: your portrait and team photos

## Common edits
- **Publications:** copy one `<li data-sdg="7">` block. Change `data-sdg`, the title, the citation number, and the badge (`--c` is the SDG colour, `<b>` is the SDG number). The filter chips update by themselves.
- **SDG colours:** 7 #FCC30B, 9 #FD6925, 11 #FD9D24, 12 #BF8B2D, 13 #3F7E44
- **Portrait:** follow the comment in `index.html` inside the hero `<svg>`.
- **Team photos:** follow the comment above the team section.
- **Colours:** change the variables in `styles.css`. The dark theme values are in the two dark blocks.

## Publish it
Upload the whole folder to GitHub Pages, Netlify, Cloudflare Pages or your university web space.
