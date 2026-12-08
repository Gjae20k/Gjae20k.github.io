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

## Content honesty

This is a real person's portfolio. Do not invent achievements, employers,
proficiency percentages, dates, or repository/demo links. Personal data lives in
`src/data/*.js` and stays in `[bracketed]` or `example.com` placeholders until the
owner replaces it. Sample projects are labelled as samples on purpose.

## Commands

Node is not installed on the owner's Windows machine; use Bun
(`bun install`, `bun run dev`, `bun run build`). The npm equivalents are what CI
and the README use.

## Stack notes

- Tailwind CSS v4 is configured in CSS (`@theme` in `src/index.css`); there is no
  `tailwind.config.js`, add tokens to the `@theme` block.
- Custom component classes cannot `@apply` one another; repeat base utilities.
- Lucide v1 has no brand icons, so GitHub/LinkedIn/Facebook marks are inline SVGs
  in `src/components/BrandIcons.jsx`.
- Public assets must resolve through `publicUrl()` (or `%BASE_URL%` in
  `index.html`) so GitHub Pages sub-paths keep working.
