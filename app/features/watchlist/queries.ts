import "server-only";
import { cookies } from "next/headers";
import { randomBytes, createHash } from "node:crypto";
export const enabled = Boolean(
  process.env.SUPABASE_URL || process.env.SUPABASE_SERVICE_ROLE_KEY,
);
export async function owner(create = false) {
  const jar = await cookies();
  let token = jar.get("atlas_session")?.value;
  if (!token || !/^[a-f0-9]{64}$/.test(token)) {
    if (!create) throw Error("Missing session");
    token = randomBytes(32).toString("hex");
    jar.set("atlas_session", token, {
      httpOnly: true,
      sameSite: "lax",
      secure: process.env.NODE_ENV === "production",
      path: "/",
      maxAge: 31536000,
    });
  }
  return createHash("sha256").update(token).digest("hex");
}
export async function database(path: string, body?: object) {
  const key = process.env.SUPABASE_SERVICE_ROLE_KEY;
  if (!key || !process.env.SUPABASE_URL)
    throw Error("Missing server configuration");
  const r = await fetch(process.env.SUPABASE_URL + "/rest/v1/" + path, {
    method: body ? "POST" : "GET",
    cache: "no-store",
    signal: AbortSignal.timeout(6000),
    headers: {
      apikey: key,
      Authorization: "Bearer " + key,
      "Content-Type": "application/json",
    },
    body: body ? JSON.stringify(body) : undefined,
  });
  if (!r.ok) throw Error("Watchlist unavailable");
  return r.json();
}
export async function readList() {
  const hash = await owner(true);
  const rows = await database(
    "atlas_watchlists?select=titles,revision&owner_hash=eq." + hash,
  );
  return rows[0] as { titles: string[]; revision: number } | undefined;
}
