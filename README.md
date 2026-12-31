# edukorno-site

The public page at https://edukorno.top. Plain HTML, CSS and JS in `site/`; GitHub Actions publishes that folder to GitHub Pages on every push to `main`.

## Edit

- Text: `site/index.html` holds the Bangla; `site/app.js` (`EN`) holds the English for every `data-i18n` key.
- WhatsApp number and web app links: the settings at the top of `site/app.js`. WhatsApp buttons stay hidden while the number is empty.
- Launch: `LAUNCH_OPEN` at the top of `site/app.js` is `false` for now. The page shows "coming 10 January 2027" and no download. On launch day set it to `true`: elements marked `js-launch-only` (download buttons, QR, mobile bar) appear, `js-prelaunch` ones (date block, "when is it coming" FAQ) hide, and the release manifest loads.
- Book list (`books.html`): `python3 tools/make_books.py <folder with catalog.json>` writes `site/books-data.js` from the book catalog. Run it again for every new set of books; its words are in `site/books.js`.
- Download button: reads the signed envelope at `https://dl.edukorno.top/channels/stable.json` (written by the app repo's release workflow). Before the first release it shows "coming soon".

## Preview

```
cd site && python3 -m http.server 8731
```

On localhost, `?channel=<url>` loads another envelope and `?lang=en` opens English.

## One-time setup

1. Cloudflare DNS for `edukorno.top`: remove the old parking records, then add `A` records for `@` to 185.199.108.153, 185.199.109.153, 185.199.110.153, 185.199.111.153 (and `AAAA` 2606:50c0:8000::153 … 8003::153), and `CNAME www` to `msrsiddik.github.io`, all DNS only (grey cloud).
2. Repo Settings › Pages: Source "GitHub Actions"; custom domain `edukorno.top`; Enforce HTTPS once the certificate is issued.
3. R2 bucket `edukorno-dl` › Settings › CORS: allow `GET`, `HEAD` from `https://edukorno.top` and `https://www.edukorno.top`.

Fonts: Hind Siliguri (OFL, `site/fonts/OFL.txt`), subset to Bangla and Latin.
