import { MigrateUpArgs, MigrateDownArgs, sql } from "@payloadcms/db-postgres";

/**
 * Columns the Vercel Blob plugin expects on `media` since 3.97. Must be applied
 * BEFORE 3.97 is deployed: posts join their media, so without them the blog
 * fails. Additive, so the 3.88 deployment keeps working alongside it.
 *
 * The generator also wanted to drop the portfolio tables. Those drops are left
 * out on purpose; they belong to a later migration.
 */
export async function up({ db }: MigrateUpArgs): Promise<void> {
  await db.execute(sql`
    ALTER TABLE "payload"."media" ADD COLUMN IF NOT EXISTS "prefix" varchar DEFAULT '';
    ALTER TABLE "payload"."media" ADD COLUMN IF NOT EXISTS "_objectkey" varchar;`);
}

export async function down({ db }: MigrateDownArgs): Promise<void> {
  await db.execute(sql`
    ALTER TABLE "payload"."media" DROP COLUMN IF EXISTS "_objectkey";
    ALTER TABLE "payload"."media" DROP COLUMN IF EXISTS "prefix";`);
}
