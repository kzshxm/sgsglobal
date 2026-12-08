import "server-only";
import { pool } from "./index";

let ensuredPromise: Promise<boolean> | null = null;

/**
 * Safely ensures additive CRM columns and new tables exist in PostgreSQL
 * on first access without requiring manual migration runs in serverless deployments.
 */
export async function ensureDatabaseTables(): Promise<boolean> {
  if (!process.env.DATABASE_URL) return false;
  if (!ensuredPromise) {
    ensuredPromise = (async () => {
      try {
        await pool.query(`
          CREATE TABLE IF NOT EXISTS enquiries (
            id uuid PRIMARY KEY,
            received_at timestamptz NOT NULL DEFAULT now(),
            name text NOT NULL,
            email text NOT NULL,
            organisation text NOT NULL DEFAULT '',
            focus text NOT NULL,
            message text NOT NULL
          );
          ALTER TABLE enquiries ADD COLUMN IF NOT EXISTS status text NOT NULL DEFAULT 'new';
          ALTER TABLE enquiries ADD COLUMN IF NOT EXISTS notes text NOT NULL DEFAULT '';
          ALTER TABLE enquiries ADD COLUMN IF NOT EXISTS updated_at timestamptz NOT NULL DEFAULT now();

          CREATE TABLE IF NOT EXISTS appointments (
            id uuid PRIMARY KEY,
            created_at timestamptz NOT NULL DEFAULT now(),
            name text NOT NULL,
            email text NOT NULL,
            phone text NOT NULL DEFAULT '',
            organisation text NOT NULL DEFAULT '',
            division text NOT NULL,
            consultation_type text NOT NULL,
            preferred_date text NOT NULL,
            preferred_slot text NOT NULL,
            timezone text NOT NULL DEFAULT 'Africa/Nairobi (EAT, UTC+3)',
            format text NOT NULL,
            notes text NOT NULL DEFAULT '',
            status text NOT NULL DEFAULT 'pending'
          );

          CREATE TABLE IF NOT EXISTS cms_blocks (
            key text PRIMARY KEY,
            section text NOT NULL,
            label text NOT NULL,
            content text NOT NULL,
            updated_at timestamptz NOT NULL DEFAULT now(),
            updated_by text NOT NULL DEFAULT ''
          );

          CREATE TABLE IF NOT EXISTS marketplace_listings (
            id text PRIMARY KEY,
            title text NOT NULL,
            category text NOT NULL,
            region text NOT NULL,
            model text NOT NULL,
            startup_capital text NOT NULL,
            blueprint_price text NOT NULL,
            stage text NOT NULL,
            summary text NOT NULL,
            opportunity text NOT NULL,
            ideal_operator text NOT NULL,
            deliverables jsonb NOT NULL DEFAULT '[]'::jsonb,
            is_prototype boolean NOT NULL DEFAULT true,
            published boolean NOT NULL DEFAULT true,
            sort_order integer NOT NULL DEFAULT 100,
            updated_at timestamptz NOT NULL DEFAULT now()
          );

          CREATE TABLE IF NOT EXISTS marketplace_requests (
            id uuid PRIMARY KEY,
            created_at timestamptz NOT NULL DEFAULT now(),
            listing_id text NOT NULL,
            listing_title text NOT NULL,
            request_type text NOT NULL,
            name text NOT NULL,
            email text NOT NULL,
            organisation text NOT NULL DEFAULT '',
            nda_accepted boolean NOT NULL DEFAULT false,
            notes text NOT NULL DEFAULT '',
            status text NOT NULL DEFAULT 'pending_review'
          );
        `);
        return true;
      } catch (error) {
        console.error("Database table ensure failed:", error);
        ensuredPromise = null;
        return false;
      }
    })();
  }
  return ensuredPromise;
}
