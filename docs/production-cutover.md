# Releasing the glass redesign

`main` deploys to production. Preview and production share one database, so
never migrate from a preview.

## 1. Back up

`$DIRECT` is the Supabase **session** pooler URL (port 5432).

```bash
pg_dump "$DIRECT" --schema=payload --no-owner --no-acl > payload-backup.sql
```

## 2. Migrate, before pushing

Pushing the branch or opening a pull request can build a preview, which reads
the production database. So this comes before the push, not just the merge.

Payload 3.97 reads three columns that the older version did not have. The two
migrations only add them, so the current site keeps working.

```bash
DATABASE_URL="$DIRECT" DATABASE_URL_DIRECT="$DIRECT" bun run payload:migrate
```

Pass both variables. Without them, Bun picks a database from the local env files.

## 3. Contact form

Verify `ryamjs.dev` in Resend and add `RESEND_API_KEY` to Vercel (Production and
Preview). Until then the form says the message was not sent and shows the email
address.

## 4. Deploy

Merge `feat/glass-revamp`. Then check `/`, `/blog`, one post, `/admin` and the
contact form.

## 5. Later: drop the unused tables

Only once production is confirmed, and after a fresh backup. This deletes data.

- Merge `chore/drop-portfolio-tables` and run step 2 again.
- `scripts/drop-legacy.sql` removes the older tables in `public`.
