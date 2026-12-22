export async function GET(request: Request) {
  const q = new URL(request.url).searchParams.get("q")?.trim();
  if (!q || q.length < 2 || q.length > 100)
    return Response.json([], { status: 400 });
  const token = process.env.TMDB_READ_TOKEN;
  if (!token) return Response.json([], { status: 503 });
  try {
    const r = await fetch(
      "https://api.themoviedb.org/3/search/movie?include_adult=false&query=" +
        encodeURIComponent(q),
      {
        headers: { Authorization: "Bearer " + token },
        signal: AbortSignal.timeout(5000),
        next: { revalidate: 3600 },
      },
    );
    if (!r.ok) throw Error();
    type Match = { id: number; title: string; release_date: string };
    const data = await r.json();
    return Response.json(
      data.results
        .slice(0, 8)
        .map((m: Match) => ({
          id: m.id,
          title: m.title,
          year: m.release_date?.slice(0, 4),
        })),
    );
  } catch {
    return Response.json([], { status: 502 });
  }
}
