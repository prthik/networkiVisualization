import { pathToFileURL } from "node:url";
export async function sync(media, id, env = process.env, request = fetch) {
  if (
    !["movie", "tv"].includes(media) ||
    !/^\d{1,9}$/.test(id) ||
    Number(id) < 1
  )
    throw Error("Use node scripts/import.mjs movie 872585 or tv 60574");
  const {
    TMDB_READ_TOKEN: token,
    SUPABASE_URL: base,
    SUPABASE_SERVICE_ROLE_KEY: key,
  } = env;
  if (!token || !base || !key)
    throw Error(
      "Set TMDB_READ_TOKEN, SUPABASE_URL and SUPABASE_SERVICE_ROLE_KEY",
    );
  const source = await request(
    "https://api.themoviedb.org/3/" +
      media +
      "/" +
      id +
      "?append_to_response=credits",
    {
      headers: { Authorization: "Bearer " + token },
      signal: AbortSignal.timeout(15000),
    },
  );
  if (source.status === 429)
    throw Error(
      "TMDB rate limit. Retry after " +
        (source.headers.get("retry-after") || 60) +
        " seconds",
    );
  if (!source.ok) throw Error("TMDB HTTP " + source.status);
  const payload = await source.json();
  if (
    payload.id !== Number(id) ||
    !Array.isArray(payload.credits?.cast) ||
    !Array.isArray(payload.credits?.crew)
  )
    throw Error("Incomplete TMDB response");
  const result = await request(base + "/rest/v1/rpc/atlas_import", {
    method: "POST",
    headers: {
      apikey: key,
      Authorization: "Bearer " + key,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({ m: media, payload }),
    signal: AbortSignal.timeout(15000),
  });
  if (!result.ok) throw Error("Database HTTP " + result.status);
  return result.json();
}
if (
  process.argv[1] &&
  import.meta.url === pathToFileURL(process.argv[1]).href
) {
  try {
    console.log(
      await sync(process.argv[2], process.argv[3]),
      "credits imported",
    );
  } catch (error) {
    console.error(error.message);
    process.exitCode = 1;
  }
}
