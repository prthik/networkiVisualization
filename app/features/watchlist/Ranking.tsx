import { type Project } from "../../catalog";
import { move } from "./types";
export function Ranking({
  films,
  busy,
  save,
  detail,
}: {
  films: Project[];
  busy: boolean;
  save: (ids: string[]) => void;
  detail: (f: Project) => void;
}) {
  const ids = films.map((f) => f.id);
  const csv = [
    "Rank,Title,Year,Format,Featured credits",
    ...films.map((f, i) =>
      [
        i + 1,
        '"' + f.title.replaceAll('"', '""') + '"',
        f.year,
        f.kind,
        f.people.length,
      ].join(","),
    ),
  ].join("\r\n");
  return (
    <div className="ranking">
      <a
        download="studio-atlas.csv"
        href={"data:text/csv;charset=utf-8," + encodeURIComponent(csv)}
      >
        Export CSV ↓
      </a>
      <ol>
        {films.map((f, i) => (
          <li
            key={f.id}
            draggable={!busy}
            onDragStart={(e) =>
              e.dataTransfer.setData("application/x-atlas", f.id)
            }
            onDragOver={(e) => e.preventDefault()}
            onDrop={(e) => {
              e.preventDefault();
              save(
                move(
                  ids,
                  ids.indexOf(e.dataTransfer.getData("application/x-atlas")),
                  i,
                ),
              );
            }}
          >
            <b>{i + 1}</b>
            <button onClick={() => detail(f)}>{f.title}</button>
            <span>
              {f.year} · {f.people.length} featured credits
            </span>
            <button
              disabled={busy || !i}
              aria-label={"Move up " + f.title}
              onClick={() => save(move(ids, i, i - 1))}
            >
              ↑
            </button>
            <button
              disabled={busy || i === films.length - 1}
              aria-label={"Move down " + f.title}
              onClick={() => save(move(ids, i, i + 1))}
            >
              ↓
            </button>
            <button
              disabled={busy}
              aria-label={"Remove " + f.title}
              onClick={() => save(ids.filter((id) => id !== f.id))}
            >
              ×
            </button>
          </li>
        ))}
      </ol>
    </div>
  );
}
