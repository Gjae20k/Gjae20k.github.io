# IT & Developer Portfolio

A creative, animated, production-ready portfolio for a **computer science student** looking for their first IT, QA or developer role, built with React, Vite, Tailwind CSS, Motion for React and Lucide icons, and deployable to GitHub Pages with zero configuration.

---

## Table of contents

- [Overview](#overview)
- [Screenshots](#screenshots)
- [Features](#features)
- [Tech stack](#tech-stack)
- [Project structure](#project-structure)
- [Getting started](#getting-started)
- [Customization guide](#customization-guide)
- [Deploying to GitHub Pages](#deploying-to-github-pages)
- [Updating the live site](#updating-the-live-site)
- [Accessibility & performance](#accessibility--performance)
- [License](#license)

---

## Overview

A single-page portfolio with seven sections (Hero, About, Skills, Projects, Education, Journey and Contact), plus a sticky animated navbar, scroll progress indicator and footer.

**Design language:** near-black canvas, electric blue / violet / cyan gradients, glass panels, large display type (Space Grotesk) over a readable Inter body, mono micro-labels, generous whitespace and restrained motion.

**Positioning:** everything is written for someone starting out. Education and "My Journey So Far" use academic projects, self-directed work and community involvement rather than fabricated employment.

---

## Screenshots

> Add your own captures here after you customize the content.
> Recommended: 1440×900 PNG, saved to `docs/screenshots/`.

| Section | Preview |
| --- | --- |
| Hero | `docs/screenshots/hero.png` |
| Projects | `docs/screenshots/projects.png` |
| Education timeline | `docs/screenshots/education.png` |
| Mobile navigation | `docs/screenshots/mobile-nav.png` |

```md
![Hero section](docs/screenshots/hero.png)
```

---

## Features

- **Animated hero**, staggered entrance, rotating technology word, floating tech chips, portrait frame with glass caption.
- **Sticky navbar**, transparent → blurred on scroll, animated active-section indicator (`layoutId`), accessible hamburger panel, resume download.
- **Scroll-triggered reveals** on every section, all driven by Motion for React.
- **Ambient background**, drifting gradient blobs and a masked grid, CSS-only (`transform`/`opacity`).
- **Interactive project cards**, hover lift, image zoom, technology tags and honest "add link" states when a URL is empty.
- **Education timeline**, gradient progress line that draws itself as you scroll.
- **Contact form**, client-side validation, then a real POST to a form service that forwards the message and the visitor's address to my inbox. No `mailto:` anywhere: the email address is shown as text with a copy button.
- **Fully responsive**, mobile-first, fluid type, no horizontal overflow, 44px+ touch targets.
- **Accessible**, skip link, semantic landmarks, keyboard-operable nav and form, visible focus rings, `aria-current`, `aria-invalid`, live regions, reduced-motion support.
- **SEO ready**, descriptive title, meta description, Open Graph and Twitter cards, favicon, per-image alt text.
- **Centralized content**, all copy, links and data live in `src/data/`.
- **GitHub Pages deployment**, workflow included, base path resolved automatically.

---

## Tech stack

| Purpose | Choice |
| --- | --- |
| UI library | React 19 |
| Build tool | Vite 8 |
| Styling | Tailwind CSS 4 (CSS-first `@theme` config) |
| Animation | Motion for React (`motion`) |
| Icons | Lucide React + three inline brand marks |
| Fonts | Space Grotesk, Inter, JetBrains Mono (self-hosted via Fontsource) |
| Routing | None, single page with anchor navigation (nothing to break on refresh) |

No extra runtime dependencies, no UI kit, no CSS-in-JS.

---

## Project structure

```
portfolio/
├── .github/workflows/deploy.yml   # GitHub Pages CI
├── .github/workflows/watchdog.yml # weekly check of the live site
├── public/
│   ├── images/profile.webp        # portrait photo
│   ├── robots.txt                 # crawl rules + sitemap pointer
│   ├── sitemap.xml                # one URL, this site
│   ├── projects/project-1..4.svg  # project preview mockups (replace)
│   ├── favicon.svg
│   ├── og-image.jpg               # social share image (replace)
│   └── resume.pdf                 # placeholder resume (replace)
├── scripts/
│   ├── check-structured-data.mjs  # validates the JSON-LD block
│   ├── make-resume-pdf.mjs        # regenerates public/resume.pdf
│   └── verify-pdf.mjs
├── src/
│   ├── components/
│   │   ├── BackgroundFX.jsx
│   │   ├── BrandIcons.jsx
│   │   ├── Footer.jsx
│   │   ├── Navbar.jsx
│   │   ├── ProjectCard.jsx
│   │   ├── Reveal.jsx
│   │   ├── ScrollProgress.jsx
│   │   ├── SectionHeading.jsx
│   │   └── SocialLinks.jsx
│   ├── data/
│   │   ├── education.js
│   │   ├── journey.js
│   │   ├── profile.js
│   │   ├── projects.js
│   │   └── skills.js
│   ├── hooks/
│   │   ├── useActiveSection.js
│   │   └── useScrolled.js
│   ├── lib/publicUrl.js
│   ├── sections/
│   │   ├── About.jsx
│   │   ├── Contact.jsx
│   │   ├── Education.jsx
│   │   ├── Experience.jsx
│   │   ├── Hero.jsx
│   │   ├── Projects.jsx
│   │   └── Skills.jsx
│   ├── App.jsx
│   ├── index.css
│   └── main.jsx
├── index.html
├── package.json
└── vite.config.js
```

---

## Getting started

Requires **Bun 1.4+** (what CI uses) or **Node.js 20.19+ / 22.12+** for Vite 8.

```bash
bun install              # installs from the committed bun.lock
bun run dev              # http://localhost:5173
bun run build            # production build into dist/
bun run preview          # serve the production build locally
```

The npm equivalents (`npm install`, `npm run build`) also work. CI runs `bun install --frozen-lockfile`, so a dependency bump must be committed with `bun.lock` or the deploy fails on purpose.

---

## Customization guide

### 1. Personal information, `src/data/profile.js`

| Field | What to change |
| --- | --- |
| `name`, `initials` | Your name and 1-2 letter monogram (used in the logo and footer). |
| `title` | `Entry-Level IT & Software`, or your own positioning. |
| `location`, `email` | Displayed in the hero, About and Contact sections. |
| `availability` | The pill in the hero ("Open to junior roles…"). |
| `intro`, `bio` | Hero paragraph and the About story. |
| `focusWords` | Words that rotate in the hero. |
| `facts`, `learning` | "At a glance" list and "Currently learning" tags. |
| `stats` | Currently 2 projects / 11 technologies / 2 certifications, derived from the resume. |
| `resumeFile` | File name inside `public/`, default `resume.pdf`. |
| `socials` | GitHub is set; LinkedIn and Facebook are empty on purpose. An empty `href` renders a muted icon instead of a dead link. Paste the URL and it goes live. |
| `contact.provider` | `"formsubmit"` (default, no key), `"web3forms"` or `"formspree"`. See below. |
| `contact.endpoint` / `contact.accessKey` | Provider URL or key. Leave empty to use the provider default. |

> `src/data/profile.js` also exports `navigation` and `sectionIds`. Add a section there if you add one to `App.jsx`.

### 2. Skills, `src/data/skills.js`

Three groups (Frontend, Tools, Other skills). Each item is `{ name, icon }` with a [Lucide](https://lucide.dev/icons) icon component. Add or remove freely; there are no forced proficiency percentages.

### 3. Projects, `src/data/projects.js`

Each entry supports:

```js
{
  id: "unique-id",
  title: "Project name",
  description: "One or two sentences.",
  tags: ["React", "Tailwind CSS"],
  year: "2026",
  kind: "Sample entry",      // badge on the preview
  image: "projects/my-project.png", // file inside public/
  repoUrl: "",               // empty -> shows a muted "add link" state
  demoUrl: "",
  sample: true,              // remove once it is your real project
}
```

The first entry is rendered as a wide featured card. Put your screenshots in `public/projects/` (16:10 works best) and delete the SVG mockups you no longer use. `year` and `tags` can be `""` / `[]`, the card simply hides them, which is what happens for the two projects whose stack the resume does not state.

### 4. Education & journey

- `src/data/education.js`, timeline entries plus `learningGoals`.
- `src/data/journey.js`, academic projects, personal builds, internships/training, hackathons. This is intentionally not presented as professional employment.

### 5. Images

| File | Purpose | Suggested size |
| --- | --- | --- |
| `public/images/profile.webp` | Hero + About portrait | 288×288 (square) |
| `public/projects/project-*.svg` | Project preview mockups | 800×500 |
| `public/og-image.jpg` | Social share card | 1200×630 |
| `public/favicon.svg` | Favicon | 64×64 |

The portrait is `public/images/profile.webp`, used by `sections/Hero.jsx`. Replace that file (keep the name) with a larger square photo for a sharper result, and update the `alt` text if the subject changes.

### 6. Resume

Replace `public/resume.pdf` with your real PDF, keeping the same filename. The navbar, hero and mobile menu buttons all reference `profile.resumeFile`.

The current file was generated by `scripts/make-resume-pdf.mjs` from the resume text, because only the `.docx`'s extracted text was available. It is a clean one-page Helvetica layout, but if you want the exact Word formatting, export your `.docx` to PDF and overwrite `public/resume.pdf`. To regenerate after editing the text:

```bash
node scripts/make-resume-pdf.mjs
```

### 7. Contact form

GitHub Pages serves static files only, so the form posts to a form service. The service forwards the name, the visitor's email address, the subject and the message to `profile.email`. The code lives in `src/lib/contact.js`.

The default provider is [FormSubmit](https://formsubmit.co): free, no key and no account. The first message that reaches you also carries a one time activation link. Open that link, and later messages arrive as normal. Before activation FormSubmit answers with a message that asks for the activation.

One test of its `/ajax` endpoint in this project hung with no answer, and a later test answered in about 8 seconds, so `src/lib/contact.js` gives FormSubmit a 20 second limit and shows an error with your address after that. If a submission fails, the visitor can still write to you directly.

### 7b. Optional: switch to Web3Forms

[Web3Forms](https://web3forms.com) is the same kind of service and needs an access key. Enter `profile.email` on their site, copy the key they email you, and keep it out of git:

```bash
cp .env.example .env   # then paste the key after the equals sign
```

`src/data/profile.js` reads `VITE_WEB3FORMS_ACCESS_KEY` from the environment. `.env` is gitignored, so the key never enters the repository or its history. For the live site, add the same name as a repository secret (Settings, Secrets and variables, Actions) and pass it to the build step in `.github/workflows/deploy.yml`.

A key used by a static site ends up inside the public JavaScript, because the browser needs it. That is how Web3Forms works. Treat the key as low value and delete or rotate it on their site if it is abused. The key is only used to forward form messages to your inbox, and Web3Forms does not expose your account with it. Without a key the form cannot send and shows an error, so Web3Forms needs the key before it works.

To switch back to Web3Forms, set `provider: "web3forms"` in `src/data/profile.js` and put the key in `.env`. To use [Formspree](https://formspree.io), set:

```js
// src/data/profile.js
contact: { provider: "formspree", endpoint: "https://formspree.io/f/your-form-id" },
```

The form shows sending, sent and error states. On an error the visitor sees your address as plain text and can copy it from the Direct line panel.

### 8. Colours and typography, `src/index.css`

All design tokens live in the `@theme` block:

```css
@theme {
  --color-ink-950: #05060a;      /* page background */
  --color-accent-blue: #4f7cff;
  --color-accent-violet: #a855f7;
  --color-accent-cyan: #22d3ee;
  --font-display: "Space Grotesk Variable", …;
}
```

Change those values and the whole site follows. Reusable classes (`.glass-panel`, `.btn-primary`, `.field`, `.pill`, `.accent-gradient`) are defined just below in `@layer components`.

---

## Deploying to GitHub Pages

### Step 1, create the repository

**Option A: project site** (recommended, URL `https://USERNAME.github.io/REPOSITORY/`)

1. Create a new repository, e.g. `my-portfolio`. Public is required on free GitHub accounts for Pages.
2. Do **not** initialize it with a README (this project already has one).

**Option B: user site** (URL `https://USERNAME.github.io/`)

Name the repository exactly `USERNAME.github.io`.

### Step 2, push the project

```bash
git init
git add .
git commit -m "Initial portfolio"
git branch -M main
git remote add origin https://github.com/USERNAME/REPOSITORY.git
git push -u origin main
```

### Step 3, enable GitHub Pages

1. Open the repository → **Settings** → **Pages**.
2. Under **Build and deployment → Source**, choose **GitHub Actions**.
3. Push to `main` (or run the workflow manually from the **Actions** tab). The included workflow builds and deploys automatically.
4. Wait for the green check, then open the URL shown in the deployment step.

### How the base path works

Vite needs to know the sub-path it is served from, otherwise assets 404:

| Repository | Served at | Base path |
| --- | --- | --- |
| `USERNAME.github.io` | `https://USERNAME.github.io/` | `/` |
| any other name | `https://USERNAME.github.io/REPOSITORY/` | `/REPOSITORY/` |

The workflow handles this for you. It inspects `github.event.repository.name` and exports `BASE_PATH`, which `vite.config.js` reads:

```js
const base = process.env.BASE_PATH || "/";
```

So **`https://USERNAME.github.io/` is your whole account root** (reserved for the `USERNAME.github.io` repository), while **`https://USERNAME.github.io/REPOSITORY/` is one project** at a sub-path. You can host many project sites; only one user site.

To build for Pages locally:

```bash
# macOS / Linux / Git Bash
BASE_PATH=/my-portfolio/ npm run build

# Windows PowerShell
$env:BASE_PATH="/my-portfolio/"; npm run build
```

### Refresh / deep links

This portfolio is a single page using in-page anchors, so there are no client-side routes to break on refresh. The workflow still copies `dist/index.html` to `dist/404.html`, which makes GitHub Pages serve the app for unknown sub-paths instead of its default 404. That is handy if you later add routing.

### Custom domain

Add a `public/CNAME` file containing your domain (e.g. `example.com`), set the DNS records GitHub asks for, then enter the domain under **Settings → Pages → Custom domain**. With a custom domain the site is served from `/`, so keep `BASE_PATH` at `/`.

---

## Updating the live site

```bash
# make your edits, then
git add .
git commit -m "Update projects"
git push
```

The workflow rebuilds and redeploys on every push to `main` (usually under two minutes). No manual upload needed. To preview the exact production output before pushing:

```bash
npm run build
npm run preview
```

---

## Search engines and monitoring

- `index.html` carries a `Person` JSON-LD block: name, role, location, school, known technologies and the GitHub, LinkedIn and Facebook links. Edit it when those change.
- `public/robots.txt` allows crawling and points to the sitemap. `public/sitemap.xml` lists the one page.
- `scripts/check-structured-data.mjs` parses the block. Run it against a build or the live site:

```bash
node scripts/check-structured-data.mjs dist/index.html
node scripts/check-structured-data.mjs https://gjae20k.github.io/
```

- `.github/workflows/watchdog.yml` runs every Monday at 02:00 UTC. It checks that the home page, the built script, the stylesheet, the resume, the portrait, `robots.txt` and `sitemap.xml` all answer with 200, that Pages has not gone back to serving raw source, that the form host is up and that the JSON-LD parses. A failed step makes GitHub email you.

It does not test whether the contact form actually delivers mail, because that means sending real email. Send yourself one message from the live form after any change to `src/lib/contact.js`.

---

## Accessibility & performance

- Skip link, `<main>`/`<nav>`/`<header>`/`<footer>` landmarks and one `<h1>` per page.
- Navigation exposes `aria-current`, the mobile toggle exposes `aria-expanded`/`aria-controls`, and Escape closes it.
- Form fields have real `<label>`s, `aria-invalid` and `aria-describedby` error text inside a live region.
- Focus is always visible (`:focus-visible` with a cyan ring).
- `prefers-reduced-motion` disables looping animations, scroll-triggered reveals and smooth scrolling.
- Animations use only `transform` and `opacity`; the background uses two or three blurred blobs, no particle systems.
- Fonts are self-hosted and subset by Fontsource (no external requests, no layout shift from a third-party CDN).
- Images declare `width`/`height` and lazy-load below the fold.

---

## License

MIT. Use it, adapt it, make it yours. Attribution appreciated but not required.
