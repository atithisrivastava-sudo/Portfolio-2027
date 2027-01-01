# Portfolio

A static site with no build step. Serve the folder with any web server (for example `npx serve`) or host it on GitHub Pages.

- `content.js`: all text, links and image paths. Start here. Everything in it is a placeholder until you replace it.
- `parent-wallet.js`: the full Parent Wallet case study page (`#parent-wallet`), with its pictures in `images/parent-wallet/`. It uses the pictures exported from the original case study, with personal details covered. Each "What I did" and "Why" table is one `did(...)` call. Results still to be verified carry `check: true`, which shows a "To confirm" tag.
- `art.js`: stickers, icons, ribbons and the stand-in pictures, as inline SVG.
- `app.js`: pages, scroll motion and the page transition.
- `styles.css`: layout and colours.

Fonts (Inter, Inter Tight, Yesteryear) are bundled in `fonts/` and come from Fontsource. See `fonts/LICENSES.md`.
