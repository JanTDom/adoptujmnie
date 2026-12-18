export const SITE_URL = "https://adoptujmnie.pl";
export const SITE_NAME = "Stowarzyszenie Adoptuj Mnie";
export const FACEBOOK_URL = "https://www.facebook.com/StowarzyszenieAdoptujMnie/";
export const DONATE_URL = "https://www.ratujemyzwierzaki.pl/adoptujmnie";
export const DEFAULT_DESCRIPTION = "Stowarzyszenie Adoptuj Mnie pomaga kotom i innym zwierzętom znaleźć bezpieczny, odpowiedzialny dom. Poznaj naszych podopiecznych i dowiedz się, jak możesz pomóc.";

export function absoluteUrl(value: string) {
  return value.startsWith("http") ? value : `${SITE_URL}${value.startsWith("/") ? value : `/${value}`}`;
}

export function mediaUrl(value: string | null | undefined, fallback = "/hero.jpg") {
  if (!value) return fallback;
  if (value.startsWith("http://") || value.startsWith("https://") || value.startsWith("/")) return value;
  return `/${value}`;
}

export function seoTitle(title: string) {
  return title.includes("Adoptuj Mnie") ? title : `${title} | Adoptuj Mnie`;
}

export function seoDescription(title: string, body: string, summary?: string) {
  const source = (summary || body || title).replace(/\s+/g, " ").trim();
  return source.length > 155 ? `${source.slice(0, 152).replace(/\s+\S*$/, "")}…` : source;
}
