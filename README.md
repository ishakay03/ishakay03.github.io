# Isha Kaydalwar — portfolio site

A static website (plain HTML, CSS and JavaScript, no build step) showing Isha Kaydalwar's product and industrial design work from Behance. It is built for GitHub Pages at **https://ishakay03.github.io/**, and everything it needs is in this folder: all 85 images, the Archivo font and the smooth-scroll library are served from github.io itself. The only outside service is the embedded YouTube film on the Bridging the Vocal Gap page.

Motion follows loketdesign.com: pages fade into each other, headline words flip up into place (and one word in the home headline tips over and settles), images grow out of a rounded frame as they enter the screen, project titles get a colour wipe on hover, and a marquee band speeds up while you scroll. Visitors who turn on "reduce motion" in their system settings get a still version.

## What's in the folder

```
index.html                 Home: hero, selected work, figures, approach, process, index, gallery, about, contact
work/<project>/index.html  One page per project (8 pages)
assets/js/data.js          ALL the text and image lists. Edit this to change content.
assets/js/site.js          Shared behaviour: smooth scroll, parallax, pinned sections
assets/js/home.js          Home page sections
assets/js/project.js       Project page template
assets/css/                Styles (site.css shared, home.css, project.css)
assets/img/                All project images (WebP) and the favicon
assets/fonts/              Archivo font files (SIL Open Font License included)
assets/vendor/             Lenis smooth-scroll library (MIT licence included)
tools/download_images.py   Copies images for any NEW project from Behance into assets/img/
tools/make_pages.py        Regenerates work/<project>/ pages after you add a project
404.html                   "Page not found" page
.nojekyll                  Tells GitHub Pages to serve the files as they are
```

## Publish it on GitHub Pages

You need to be signed in to GitHub **as `ishakay03`** (Isha's account), or be added to the repository as a collaborator.

1. Go to https://github.com/new
2. Repository name: **`ishakay03.github.io`** (exactly this, lowercase). Visibility: **Public** (Pages is free only for public repositories).
3. Click **Create repository**.
4. On the empty repository page click **uploading an existing file**, then drag in **everything inside this folder** (not the folder itself). Include the hidden `.nojekyll` file; on a Mac press Cmd+Shift+. in Finder to show it.
   - The web uploader takes up to 100 files at a time and the site has about 115, so do it in two rounds: first everything except the `assets/img` folder, then open `assets/` in the repository, click **Add file → Upload files** and drag in the `img` folder.
   - Or use GitHub Desktop: clone the repo, copy the files in, Commit, Push. This is the easiest way to send everything at once.
5. Click **Commit changes**.
6. Open **Settings → Pages**. Under *Build and deployment*, choose **Deploy from a branch**, branch **main**, folder **/ (root)**, then **Save**.
7. Wait a few minutes, then open **https://ishakay03.github.io/**.

## Editing content

Everything you'd normally change lives in `assets/js/data.js`:

- `SITE.email` — the address listed in the footer. The Behance and Email buttons in the contact section are in `index.html`.
- `SITE.linkedin` — optional.
- Each project: `title`, `sub` (one-line description), `kind`, `brief`, `response`, `specs` (the facts table), `note`, `images` (in page order).
- To add a project: copy an existing block, change it, run `python3 tools/download_images.py` to copy its images into `assets/img/`, then run `python3 tools/make_pages.py` to create its page.
- Home-page copy (hero headline, figures, statements, process steps, about text) is in `index.html`.

The copy was written from the text in Isha's Behance projects. **Isha should read and approve every line before the site goes live**, especially the hero headline, the "Where it starts / How it gets made" statements and the about paragraph.

## Before going live: permissions to check

The images are all already public on Behance, but a personal website is a new place to publish them. Check these:

1. **Isha's approval** of the site, the copy and the use of her GitHub account. It is her portfolio under her name.
2. **Tiny Treads team** (Priyanka Agarwal, Utkarsh Vhatkar, Syed Abaan Ali). The project is credited to all four, and the last images show team members. Get their OK.
3. **Tiny Treads patent.** The project's own disclaimer says details are withheld because of a patent application. Confirm with the team, and with NID if the institute is involved in the filing, that republishing the Behance images is fine. Confirm the wording "going through a patent application" is accurate.
4. **FirstStrings** is co-owned on Behance with Priyanka Agarwal. Get her OK.
5. **NID Madhya Pradesh.** Coursework, faculty guides' names and the NID logo (in some images) appear. Check whether NID has rules about publishing student or sponsored work and using its name and logo.
6. **Dimore internship.** Check the internship agreement or NDA, and ask Dimore before showing company work on a personal site.
7. **Logo clients** (AstraEdge FX, MuraliChem, Circle). If these were paid or real commissions, ask each client before showing their marks.
8. **Faculty named as guides** (Dr. Shikha Agarwal, Mr. Harsh Chandra). Credits are taken from the Behance projects; a courtesy heads-up is good practice.
9. **Personal details.** The site shows Isha's name, institute and city. Add an email only if she is happy for it to be public.

Third-party pieces, all stored in the repository: the Archivo font (SIL Open Font License, in `assets/fonts/`) and Lenis smooth scrolling (MIT licence, in `assets/vendor/`). The Bridging the Vocal Gap film is embedded from YouTube.

## Accounts and sign-ins

| What | Needed? | Notes |
|---|---|---|
| GitHub account `ishakay03` | **Yes** | Must be signed in as this account (or be a collaborator) to create the repository and turn on Pages. GitHub requires two-factor authentication for accounts that contribute code, so have an authenticator app ready. |
| Behance / Adobe ID | No | The images are already in the folder. Only needed if Isha wants to change the Behance projects themselves. |
| Domain registrar | Optional | Only for a custom address such as ishakaydalwar.com. Buy the domain, add it under Settings → Pages → Custom domain, and set the DNS records GitHub shows. |
| Google Search Console | Optional | To help the site appear in Google searches. |
