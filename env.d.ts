declare global {
  namespace NodeJS {
    interface ProcessEnv {
      NEXT_PUBLIC_CONTACT_EMAIL: string;
      NEXT_PUBLIC_SERVER_URL: string;

      DATABASE_URL: string;
      /** Session pooler (:5432). Migrations only — DDL must avoid pgbouncer. */
      DATABASE_URL_DIRECT?: string;

      PAYLOAD_SECRET: string;
      PAYLOAD_PREVIEW_SECRET: string;
      CRON_SECRET: string;
      BLOB_READ_WRITE_TOKEN?: string;

      /** Contact form. */
      RESEND_API_KEY?: string;
    }
  }
}

// If this file has no import/export statements (i.e. is a script)
// convert it into a module by adding an empty export statement.
export {};
