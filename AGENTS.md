# Project instructions

## Confirmation before publishing

Always ask for explicit confirmation before running any command that publishes,
pushes or rewrites history. That includes:

- `git commit`
- `git push` (any remote, any branch)
- `git remote add` / changing where the project points
- force pushes, rebases, tags, releases
- deploying (GitHub Pages, Sites, or any other host)

Show what will be included and the exact message first, then wait. Local,
reversible work (editing files, installing dependencies, `npm run dev`,
`npm run build`) does not need confirmation.

## Commit messages

Every commit names what changed. A one-word message is not enough.

1. Subject line: short, imperative, no trailing period (for example
   `Add a case study to the Pet Management System card`).
2. Body: a bullet per change, one line each, saying what a visitor or the owner
   will notice.
3. Say which files are behind the change when it is not obvious.

Example:

```
Add contact form delivery and project case study

- Contact form posts to FormSubmit; mailto stays as the fallback
- Pet Management System card gains a five part case study
- Added robots.txt, sitemap.xml and Person structured data
```

## Secrets and personal data

The repository is public. Never commit a key, token or password, and never
write one into a tracked file: put it in `.env` (gitignored, see
`.env.example`) and read it with `import.meta.env`. CI gets the same value from
a repository secret, passed in `.github/workflows/deploy.yml`.

The only personal detail the site shows on purpose is `profile.email` and
`profile.location`, because visitors must be able to reach the owner. Do not add
more (phone, student number, address) without permission from the owner.

## Content honesty

This is a real person's portfolio. Do not invent achievements, employers,
proficiency percentages, dates, or repository/demo links. Personal data lives in
`src/data/*.js` and stays in `[bracketed]` or `example.com` placeholders until the
owner replaces it. Sample projects are labelled as samples on purpose.

## Commands

Node is not installed on the owner's Windows machine; use Bun
(`bun install`, `bun run dev`, `bun run build`). CI runs Bun with
`bun install --frozen-lockfile`. The npm equivalents still work; the README
lists both.

## Stack notes

- Tailwind CSS v4 is configured in CSS (`@theme` in `src/index.css`); there is no
  `tailwind.config.js`, add tokens to the `@theme` block.
- Custom component classes cannot `@apply` one another; repeat base utilities.
- Lucide v1 has no brand icons, so GitHub/LinkedIn/Facebook marks are inline SVGs
  in `src/components/BrandIcons.jsx`.
- Public assets must resolve through `publicUrl()` (or `%BASE_URL%` in
  `index.html`) so GitHub Pages sub-paths keep working.
