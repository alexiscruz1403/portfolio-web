# Alexis Cruz: portfolio

Personal website in Spanish and English: [alexis-cruz.website](https://alexis-cruz.website). It presents three live personal projects, built for fictional companies, through the problem each one solves and the decisions behind it.

## Decisions

- **Static HTML.** Nothing changes per visit, so there is no server to keep alive: Next.js exports the pages and a small Caddy container serves them.
- **Two URLs, not a language toggle.** `/` and `/en` can be shared and indexed, each with the right `lang`. The language link keeps the section on screen.
- **A missing translation does not compile.** Both languages implement the same `Content` type.
- **No broken links.** The code and CV buttons only appear once their address is set.

## Stack

Next.js 16 (static export), React 19, TypeScript, Tailwind CSS 4, Playwright with axe, Docker, Caddy and GitHub Actions.

## Run it

Needs Node 22 and pnpm 9.

```bash
pnpm install
pnpm dev            # http://localhost:3003
```

```bash
pnpm build && pnpm start      # static build on http://localhost:3103
pnpm exec playwright install chromium
pnpm test:e2e                 # needs the build
```

## Change the content

| What                          | Where                                                                                                                |
| ----------------------------- | -------------------------------------------------------------------------------------------------------------------- |
| Texts                         | `src/content/es.ts` and `src/content/en.ts`                                                                          |
| Photo                         | Put the file in `public/` and set `PHOTO` in `src/content/site.ts`                                                   |
| CV                            | Put the PDFs in `public/cv/` and set `CV` in `src/content/site.ts`, such as `{ es: '/cv/es.pdf', en: '/cv/en.pdf' }` |
| Code link of a project        | Set its `repoUrl` in `src/content/site.ts`                                                                           |
| Skills and logos              | `src/content/site.ts`, `src/content/tech.ts` and `public/logos/`                                                     |
| Screenshots and social images | `scripts/images.mjs`, then `pnpm images`                                                                             |

## More

- [Design](docs/DESIGN.md)
- [Deploy](deploy/README.md)
