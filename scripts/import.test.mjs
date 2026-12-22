import { test } from "node:test";
import assert from "node:assert/strict";
import { sync } from "./import.mjs";
const env = {
  TMDB_READ_TOKEN: "fixture",
  SUPABASE_URL: "https://example.invalid",
  SUPABASE_SERVICE_ROLE_KEY: "test",
};
for (const m of ["movie", "tv"])
  test(m + " forwards a verified title once", async () => {
    const payload = { id: 42, credits: { cast: [], crew: [] } };
    const requests = [];
    const count = await sync(m, "42", env, async (url, init) => {
      requests.push(url);
      if (requests.length === 1) return Response.json(payload);
      assert.deepEqual(JSON.parse(init.body), { m, payload });
      return Response.json(0);
    });
    assert.equal(count, 0);
    assert.equal(requests.length, 2);
  });
test("no write after invalid data or provider limit", async () => {
  for (const response of [
    Response.json({ id: 42 }),
    new Response(null, { status: 429 }),
    Response.json({ id: 43, credits: { cast: [], crew: [] } }),
  ]) {
    let calls = 0;
    await assert.rejects(
      sync("movie", "42", env, async () => {
        calls++;
        return response;
      }),
      /Incomplete|rate limit/,
    );
    assert.equal(calls, 1);
  }
});
