# Design

Chosen from three interactive proposals, kept in [`design/`](../design): Emil Kowalski, **UI/UX Pro Max** and Impeccable. To compare them again, run `python -m http.server 5180 --directory design`.

## Idea

A Swiss grid with large type and a single blue accent. The page answers one question about each project: what the problem was and how it was decided. Color belongs to the screenshots and the logos, so the interface stays neutral.

## Rules

| Topic  | Rule                                                                         |
| ------ | ---------------------------------------------------------------------------- |
| Type   | Space Grotesk for headings, Archivo for text                                 |
| Grid   | 12 columns, 75rem wide: section title on 4, content on 8                     |
| Shape  | Square corners, 1px lines, no shadows                                        |
| Accent | Blue, only for actions, the project name and the result                      |
| Motion | Color transitions of 200 ms. None with reduced motion                        |
| Touch  | Links and buttons in navigation, projects and contact are at least 44px tall |

| Token    | Light     | Dark      |
| -------- | --------- | --------- |
| `bg`     | `#fafafa` | `#0c0c0e` |
| `card`   | `#ffffff` | `#151518` |
| `ink`    | `#09090b` | `#fafafa` |
| `muted`  | `#475569` | `#a9b1bf` |
| `line`   | `#d9d9de` | `#2e2e34` |
| `accent` | `#2563eb` | `#8ab0ff` |

They live in [`globals.css`](../src/app/globals.css).

## Project copy

One central problem per project, told in four steps: the problem, how I thought about it, what I decided and what I ruled out, and the result. Only results that a test or the demo can prove. No invented users, savings or business metrics.

## Logos

Each technology uses its brand logo, always next to its name, in `public/logos/`:

- [Devicon](https://github.com/devicons/devicon) 2.18.0 (MIT): React, Angular, TypeScript, JavaScript, HTML, Tailwind CSS, Node.js, NestJS, PHP, Laravel, PostgreSQL, MySQL, Redis, Socket.IO, Vitest, Playwright, Git, VS Code and Postman.
- [Simple Icons](https://github.com/simple-icons/simple-icons) 16.41.0 (CC0), in the brand color: Next.js, Express, CSS, GitHub, Claude Code and Mercado Pago.

Next.js, Express, GitHub, Socket.IO and MySQL are too dark for the dark theme, so there they use a white version. The logos are trademarks of their owners.
