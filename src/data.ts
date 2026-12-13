export const links = {
  facebook: "https://www.facebook.com/StowarzyszenieAdoptujMnie/",
  donate: "https://www.ratujemyzwierzaki.pl/adoptujmnie",
};
export const modules = [
  ["animals", "Zwierzęta"],
  ["stories", "Historie"],
  ["news", "Aktualności"],
  ["campaigns", "Zbiórki"],
  ["pages", "Strony"],
  ["documents", "Dokumenty"],
  ["settings", "Ustawienia"],
] as const;
export type Entry = {
  id: string;
  kind: string;
  title: string;
  slug: string;
  body: string;
  status: string;
  image: string;
  metadata: Record<string, string>;
  updated_at: string;
};
