// Runtime database access is intentionally isolated here. Phase 2 will connect
// these domain tables to Supabase PostgreSQL using server-only credentials.
// Browser modules must never import this file.
export type DatabaseRuntime = {
  url: string;
};

export function getDatabaseRuntime(): DatabaseRuntime {
  const url = process.env.SUPABASE_DATABASE_URL;
  if (!url) {
    throw new Error("SUPABASE_DATABASE_URL is not configured");
  }
  return { url };
}
