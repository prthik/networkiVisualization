// Shared by the Next.js server and the standalone catalog importer.
/** @param {string | undefined} key */
export function supabaseHeaders(key) {
  if (!key?.startsWith("sb_secret_") || key.length <= 10 || /\s/.test(key)) {
    throw Error("SUPABASE_SECRET_KEY must be a Supabase sb_secret_ key");
  }
  return { apikey: key, "Content-Type": "application/json" };
}
