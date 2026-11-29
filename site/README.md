# drsutervision.com (standalone)

A plain static rebuild of Dr. Penelope S. Suter's site: one HTML page, one
stylesheet, a tiny script, and local images and fonts. No build step, no
outside requests (except the fvcoptometry.net link people click).

```
index.html        all the text: Home, Contacts, Service Referrals, Gallery
css/style.css     colors, fonts, layout
js/site.js        mobile menu + gallery arrows
images/           every picture on the site (see IMAGES.md)
fonts/            Marcellus + Libre Franklin, self-hosted
tools/list_images.py   writes IMAGES.md
```

## Preview it

Open `index.html` in a browser, or serve the folder:

    python3 -m http.server 8000     # then visit http://localhost:8000

## Change images

    python3 tools/list_images.py

writes `IMAGES.md`, which shows each image, its size, and the exact line in
`index.html` that uses it. Replace a file with one of the same name, or point
that line at a new file. Gallery: drop photos in `images/gallery/` and copy a
`<figure>` line in the Gallery part of `index.html`.

## Change text

Edit `index.html` directly. Each part is marked with a comment like
`<!-- ============ CONTACTS ============ -->`.

## Publish

Pushing to `main` on GitHub publishes this folder to www.drsutervision.com
(see `../CLAUDE.md`). `README.md`, `IMAGES.md`, and `tools/` are not published.

The untouched mirror of the old site is in `../orig_site/` for reference.
