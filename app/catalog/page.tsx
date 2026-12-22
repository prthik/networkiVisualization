import "../cinema.css";
import { projects, people } from "../catalog";
import { database, enabled } from "../features/watchlist/queries";
export const dynamic = "force-dynamic";
type Entry = {
  media: string;
  tmdb_id: number;
  title: string;
  released: string | null;
  overview: string | null;
  atlas_credits: {
    role_name: string | null;
    kind: string;
    atlas_people: { name: string };
  }[];
};
export default async function Catalog({
  searchParams,
}: {
  searchParams: Promise<{ page?: string }>;
}) {
  const raw = (await searchParams).page;
  const page =
    typeof raw === "string" && /^[1-9]\d{0,5}$/.test(raw) ? Number(raw) : 1;
  const start = (page - 1) * 12;
  let items: Entry[] = [];
  let notice = "Curated collection";
  if (enabled) {
    try {
      items = await database(
        "atlas_titles?select=media,tmdb_id,title,released,overview,atlas_credits(role_name,kind,atlas_people(name))&order=title.asc,media.asc,tmdb_id.asc&limit=13&offset=" +
          start,
      );
      notice =
        items.length || page > 1
          ? "TMDB imports"
          : "No imported titles yet. Showing the curated collection.";
    } catch {
      notice = "Imports unavailable. Showing the curated collection.";
    }
  }
  if (
    !items.length &&
    (!enabled || page === 1 || notice.startsWith("Imports unavailable"))
  )
    items = projects
      .slice(start, start + 13)
      .map((f, i) => ({
        media: f.kind,
        tmdb_id: start + i,
        title: f.title,
        released: String(f.year),
        overview: null,
        atlas_credits: f.people.map((id) => ({
          kind: "Featured",
          role_name: null,
          atlas_people: { name: people.find((p) => p.id === id)!.name },
        })),
      }));
  return (
    <main className="cinema">
      <section className="shelf">
        <div className="heading">
          <h2>Film & TV catalog</h2>
          <a href="/">← Studio Atlas</a>
        </div>
        <small>{notice}</small>
        {!items.length && <p>No titles on this page.</p>}
        {items.slice(0, 12).map((f) => (
          <details className="match" key={f.media + f.tmdb_id}>
            <summary style={{ cursor: "pointer" }}>
              {f.title} · {f.released?.slice(0, 4) || "Undated"} · {f.media}
            </summary>
            {f.overview && <p>{f.overview}</p>}
            <ul>
              {f.atlas_credits.map((c, i) => (
                <li key={i}>
                  {c.atlas_people.name} — {c.role_name || c.kind}
                </li>
              ))}
            </ul>
            {!f.atlas_credits.length && <p>No credits available.</p>}
          </details>
        ))}
        <div className="heading" style={{ marginTop: 24 }}>
          {page > 1 && <a href={"?page=" + (page - 1)}>← Previous</a>} Page{" "}
          {page}{" "}
          {items.length > 12 && <a href={"?page=" + (page + 1)}>Next →</a>}
        </div>
        <footer>
          <a href="https://www.themoviedb.org/">
            <img
              width="85"
              alt="TMDB"
              src="https://www.themoviedb.org/assets/v4/logos/v2/blue_short-8e7b30f73a4020692ccca9c88bafe5dcb6f8a62a4c6bc55cd9ba82bb2cd95f6c.svg"
            />
          </a>
          This product uses the TMDB API but is not endorsed or certified by
          TMDB.
        </footer>
      </section>
    </main>
  );
}
