# Moving drsutervision.com to GitHub Pages

Checklist for Tony, tracked in the repo. Work top to bottom and tick boxes as
you go. Part 5 is for Dr. Suter.

Facts this plan is based on (checked Nov 29, 2026):

| Thing | Where it lives now |
|---|---|
| Domain registration | Hover (Tucows) |
| DNS | Hover (`ns1.hover.com`, `ns2.hover.com`) |
| Website | Soloist.ai: `drsutervision.com` A `34.128.166.114`, `www` CNAME `sites.soloist.ai` |
| Email | Google Workspace: MX `smtp.google.com`, plus SPF/verification TXT records |

**Status (verified Nov 29, 2026):** Parts 1 to 3 are done. In Part 4, Penelope's
invite is waiting for her to accept, and the rest is done. Parts 5 to 8 haven't
started. The domain still points at Soloist, and her email (MX) is unchanged.

Only the website records change. **Do not touch the MX or TXT records**, or
Penelope's email will break.

---

## Part 1: Get the project ready locally

- [x] ✅ **Fix git on this Mac.** Right now git stops with an Xcode license error. Run:
  ```bash
  sudo xcodebuild -license accept
  ```
  (If you don't have full Xcode installed, run `xcode-select --install` instead.)
  Check that it works: `git --version`.

- [x] ✅ **Create the local repo and make the first commit.** From the `penelope/` folder:
  ```bash
  cd ~/Documents/src/penelope
  git init -b main
  git status            # should NOT list orig_site/, wget.log, or nogit/trash files
  git add .
  git commit -m "Static rebuild of drsutervision.com"
  ```
  The commit should contain `.gitignore`, `.github/workflows/pages.yml`,
  `CLAUDE.md`, and `site/`.

## Part 2: Put it on GitHub

- [x] ✅ Sign in at github.com (create a free account if needed).
- [x] ✅ Create the repo and push. With the GitHub CLI:
  ```bash
  brew install gh        # if not installed
  gh auth login
  gh repo create drsutervision --public --source . --push
  ```
  Or in the browser: **New repository**, name `drsutervision`, **Public**, no
  README/license/.gitignore. Then run:
  ```bash
  git remote add origin https://github.com/tonythor/drsutervision.git
  git push -u origin main
  ```

Public means anyone can *read* the code. Only you, plus anyone you add in Part 4,
can change it.

## Part 3: Turn on GitHub Pages and test it

- [x] ✅ Repo **Settings → Pages → Build and deployment → Source**: choose **GitHub Actions**.
  > ✅ Confirmed: the API now reports the source as `workflow` (GitHub Actions).
- [x] ✅ Open the **Actions** tab. If "Deploy site" hasn't run yet, click it and
      choose **Run workflow**. Wait for the green check (about 1 minute).
- [x] ✅ Visit `https://tonythor.github.io/drsutervision/` and check every
      section, the gallery arrows, and the phone layout. Make sure
      `https://tonythor.github.io/drsutervision/README.md` returns 404
      (helper files are left out on purpose).
  > ✅ Checked: the page matches local `index.html`, and all 16 files it loads (images, fonts,
  > CSS, JS) return 200. `README.md`, `IMAGES.md`, and `tools/` return 404.
  > Clicking the gallery arrows and checking the phone layout still need a person.

The live domain doesn't change yet. Soloist is still serving drsutervision.com.

## Part 4: Lock down who can edit

- [ ] ⏳ Repo **Settings → Collaborators → Add people**: add Penelope's GitHub
      username (she makes the account in Part 5). Nobody else.
  > ⏳ An invite with write access was sent (Nov 29) and hasn't been accepted
  > yet. Right now `tonythor` is the only collaborator.
- [x] ✅ Optional: **Settings → Branches → Add rule** for `main`, and tick
      "Do not allow force pushes". This protects the history from accidents.
  > ✅ Done with a ruleset on `main`: it blocks deleting the branch and force pushes.
- [x] ✅ Optional: **Settings → General → Features**: untick Issues, Wiki, and
      Projects. Strangers can still *suggest* changes (pull requests), but
      nothing changes unless you approve it, and you can just close them.

## Part 5: Dr. Suter's setup (download and pull the code)

Penelope does this once on her computer. GitHub Desktop is a free app with
buttons, so she never needs the terminal.

**One-time setup**
1. Go to github.com and **Sign up** for a free account. Send Tony the username.
2. Tony adds her (Part 4). She gets an email from GitHub: click
   **Accept invitation**.
3. Install **GitHub Desktop** from desktop.github.com and sign in with the new account.
4. In GitHub Desktop: **File → Clone repository**. Pick `tonythor/drsutervision`,
   keep the suggested folder (`Documents/GitHub/drsutervision`), and click **Clone**.
   That downloads the whole site to her computer.
5. Install a plain-text editor for making changes, for example **Visual Studio Code**
   (free, code.visualstudio.com). Don't use Word, and avoid TextEdit (it can
   save formatting into the file).

**Every time she wants to see or change the site**
1. Open GitHub Desktop and click **Fetch origin**. If it then says **Pull origin**,
   click that too. This gets Tony's latest changes. *Always do this first.*
2. Open the folder (**Repository → Show in Finder**). The page is `site/index.html`.
   Double-click it to preview in a browser.
3. Make changes in the text editor and save. Refresh the browser to check them.
4. Back in GitHub Desktop, the changed files are listed on the left. Type a short
   summary at bottom left (e.g. "Update phone hours") and click
   **Commit to main**.
5. Click **Push origin**. **This publishes to the live site** within a minute or two.

If she'd rather not edit, she only needs steps 1 and 2 to look at the latest
code. Or she can skip all of this and keep emailing changes to Tony.

**If GitHub Desktop says there's a conflict:** stop, don't click anything else,
and call Tony.

## Part 6: Cutover (point the domain at GitHub)

Do this at a quiet time. HTTPS may show an error for up to an hour while
GitHub gets the certificate.

- [ ] **Before changing anything, take a screenshot of the current Hover DNS page**
      (Hover → drsutervision.com → **DNS** tab). That's your undo button.
- [ ] If Hover's **Forwarding** is turned on for this domain, turn it off.
- [ ] On the Hover **DNS** tab:
  - **Delete** the A record for `@` → `34.128.166.114`
  - **Delete** the CNAME `www` → `sites.soloist.ai`
  - **Delete** any other A/CNAME (e.g. `*`) that points at Soloist
  - **Add** four A records, hostname `@`:
    `185.199.108.153`, `185.199.109.153`, `185.199.110.153`, `185.199.111.153`
  - **Add** CNAME, hostname `www`, target `tonythor.github.io`
  - **Leave alone:** the MX record (`smtp.google.com`) and all TXT records
- [ ] Wait a few minutes, then check:
  ```bash
  dig +short drsutervision.com        # the four 185.199.x.153 addresses
  dig +short www.drsutervision.com    # tonythor.github.io then 185.199.x.153
  dig +short MX drsutervision.com     # still smtp.google.com
  ```
- [ ] Repo **Settings → Pages → Custom domain**: enter `www.drsutervision.com`
      and **Save**. Wait for "DNS check successful".
      Do this *after* the DNS records are in, so the certificate covers both names.
- [ ] When the **Enforce HTTPS** checkbox becomes clickable (minutes up to about an hour), tick it.
- [ ] **Skip GitHub domain verification for now.** It locks the domain to one
      GitHub account, which would make the handover in "If Tony gets hit by a
      bus" harder. The risk of skipping it is small, because this repo already
      claims the domain. If you do verify it later, do it on the account that
      owns the repo, and remove the verification before any transfer.

**Undo:** put back the records from your screenshot. That works as long as
Soloist is still paid for.

## Part 7: Verify

- [ ] Run:
  ```bash
  curl -I https://www.drsutervision.com     # HTTP/2 200
  curl -I https://drsutervision.com         # 301 -> https://www.drsutervision.com/
  curl -I http://drsutervision.com          # 301
  curl -I http://www.drsutervision.com      # 301 -> https
  ```
- [ ] Open the site on a phone (off Wi-Fi) and on a computer.
- [ ] Send a test email to drsuter@drsutervision.com to confirm mail still arrives.

## Part 8: Clean up

- [ ] After a few days of the new site working, **cancel the Soloist.ai plan**.
- [ ] Update `CLAUDE.md` (Open items) with the GitHub username and repo URL, and
      tick off what's done.

---

## If Tony gets hit by a bus

**Penelope, this website is yours.** Tony runs it as a favor, but you can take
over the code whenever you like, for any reason, with or without him. Nothing
here is locked to Tony in a way you can't undo.

### What you already own
- **The domain** `drsutervision.com`, registered at **Hover**. Whoever has the
  Hover login controls where the website points. Make sure that's you.
- **Your email**, through Google Workspace. The website plan never touches it.
- **A full copy of the website** on your computer, once you've done Part 5.
  The `site/` folder *is* the whole website.

### Tony's to-do now, so this is easy later
- [ ] Confirm Penelope has the **Hover** login (or is the account owner).
- [ ] Set Penelope as Tony's **GitHub account successor**: Tony's profile picture →
      **Settings → Account → Successor settings** → add her username. She gets an
      email to accept. If Tony dies, this lets her take over his public repos.
      GitHub Support will ask her for proof, such as a death certificate.
- [ ] Don't verify the domain on Tony's GitHub account (see Part 6).

### Plan A: Tony hands it over (any time you ask)
**Tony:**
1. Open the repo on github.com → **Settings → General**. Scroll to **Danger Zone**
   and click **Transfer ownership**.
2. Choose **Specify an organization or username**, enter Penelope's username,
   type the repo name to confirm, and click **Transfer**.

**Penelope:**
1. Accept the transfer from the email GitHub sends you.
2. In the repo (now `YOUR-USERNAME/drsutervision`): **Settings → Pages**. Check that
   Source is **GitHub Actions** and Custom domain is `www.drsutervision.com`. If
   the domain is blank, type it in, save, and tick **Enforce HTTPS** when it's offered.
3. At **Hover → DNS**: change the `www` CNAME from `tonythor.github.io` to
   `YOUR-USERNAME.github.io`. Leave everything else alone, especially MX and TXT.
4. In GitHub Desktop: **Repository → Repository settings → Remote**, change the
   URL to `https://github.com/YOUR-USERNAME/drsutervision.git`, and save.
5. Optional: add Tony (or whoever helps you next) back as a collaborator.

### Plan B: Tony can't be reached
You don't need Tony's repo. Your copy on your computer has everything.

1. On github.com, sign in and click **+ → New repository**. Name it
   `drsutervision`, choose **Public**, add nothing else, and click **Create repository**.
2. In GitHub Desktop, open your `drsutervision` copy and click **Fetch origin**
   in case it can still get the latest from Tony. Then go to **Repository →
   Repository settings → Remote**, set the URL to
   `https://github.com/YOUR-USERNAME/drsutervision.git`, and save. Then
   click **Push origin** (or **Publish branch**).
3. On github.com, in the new repo: **Settings → Pages → Source → GitHub Actions**.
   Then open the **Actions** tab, click **Deploy site → Run workflow**, and wait
   for the green check.
4. **Settings → Pages → Custom domain**: enter `www.drsutervision.com` and save.
   - If GitHub says the domain is **already taken** (by Tony's old repo):
     click your profile picture → **Settings → Pages → Add a domain**, enter
     `drsutervision.com`, and add the TXT record it shows you at Hover. Click
     **Verify**, then try the custom domain again. If it still refuses, contact
     GitHub Support. You own the domain, and they can release it.
5. At **Hover → DNS**: change the `www` CNAME to `YOUR-USERNAME.github.io`.
   Keep the four `185.199.x.153` A records. Don't touch MX or TXT.
6. When **Enforce HTTPS** becomes clickable, tick it. Check both
   `https://www.drsutervision.com` and `https://drsutervision.com`.

### Plan C: Stop using GitHub at all
The `site/` folder is plain files, with nothing to install or build. Any
web-hosting company, or anyone who builds websites, can put that folder online
and change the Hover records to point at it. Hand them this file and `CLAUDE.md`.

---

## Day to day after the move

```bash
# edit files in site/, preview with:  cd site && python3 -m http.server 8000
python3 site/tools/list_images.py     # only if images changed; expect "0 broken references"
git pull                              # get any changes Penelope pushed
git add -A
git commit -m "Describe the change"
git push                              # live in about 1 to 2 minutes (Actions tab shows progress)
```

GitHub Pages caches pages for about 10 minutes. If a change doesn't show up,
hard-refresh (Cmd+Shift+R) or wait.
