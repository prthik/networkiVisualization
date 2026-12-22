"use client";
import { useEffect, useState, useRef } from "react";
import { people, projects, type Project } from "./catalog";
import "./cinema.css";
import { Ranking } from "./features/watchlist/Ranking";
import { useWatchlist } from "./features/watchlist/useWatchlist";

const posters =
  "8Gxv8gSFCU0XGDykEGv7zR1n2ua oYuLEt3zVCKq57qu2F8dT7NIa6f hr0L2aueqlP2BYUblTTjmtn0hw4 qJ2tW6WMUDux911r6m7haRef0WH 4MpN4kIEqUjW8OPtOQJXlTdHiJV gEU2QniE6E77NI6lCU6MxlNBvIx ebSnODDg9lbsMIaWg2uAbjn7TO5 iuFNMS8U5cb6xfzi51Dbkovj7vM yn5ihODtZ7ofn8pDYfxCmxh8AXI iySFtKLrWvVzXzlFj7x1zalxi5G uDO8zWDhfWwoFdKS4fzkUJt0Rf0".split(
    " ",
  );
const features = [
  {
    film: projects[0],
    art: "fm6KqXpk3M2HVveHwCrBSSBaO0V",
    meta: "3h 1m   ·   Biography, Drama",
    story:
      "As World War II unfolds, physicist J. Robert Oppenheimer leads the race to build the atomic bomb and faces the consequences of his creation.",
  },
  {
    film: projects[5],
    art: "xJHokMbljvjADYdit5fK5VQsXEG",
    meta: "2h 49m   ·   Sci-Fi, Adventure",
    story:
      "A former pilot leaves his family on a dying Earth to search for a new home beyond a wormhole near Saturn.",
  },
];
const picks = [5, 10, 3, 7, 1, 9, 6, 8, 0, 2, 4];
const nameOf = (id: string) => people.find((p) => p.id === id)!.name;
function path(a: string, b: string) {
  const queue = [[{ id: a, title: "" }]],
    seen = new Set([a]);
  for (const route of queue) {
    const last = route[route.length - 1].id;
    if (last === b) return route;
    for (const f of projects.filter((p) => p.people.includes(last)))
      for (const id of f.people) {
        if (!seen.has(id)) {
          seen.add(id);
          queue.push([...route, { id, title: f.title }]);
        }
      }
  }
  return [];
}
function Mark({ active = false }: { active?: boolean }) {
  return (
    <svg
      width="18"
      height="20"
      viewBox="0 0 20 22"
      fill={active ? "currentColor" : "none"}
      stroke="currentColor"
      strokeWidth="1.8"
    >
      <path d="M4 3h12v16l-6-4-6 4Z" strokeLinejoin="round" />
    </svg>
  );
}
type Match = { id: number; title: string; year: string };
export default function Cinema() {
  const [slide, show] = useState(0),
    [tab, select] = useState("Discover"),
    [q, search] = useState(""),
    [film, open] = useState<Project>(),
    [person, focus] = useState(""),
    [pair, setPair] = useState(["murphy", "gosling"]),
    [more, results] = useState<Match[]>([]),
    [status, message] = useState("");
  const dialog = useRef<HTMLDialogElement>(null),
    row = useRef<HTMLDivElement>(null);
  const hero = features[slide],
    term = q.trim().toLowerCase();
  const { saved, save, busy, notice } = useWatchlist();
  useEffect(() => {
    if (term.length < 2) return;
    const controller = new AbortController();
    const timer = setTimeout(async () => {
      try {
        const r = await fetch("/api/search?q=" + encodeURIComponent(term), {
          signal: controller.signal,
        });
        if (!r.ok) {
          message(
            r.status === 503
              ? "Showing the Studio Atlas collection."
              : "Live search unavailable.",
          );
          return;
        }
        const list = await r.json();
        results(list);
        message(list.length ? "More on TMDB" : "No additional matches.");
      } catch {
        if (!controller.signal.aborted) message("Live search unavailable.");
      }
    }, 350);
    return () => {
      clearTimeout(timer);
      controller.abort();
    };
  }, [term]);
  function toggle(f: Project) {
    const next = saved.includes(f.id)
      ? saved.filter((id) => id !== f.id)
      : [...saved, f.id];
    save(next);
  }
  function go(t: string, id = "") {
    select(t);
    focus(id);
    search("");
    results([]);
    message("");
    dialog.current?.close();
    document.querySelector(".cinema")?.scrollTo(0, 0);
  }
  function detail(f: Project) {
    open(f);
    dialog.current?.showModal();
  }
  const home = !term && tab === "Discover",
    finder = !term && tab === "Connections";
  const ranking = !term && tab === "Watchlist";
  const list = ranking
    ? saved.map((id) => projects.find((f) => f.id === id)!)
    : home
      ? picks.map((i) => projects[i])
      : projects.filter((f) =>
          term
            ? [f.title, ...f.people.map(nameOf)].some((s) =>
                s.toLowerCase().includes(term),
              )
            : person
              ? f.people.includes(person)
              : true,
        );
  const chain = path(...(pair as [string, string]));
  function bookmark(f: Project) {
    return (
      <button
        className="mark"
        aria-label={(saved.includes(f.id) ? "Remove " : "Save ") + f.title}
        disabled={busy}
        onClick={() => toggle(f)}
      >
        <Mark active={saved.includes(f.id)} />
      </button>
    );
  }
  return (
    <main className="cinema">
      <nav>
        <button className="brand" onClick={() => go("Discover")}>
          <svg width="34" height="34" viewBox="0 0 36 36" fill="currentColor">
            <path
              d="M6 28 17 6l13 22L6 18"
              stroke="currentColor"
              strokeWidth="3"
              fill="none"
            />
            {[
              [6, 28],
              [17, 6],
              [30, 28],
              [6, 18],
            ].map(([x, y]) => (
              <circle key={y + x} cx={x} cy={y} r="4.5" />
            ))}
          </svg>
          Studio Atlas
        </button>
        <div className="tabs">
          {["Discover", "Browse", "Connections"].map((t) => (
            <button
              key={t}
              aria-pressed={!term && tab === t}
              onClick={() => go(t)}
            >
              {t}
            </button>
          ))}
        </div>
        <label>
          <svg
            width="19"
            height="19"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
          >
            <circle cx="10" cy="10" r="7" />
            <path d="m15 15 6 6" />
          </svg>
          <input
            type="search"
            maxLength={100}
            placeholder="Search films, people..."
            aria-label="Search films and people"
            value={q}
            onChange={(e) => {
              if (e.target.value.trim().toLowerCase() !== term) {
                results([]);
                message("");
              }
              search(e.target.value);
            }}
          />
        </label>
        <button
          aria-pressed={!term && tab === "Watchlist"}
          onClick={() => go("Watchlist")}
        >
          <Mark />
          Watchlist {saved.length || ""}
        </button>
      </nav>
      {!ranking && /reload|wasn’t|blocked/i.test(notice) && (
        <div className="syncIssue" role="alert">
          {notice}
        </div>
      )}
      {home && (
        <section
          className="hero"
          style={{
            backgroundImage:
              "linear-gradient(90deg,#0b0c10 10%,#0b0c10db 29%,transparent 68%),linear-gradient(0deg,#0b0c10,transparent 45%),url(https://image.tmdb.org/t/p/w1280/" +
              hero.art +
              ".jpg)",
          }}
        >
          <small>FEATURED FILM</small>
          <h1>{hero.film.title}</h1>
          <div className="meta">
            {hero.film.year} · {hero.meta}
          </div>
          <p>{hero.story}</p>
          <div className="actions">
            <button className="gold" onClick={() => detail(hero.film)}>
              View film <span>→</span>
            </button>
            <button
              className="outline"
              disabled={busy}
              onClick={() => toggle(hero.film)}
            >
              <Mark active={saved.includes(hero.film.id)} />
              {saved.includes(hero.film.id) ? "In watchlist" : "Watchlist"}
            </button>
          </div>
          <div className="slides">
            0{slide + 1} <i /> 02{" "}
            <button
              aria-label="Previous feature"
              onClick={() => show(1 - slide)}
            >
              ‹
            </button>
            <button aria-label="Next feature" onClick={() => show(1 - slide)}>
              ›
            </button>
          </div>
        </section>
      )}
      <section className="shelf">
        <div className="heading">
          <h2>
            {term
              ? "Search results"
              : person
                ? nameOf(person)
                : home
                  ? "Spotlight picks"
                  : finder
                    ? "Find a connection"
                    : tab === "Browse"
                      ? "All films & series"
                      : "My watchlist"}
          </h2>
          {tab === "Browse" && !person && !term && (
            <a href="/catalog">Catalog ↗</a>
          )}
          {home && (
            <>
              <button onClick={() => go("Browse")}>View all →</button>
              <button
                className="round"
                aria-label="Previous picks"
                onClick={() =>
                  row.current?.scrollBy({ left: -600, behavior: "smooth" })
                }
              >
                ‹
              </button>
              <button
                className="round"
                aria-label="Next picks"
                onClick={() =>
                  row.current?.scrollBy({ left: 600, behavior: "smooth" })
                }
              >
                ›
              </button>
            </>
          )}
          {finder && <a href="/map">Open full map ↗</a>}
        </div>
        {person && !term && <p>{people.find((p) => p.id === person)?.about}</p>}
        {finder ? (
          <>
            <p>
              Choose two people to trace their shortest path through the Studio
              Atlas collection.
            </p>
            <div className="actions">
              {pair.map((id, i) => (
                <select
                  key={i}
                  aria-label={i ? "To" : "From"}
                  value={id}
                  onChange={(e) =>
                    setPair(pair.map((v, j) => (i === j ? e.target.value : v)))
                  }
                >
                  {people.map((p) => (
                    <option key={p.id} value={p.id}>
                      {p.name}
                    </option>
                  ))}
                </select>
              ))}
            </div>
            <div className="chain">
              {chain.map((n) => (
                <div key={n.id}>
                  {n.title && (
                    <button
                      onClick={() =>
                        detail(projects.find((f) => f.title === n.title)!)
                      }
                    >
                      {n.title}
                    </button>
                  )}
                  <button
                    className="outline"
                    onClick={() => go("Browse", n.id)}
                  >
                    {nameOf(n.id)}
                  </button>
                </div>
              ))}
              {!chain.length && "No path in this collection."}
            </div>
          </>
        ) : (
          <>
            {!list.length && (
              <p>
                {term
                  ? "No matches in the local collection."
                  : "Save films with the bookmark icon to see them here."}
              </p>
            )}
            {ranking && <p role="status">{notice}</p>}
            {ranking && list.length > 0 ? (
              <Ranking films={list} busy={busy} save={save} detail={detail} />
            ) : (
              <div ref={row} className={home ? "rail" : "gridFilms"}>
                {list.map((f) => {
                  const art = posters[projects.indexOf(f)];
                  return (
                    <article key={f.id}>
                      <button className="tile" onClick={() => detail(f)}>
                        <div className="cover">
                          {f.title}
                          <img
                            alt=""
                            src={
                              art
                                ? "https://image.tmdb.org/t/p/w500/" +
                                  art +
                                  ".jpg"
                                : "/api/media?title=" +
                                  encodeURIComponent(f.wiki || f.title)
                            }
                            onError={(e) => (e.currentTarget.hidden = true)}
                          />
                        </div>
                        <strong>{f.title}</strong>
                        {f.year} · {f.kind}
                      </button>
                      {bookmark(f)}
                    </article>
                  );
                })}
              </div>
            )}
            {term && (
              <>
                <p>{status}</p>
                {more.map((m) => (
                  <a
                    className="match"
                    key={m.id}
                    href={"https://www.themoviedb.org/movie/" + m.id}
                  >
                    {m.title} ({m.year}) ↗
                  </a>
                ))}
              </>
            )}
          </>
        )}
      </section>
      <footer>
        Credits ·{" "}
        <a href="https://www.themoviedb.org/">
          <img
            width="85"
            alt="TMDB"
            src="https://www.themoviedb.org/assets/v4/logos/v2/blue_short-8e7b30f73a4020692ccca9c88bafe5dcb6f8a62a4c6bc55cd9ba82bb2cd95f6c.svg"
          />
        </a>{" "}
        This product uses the TMDB API but is not endorsed or certified by TMDB.
      </footer>
      <dialog ref={dialog} aria-label="Film details">
        <button
          className="close"
          aria-label="Close"
          onClick={() => dialog.current?.close()}
        >
          ×
        </button>
        {film && (
          <>
            <small>
              {film.kind} · {film.year}
            </small>
            <h2>{film.title}</h2>
            <p>{features.find((x) => x.film === film)?.story}</p>
            <button
              className="gold"
              disabled={busy}
              onClick={() => toggle(film)}
            >
              <Mark active={saved.includes(film.id)} />
              {saved.includes(film.id)
                ? "Remove from watchlist"
                : "Add to watchlist"}
            </button>
            <h3>Featured collaborators</h3>
            {film.people.map((id) => (
              <button
                className="match"
                key={id}
                onClick={() => go("Browse", id)}
              >
                {nameOf(id)} →
              </button>
            ))}
            <button
              className="outline"
              onClick={() => {
                setPair([film.people[0], film.people[1] || "nolan"]);
                go("Connections");
              }}
            >
              Explore connections →
            </button>
          </>
        )}
      </dialog>
    </main>
  );
}
