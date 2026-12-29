import { MigrateUpArgs, MigrateDownArgs, sql } from "@payloadcms/db-postgres";

/**
 * Column Payload 3.97 expects on `users`. Must be applied BEFORE 3.97 is
 * deployed: every post query joins its author, so without it the blog fails.
 * Additive and nullable, so the 3.88 deployment keeps working alongside it.
 *
 * The generator also wanted to drop `experiences_highlights` and
 * `companies.logo_id` (drift from #8). Those drops are left out on purpose;
 * they belong with the later removal of the portfolio tables.
 */
export async function up({ db }: MigrateUpArgs): Promise<void> {
  await db.execute(
    sql`ALTER TABLE "payload"."users" ADD COLUMN IF NOT EXISTS "reset_password_requested_at" timestamp(3) with time zone;`
  );
}

export async function down({ db }: MigrateDownArgs): Promise<void> {
  await db.execute(
    sql`ALTER TABLE "payload"."users" DROP COLUMN IF EXISTS "reset_password_requested_at";`
  );
}
