# Payload CMS

Blog posts live in Payload, served from the same Next.js app at `/admin`.
Everything else on the site is JSON in `src/content/`.

## Local development

```bash
supabase start                 # local Postgres on :54422
bun run db:ensure-schema       # creates the `payload` schema
bun run payload:migrate        # applies src/migrations
bun dev
```

A fresh database is empty. To work with the real posts, copy them from
production. The dump reads production and writes only to the local file:

```bash
pg_dump "$PRODUCTION_DATABASE_URL_DIRECT" --schema=payload --no-owner --no-acl > payload.sql
psql postgresql://postgres:postgres@127.0.0.1:54422/postgres -c 'DROP SCHEMA IF EXISTS payload CASCADE'
psql postgresql://postgres:postgres@127.0.0.1:54422/postgres -f payload.sql
```

`.env.development.local` points at the local Docker Supabase and takes
precedence over `.env.local` in development, so a local run can never reach
production. It is gitignored; create it with:

```
DATABASE_URL=postgresql://postgres:postgres@127.0.0.1:54422/postgres
DATABASE_URL_DIRECT=postgresql://postgres:postgres@127.0.0.1:54422/postgres
PAYLOAD_SECRET=<any 32+ chars>
NEXT_PUBLIC_SERVER_URL=http://localhost:3000
PAYLOAD_PREVIEW_SECRET=<any>
CRON_SECRET=<any>
```

Payload's CLI needs Node 22 (`.nvmrc`); Node 26 cannot load the config.

`next build` and `next start` ignore `.env.development.local`. They read
`.env.local`, which is production.

## Schema isolation

Payload's tables live in a dedicated **`payload` Postgres schema**. Four
tables (`users`, `projects`, `companies`, `experiences`) share a name with
a legacy table in `public`, and the legacy tables keep serving production until
cutover. `schemaName: 'payload'` in the adapter keeps them apart; Payload emits
schema-qualified DDL but does not create the schema, so `bun run payload:migrate`
runs `scripts/ensure-schema.ts` first.

`push` is explicitly `false`. It defaults to **on in development**, which would
auto-sync schema against whatever `DATABASE_URL` points at.

## Blog content is markdown

`posts.content` stores raw markdown, not Lexical. The existing MDX pipeline
(`remark-gfm`, `rehype-pretty-code`, and the `recma-mdx-html-override` that
routes raw `<img>` tags through the MDX component map) renders it unchanged.

That matters for GIFs: every cover is an animated Giphy embed written as

```html
<img src="…giphy.gif" alt="…" data-source="https://giphy.com/gifs/…" data-priority="true" />
```

Markdown's `![]()` cannot carry `data-source` or `data-priority`, so the
**Insert GIF** button in the editor writes this exact shape.

Images in posts render as a plain `<img>`. The Next image optimizer would turn
an animation into a still, because sharp reads only the first frame.

Some headings and paragraphs get special styling without extra markup: the first
paragraph is set larger, and a `## Recap` heading with its list becomes a box. In
code blocks, `title="example.ts"` adds a caption and `/400/` highlights text.

The `coverImage` field is not shown. Artwork comes from `src/content/covers.json`.

## Publishing

- Drafts are private: unauthenticated reads are filtered to `_status=published`.
- **Preview** requires both `PAYLOAD_PREVIEW_SECRET` and a valid Payload session.
- Setting `publishedAt` to a future date on a draft queues a `publishPost` job
  that publishes it at that moment.
- The job endpoint requires `Authorization: Bearer $CRON_SECRET`.

## Deleting

`posts` and `media` use soft delete. A delete moves
the document to `/admin/collections/<slug>/trash`, where it can be restored or
permanently removed. The frontend queries with `trash: false`.

## Unused tables

The `payload` schema still holds the tables for projects, technologies,
experiences, companies and the two globals. Nothing reads them. The migration
that drops them is on the `chore/drop-portfolio-tables` branch, because
`payload migrate` runs everything pending: back up with
`pg_dump --schema=payload` before merging it.

## Known issues

- **Do not add a root `loading.tsx`.** A `loading.tsx` above a route makes Next
  start streaming the response before the page finishes loading data, and the
  HTTP status cannot change once streaming has begun — so `notFound()` renders
  the not-found body under a **200**. That soft 404 is read by search engines as
  a thin duplicate page rather than a removal signal, and it applied to every
  unknown or unpublished slug on the old site. Removing
  `src/app/(frontend)/loading.tsx` restored real 404s. If a loading state is
  wanted, scope it to a specific route that does not call `notFound()`.
