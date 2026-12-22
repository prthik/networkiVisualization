"use server";
import { enabled, readList, database, owner } from "./queries";
import { validList } from "./types";
export async function loadList() {
  if (!enabled) return { mode: "local" } as const;
  try {
    const row = await readList();
    if (row && !validList(row.titles)) throw Error();
    return { mode: "server", row } as const;
  } catch {
    return { mode: "error" } as const;
  }
}
export async function saveList(items: string[], expected: number) {
  if (
    !enabled ||
    !validList(items) ||
    !Number.isSafeInteger(expected) ||
    expected < 0
  )
    return -1;
  try {
    const version = await database("rpc/atlas_save", {
      owner_key: await owner(),
      expected,
      items,
    });
    return version === 0 || version === expected + 1 ? version : -1;
  } catch {
    return -1;
  }
}
