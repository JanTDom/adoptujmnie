import type { MetadataRoute } from "next";
import { getContent } from "../src/server-content";
import { SITE_URL } from "../src/site";
export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const entries = await getContent();
  const base = ["", "/adoptuj", "/wspolne-zycie", "/aktualnosci", "/historie", "/kontakt", "/dokumenty", "/prywatnosc"];
  return [...base.map((path) => ({ url: `${SITE_URL}${path}`, changeFrequency: "weekly" as const })), ...entries.filter((entry) => entry.slug !== "strona-glowna").map((entry) => ({ url: `${SITE_URL}/historia/${encodeURIComponent(entry.slug)}`, lastModified: new Date(entry.updated_at), changeFrequency: "weekly" as const }))];
}
