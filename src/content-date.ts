export function metadataFor(value: { metadata: Record<string, string> | string | null | undefined }) {
  if (typeof value.metadata === "string") {
    try { return JSON.parse(value.metadata) as Record<string, string>; } catch { return {}; }
  }
  return value.metadata || {};
}

export function publishedAtFor(value: { metadata: Record<string, string> | string | null | undefined; updated_at?: string | null }) {
  return metadataFor(value).published_at || value.updated_at || "";
}

export function timestampFor(value: string) {
  if (!value) return 0;
  const parsed = Date.parse(value);
  if (!Number.isNaN(parsed)) return parsed;
  const normalized = value.replace(/([+-]\d{2})$/, "$1:00");
  const fallback = Date.parse(normalized);
  return Number.isNaN(fallback) ? 0 : fallback;
}

export function formatPublishedDate(value: string) {
  const timestamp = timestampFor(value);
  if (!timestamp) return "";
  return new Intl.DateTimeFormat("pl-PL", { day: "numeric", month: "long", year: "numeric" }).format(timestamp);
}
