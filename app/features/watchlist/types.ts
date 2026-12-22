import { projects } from "../../catalog";
const known = new Set(projects.map((f) => f.id));
export function validList(value: unknown): value is string[] {
  return (
    Array.isArray(value) &&
    value.length <= Math.min(500, known.size) &&
    value.every((id) => known.has(id)) &&
    new Set(value).size === value.length
  );
}
export function move(ids: string[], from: number, to: number) {
  if (from < 0 || to < 0 || from >= ids.length || to >= ids.length) return ids;
  const copy = ids.slice();
  copy.splice(to, 0, ...copy.splice(from, 1));
  return copy;
}
