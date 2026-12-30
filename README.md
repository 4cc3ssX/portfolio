# ryamjs.dev

Portfolio and blog. Next.js, Tailwind, three.js on WebGPU, and Payload for blog posts.

| To change | Edit |
| --- | --- |
| Profile, jobs, skills, projects, page copy | JSON files in `src/content/` |
| Blog posts | `/admin` ([docs/cms.md](docs/cms.md)) |
| Drawing, status codes and short section names for a post | `src/content/articles.json`, by post slug. Posts without an entry use `default` |

## Develop

Needs Bun and the Node version in `.nvmrc`. Set up the local database first: [docs/cms.md](docs/cms.md).

```bash
bun install
bun dev
bun test
```

## How the tubes work

Each tube is an SVG path rendered on the server by `src/components/tube.tsx`. On
the first scroll or pointer move, `src/components/stage.tsx` loads three.js and
replaces every `<svg data-stage>` with a 3D copy built from the same path:

- `grow`: extends down the page as you scroll
- `write`: writes itself as it comes into view
- `turn`: turns away as you scroll past

It renders with WebGPU, or WebGL 2 where that is missing. Reduced motion, data
saver and no GPU keep the SVG. Everything else that moves with the scroll is
plain CSS (`animation-timeline`) at the end of `globals.css`.

## Contact form

Sends through [Resend](https://resend.com) and needs `RESEND_API_KEY`, plus
`ryamjs.dev` verified as a sending domain. Without them the form says that the
message was not sent and shows the email address.
