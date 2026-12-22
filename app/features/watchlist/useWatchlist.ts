"use client";
import { useEffect, useRef, useState } from "react";
import { loadList, saveList } from "./actions";
import { validList } from "./types";
export function useWatchlist() {
  const [saved, setSaved] = useState<string[]>([]),
    [notice, setNotice] = useState("Loading watchlist…"),
    [busy, setBusy] = useState(true);
  const revision = useRef<number | null>(null),
    started = useRef(false);
  useEffect(() => {
    if (started.current) return;
    started.current = true;
    async function init() {
      let local: string[] = [];
      try {
        const ids = JSON.parse(localStorage.atlasFilms || "[]");
        if (validList(ids)) local = ids;
      } catch {}
      setSaved(local);
      const response = await loadList();
      if (response.mode === "error") throw Error();
      if (response.mode === "server") {
        revision.current = response.row?.revision ?? 0;
        if (response.row) setSaved(response.row.titles);
        else if (local.length) {
          const version = await saveList(local, 0);
          if (version <= 0) throw Error();
          revision.current = version;
        }
      }
      setNotice(
        response.mode === "local"
          ? "Saved in this browser"
          : "Saved on the server for this browser",
      );
      setBusy(false);
    }
    init().catch(() =>
      setNotice(
        "Couldn’t load the server list. Showing browser copy. Reload to retry.",
      ),
    );
  }, []);
  async function save(next: string[]) {
    if (busy || !validList(next)) return;
    const server = revision.current !== null;
    if (server) {
      setBusy(true);
      const version = await saveList(next, revision.current!).catch(() => -1);
      if (version === 0) {
        setNotice(
          "This list changed elsewhere. Reload to get the latest order.",
        );
        return;
      }
      setBusy(false);
      if (version < 0) {
        setNotice("Change wasn’t saved. Try again.");
        return;
      }
      revision.current = version;
    }
    setSaved(next);
    try {
      localStorage.atlasFilms = JSON.stringify(next);
      setNotice(
        server
          ? "Saved on the server for this browser"
          : "Saved in this browser",
      );
    } catch {
      setNotice(
        server
          ? "Saved on server only"
          : "Browser storage blocked. Saved for this session only.",
      );
    }
  }
  return { saved, save, busy, notice };
}
