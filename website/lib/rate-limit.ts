const WINDOW_MS = 10 * 60_000;
const MAX_PER_WINDOW = 3;

const sends = new Map<string, number[]>();

/** Records a send, or returns true if the visitor has already reached the limit. */
export function isOverLimit(visitor: string) {
  const now = Date.now();
  for (const [key, times] of sends) {
    const recent = times.filter((time) => now - time < WINDOW_MS);
    if (recent.length > 0) sends.set(key, recent);
    else sends.delete(key);
  }

  const recent = sends.get(visitor) ?? [];
  if (recent.length >= MAX_PER_WINDOW) return true;
  sends.set(visitor, [...recent, now]);
  return false;
}
