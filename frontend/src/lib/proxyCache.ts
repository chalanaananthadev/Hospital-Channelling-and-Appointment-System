/** Live availability must never inherit the catalog's two-minute cache policy. */
export function proxyCacheControl(path: string[]): string {
  const mutable = path[1] === "realtime" || path[1] === "sessions";
  return path[0] === "public" && !mutable ? "public, max-age=120" : "no-store";
}
