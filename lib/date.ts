export function parseTimestamp(value?: string): number {
  if (!value) return 0;
  const parsed = Date.parse(value);
  return Number.isNaN(parsed) ? 0 : parsed;
}

export function isValidIsoDate(value?: string): boolean {
  return parseTimestamp(value) > 0;
}

export function formatNoteDate(value?: string): string {
  const ts = parseTimestamp(value);
  if (!ts) return value || "";
  return new Date(ts).toLocaleString(undefined, {
    month: "short",
    day: "numeric",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  });
}

export function formatRelativeTime(
  value?: string,
  nowMs: number = Date.now()
): string {
  const ts = parseTimestamp(value);
  if (!ts) return "";
  const diffSeconds = Math.floor((nowMs - ts) / 1000);
  if (diffSeconds < 60) return "just now";
  const diffMinutes = Math.floor(diffSeconds / 60);
  if (diffMinutes < 60) return `${diffMinutes}m ago`;
  const diffHours = Math.floor(diffMinutes / 60);
  if (diffHours < 24) return `${diffHours}h ago`;
  const diffDays = Math.floor(diffHours / 24);
  if (diffDays < 30) return `${diffDays}d ago`;
  return formatNoteDate(value);
}
