# drsutervision.com

The practice website at **drsutervision.com**. It's a single page of plain
HTML, CSS, and a little JavaScript. There's nothing to install and no build
step. The `site/` folder *is* the website.

- **Live site:** https://www.drsutervision.com

> **If the technology or the maintainer changes, read
> [MAINTAINERS.md](MAINTAINERS.md) first.** It lists who runs the site, which
> accounts it depends on, and how to hand it over.

---

## How it's hosted

| Piece | Where | Notes |
|---|---|---|
| Domain registration and DNS | **Hover** (`ns1.hover.com`, `ns2.hover.com`) | Whoever has the Hover login controls where the domain points. |
| Website | **GitHub Pages** | GitHub publishes `site/` automatically on every push to `main`. |
| Code | **GitHub** repo `drsutervision` | Public to read. Only the people in [MAINTAINERS.md](MAINTAINERS.md) can change it. |
| Email | **Google Workspace** | Uses the MX and TXT records at Hover. **Never change those**, or email stops working. |
| Cost | $0 | Plus the yearly domain renewal at Hover. |

DNS records at Hover for the website:

| Type | Host | Value |
|---|---|---|
| A | `@` | `185.199.108.153`, `185.199.109.153`, `185.199.110.153`, `185.199.111.153` |
| CNAME | `www` | `<github-account>.github.io` (the account that owns the repo; see [MAINTAINERS.md](MAINTAINERS.md)) |

The main address is `www.drsutervision.com`. GitHub redirects the bare
`drsutervision.com` to it, and HTTPS covers both names.

> **Status (Nov 29, 2026):** The move from Soloist.ai isn't finished. Until the
> DNS cutover, the domain still points at Soloist. The steps are in
> [to-github.md](to-github.md).

---

## Where things are

```
drsutervision/
├── README.md                    this file
├── MAINTAINERS.md               who runs the site, its accounts, and the handover plan
├── CLAUDE.md                    detailed notes for Claude Code and the maintainer
├── to-github.md                 checklist for moving off Soloist, plus the handover steps
├── .github/workflows/pages.yml  the script GitHub runs to publish the site
└── site/                        THE WEBSITE (only this folder is published)
    ├── index.html               all the text: Home, Contacts, Referrals, Gallery
    ├── css/style.css            colors, fonts, layout
    ├── js/site.js               phone menu, gallery arrows, footer year
    ├── images/                  every picture on the site (see below)
    ├── fonts/                   the site's fonts, stored locally
    ├── favicon.ico              the little icon in the browser tab
    ├── IMAGES.md                a generated list of every image and where it's used
    └── tools/list_images.py     the script that writes IMAGES.md
```

`site/README.md`, `site/IMAGES.md`, and `site/tools/` are helper files and
aren't published.

### Images

All pictures are under `site/images/`:

| Folder | What's in it | Max width |
|---|---|---|
| `site/images/` | `hero-leaves.jpg` (top of the page), `banner-poppies.jpg` (the wide banner) | 2000 px |
| `site/images/referrals/` | `eyewear.jpg`, `vision-therapy.jpg`, `general-optometry.jpg` (the referral cards) | 800 px |
| `site/images/gallery/` | `01.webp` … `05.webp` (the gallery slideshow) | 1600 px |

To see every image, its size, and the exact line in `index.html` that uses it,
open [site/IMAGES.md](site/IMAGES.md).

---

## Editing the website

1. **Get the latest first.** Run `git pull`, or in GitHub Desktop click
   **Fetch origin** and then **Pull origin**.
2. **Edit `site/index.html`** in a plain-text editor such as VS Code. Don't use
   Word or TextEdit. Each section starts with a comment like
   `<!-- ============ CONTACTS ============ -->`, so search for the section name.
3. **Preview it.** Double-click `site/index.html` to open it in a browser, or run:
   ```bash
   cd site
   python3 -m http.server 8000      # then open http://localhost:8000
   ```
   Make the window narrow to check the phone layout. Press Ctrl+C to stop the server.

Tips:
- Phone numbers are links like `tel:+16618692010`. Email is a `mailto:` link.
- Colors are set at the top of `site/css/style.css`.
- If you add, rename, or remove a section, update the menu at the top **and**
  the links in the footer.

---

## Adding or replacing images

1. **Shrink the photo first.** Aim for under about 400 KB, as JPG or WebP. On a
   Mac, this sets the longest side to 1600 pixels:
   ```bash
   sips -Z 1600 ~/Downloads/photo.jpg --out site/images/gallery/06.jpg
   ```
   Use the max widths in the table above.

2. **Put it in place.** Pick one:
   - **Replace a photo:** save the new file over the old one with the **exact
     same name and extension**. Nothing else to change.
   - **Add a gallery photo:** save it as the next number in
     `site/images/gallery/` (for example `06.jpg`). Then, in the Gallery section
     of `index.html`, copy a line and change it:
     ```html
     <figure class="slide"><img src="images/gallery/06.jpg" alt="Describe the photo"><figcaption>Optional caption</figcaption></figure>
     ```
   - **Use a new file name in an existing spot:** add the file, then change the
     `src="..."` on the line that `site/IMAGES.md` points to.

   Every image needs a real `alt="..."` description of what's in it. Screen
   readers use it.

3. **Check for broken images:**
   ```bash
   python3 site/tools/list_images.py
   ```
   The last line must say **`0 broken references`**.

4. **Preview** on a wide window and a narrow one, then deploy.

---

## Deploying

**Pushing to `main` publishes the site.** There's nothing else to run.

From the terminal:
```bash
git pull
git add -A
git commit -m "Describe the change"
git push
```

Or in GitHub Desktop: type a summary at the bottom left, click **Commit to
main**, then click **Push origin**.

The change goes live in about 1 to 2 minutes. To watch it, open the repo's
**Actions** tab on GitHub and wait for the green check. GitHub caches pages for
about 10 minutes, so if you still see the old version, hard-refresh with
Cmd+Shift+R.

**If something goes wrong:**
- A red X in the **Actions** tab means the publish failed. Click it to see why.
  The old site stays up until a publish succeeds.
- To undo a change, run `git revert <commit>` and then `git push`. Or in
  GitHub Desktop, open **History**, right-click the commit, and choose
  **Revert changes in commit**. Then push.

---

## More detail

- [CLAUDE.md](CLAUDE.md): full notes on the layout, hosting, and rules for editing.
- [MAINTAINERS.md](MAINTAINERS.md): who runs the site, which accounts it
  uses, and what to do if that changes.
- [to-github.md](to-github.md): the migration checklist, the site owner's
  setup, and the detailed handover steps.
- [site/README.md](site/README.md): a short guide to the `site/` folder.
