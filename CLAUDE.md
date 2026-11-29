# CLAUDE.md: drsutervision.com

Claude Code loads this file at the start of every session in this folder.
Keep it current when hosting, layout, or process changes.

---

## 1. What this is

A one-page static website for **Dr. Penelope S. Suter, OD**, a Bakersfield, CA
optometrist (vision therapy, brain-injury vision rehab). She **retired June 30,
2025** and still does **expert witness** work until those cases close.

- **Maintainer:** Tony. He edits in VS Code with Claude Code. Penelope sends
  content changes, or edits and pushes them herself.
- **Visitors:** (1) attorney offices looking for her for expert witness work;
  (2) former patients who need records or a new provider.
- **The page must:** announce the retirement warmly, show contact info
  (phone 661-869-2010, email drsuter@drsutervision.com, street address and
  P.O. box), explain how to request records, list referral providers, and
  keep a small Gallery.
- **Priorities:** free or nearly free, almost no maintenance, never breaks.

**History:** The original site was built on the Soloist.ai site builder. It was
mirrored with `wget` into `orig_site/` (Nov 27, 2026) and rebuilt by hand in
`site/` as plain HTML/CSS/JS. The design (colors, Marcellus + Libre Franklin
fonts, section order, wording) intentionally matches the original. **Don't
redesign it unless asked.**

---

## 2. Folder layout

```
penelope/                        git repo root
├── CLAUDE.md                    this file
├── .gitignore                   ignores *nogit*, *trash*, orig_site/, wget.log, .DS_Store
├── .github/workflows/pages.yml  publishes site/ to GitHub Pages on every push to main
├── nogit.migrationtogithub.md   (git-ignored) Tony's step-by-step move to GitHub
├── site/                        THE WEBSITE. Only this folder is published.
│   ├── index.html               all text, one page: #home #contacts #referrals #gallery
│   ├── css/style.css            colors (CSS variables in :root), fonts, layout
│   ├── js/site.js               mobile menu, gallery carousel, footer year
│   ├── images/                  hero-leaves.jpg, banner-poppies.jpg
│   │   ├── referrals/           eyewear.jpg, vision-therapy.jpg, general-optometry.jpg
│   │   └── gallery/             01.webp … 05.webp
│   ├── fonts/                   self-hosted .woff2 files
│   ├── favicon.ico
│   ├── README.md                short human guide       (not published)
│   ├── IMAGES.md                GENERATED image list    (not published)
│   └── tools/list_images.py     regenerates IMAGES.md   (not published)
├── orig_site/                   (git-ignored) READ-ONLY mirror of the old site, ~62 MB
└── wget.log                     (git-ignored) log of the mirror
```

Any file or folder with `nogit` or `trash` in its name stays local and is
never committed. Use those names for scratch notes and things to delete later.

---

## 3. Hosting

| Piece | Where |
|---|---|
| Code | GitHub repo `USERNAME/drsutervision` (public, editable only by Tony and Penelope) |
| Website | **GitHub Pages**, deployed by GitHub Actions from `site/` |
| Domain registration and DNS | **Hover** (`ns1/ns2.hover.com`) |
| Email | **Google Workspace** (MX `smtp.google.com`). Never change MX or TXT records. |
| Cost | $0, plus the yearly domain renewal at Hover |

DNS records at Hover (after the cutover):

| Type | Host | Value |
|---|---|---|
| A | `@` | `185.199.108.153`, `185.199.109.153`, `185.199.110.153`, `185.199.111.153` |
| CNAME | `www` | `USERNAME.github.io` |

The Pages custom domain is `www.drsutervision.com`. GitHub redirects the bare
`drsutervision.com` to it, and one certificate covers both names over HTTPS.

**Status:** the migration hasn't been done yet. Follow
`nogit.migrationtogithub.md`. Until the cutover, the domain still points at
Soloist (`34.128.166.114`, `www` → `sites.soloist.ai`).

---

## 4. Editing

### Text
Edit `site/index.html`. Each section starts with a banner comment like
`<!-- ============ CONTACTS ============ -->`.
- Keep Penelope's voice and wording ("Really Nice Person", ":)"). Don't
  rewrite her copy unless asked.
- The header nav and the footer nav both list the four sections. If you add,
  rename, or remove a section, **update both**.
- Phones are `tel:+1XXXXXXXXXX` links. Email is a `mailto:` link.
- The footer year is set by JavaScript. The year in the HTML is only a fallback.

### Colors and fonts
CSS variables at the top of `site/css/style.css`: `--mint`, `--teal`,
`--teal-dark`, `--sky`, `--ink`, `--link`, `--heading`, `--body`.

### Images: add, replace, deploy
All images are local files under `site/images/`, referenced with relative paths
(`images/...`). Never link an image from another website.

**1. Size the file first.** Aim for under about 400 KB. Use JPG or WebP.

| Use | Max width |
|---|---|
| Hero and banner images | 2000 px |
| Referral cards | 800 px |
| Gallery photos | 1600 px |

Shrink a photo with the Mac's built-in tool (`-Z` sets the longest side, in pixels):
```bash
sips -Z 1600 ~/Downloads/photo.jpg --out site/images/gallery/06.jpg
```

**2. Put it in place.** Pick one:
- **Replace a photo:** save the new file over the old one with the **exact same
  name and extension**. No HTML change is needed.
- **New file in an existing spot:** add the file and change its `src` on the
  line that `site/IMAGES.md` points to. Update the `alt` text too.
- **Add a gallery photo:** save it as the next number in `site/images/gallery/`
  (e.g. `06.jpg`), then copy a line in the Gallery section of `index.html`:
  ```html
  <figure class="slide"><img src="images/gallery/06.jpg" alt="Describe the photo"><figcaption>Optional caption</figcaption></figure>
  ```
  The carousel handles any number of slides, so no JavaScript change is needed.

Every `<img>` needs a real `alt` description of what's in the picture.

**3. Regenerate the image list and check it.**
```bash
python3 site/tools/list_images.py
```
The summary line must say **`0 broken references`**. Never hand-edit `IMAGES.md`.
"Unused" images are fine to delete, or move to a `trash` folder.

**4. Preview** (see section 5). Check the image on a wide and a narrow window.

**5. Deploy.**
```bash
git pull
git add -A
git commit -m "Add gallery photo 06"
git push
```
It goes live in about 1 to 2 minutes. Watch the repo's **Actions** tab for the
green check. Pages caches for about 10 minutes, so hard-refresh (Cmd+Shift+R)
if the old image still shows.

---

## 5. Preview locally

```bash
cd site
python3 -m http.server 8000
```
Open http://localhost:8000 (or just double-click `site/index.html`). Narrow the
window to check the phone layout (the nav turns into a hamburger button). Stop
the server with Ctrl+C.

---

## 6. Deploy

**Pushing to `main` is deploying.** `.github/workflows/pages.yml` copies
`site/` (minus `README.md`, `IMAGES.md`, and `tools/`) and publishes it. There's
nothing else to run.

```bash
git pull && git add -A && git commit -m "What changed" && git push
```

Verify:
```bash
curl -I https://www.drsutervision.com   # 200
curl -I https://drsutervision.com       # 301 -> https://www.drsutervision.com/
```

If a deploy fails, open the failed run in the **Actions** tab. To roll back,
run `git revert <commit>` and then `git push`.

---

## 7. Rules for Claude

- `site/` is the only published code. Keep it **plain HTML, CSS, and vanilla JS**:
  no frameworks, npm, build step, CDN links, analytics, trackers, or external
  fonts. Every asset is local with a relative path.
- One page, unless Tony asks for more. A new page must be linked from both
  navs and work as a plain `.html` file.
- Keep the ARIA attributes on the nav toggle and the carousel. Every `<img>`
  has a meaningful `alt`.
- **Don't change contact details, addresses, or referral info** unless Tony or
  Penelope provides the new info. These are real people and phone numbers.
- After image changes, run `python3 site/tools/list_images.py` and confirm
  `0 broken references`.
- **Don't `git commit` or `git push` unless asked.** A push publishes to the
  live site.
- Don't change DNS at Hover, GitHub repo settings, or collaborators unless
  Tony asks. Never touch the MX or TXT records.
- Never edit or commit `orig_site/`. Use it only to check original wording,
  colors, or images.
- Update this file and `site/README.md` when structure or process changes.

---

## 8. Open items

- [ ] Do the GitHub migration (`nogit.migrationtogithub.md`), then replace
      `USERNAME` in this file with the real GitHub username.
- [ ] Add Penelope as a collaborator once she has a GitHub account.
- [ ] Cut over DNS at Hover, confirm HTTPS on both names, then cancel Soloist.ai.
- [ ] Gallery photos 02 to 05 have placeholder alt text ("Gallery photo 2"…).
      Get real descriptions or captions from Penelope.
