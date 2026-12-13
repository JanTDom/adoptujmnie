import { createClient } from "@supabase/supabase-js";

export type Entry = {
  id: string;
  kind: string;
  title: string;
  slug: string;
  body: string;
  status: string;
  image: string;
  metadata: Record<string, string> | string | null;
  updated_at: string;
};

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL || "https://zstdcfnhrrhjtjprhent.supabase.co";
const supabaseKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || "sb_publishable_DGjF_DvDru-VA3CAcuS_SQ_kl9-rQht";
const db = createClient(supabaseUrl, supabaseKey);

export function metadataFor(entry: Entry) {
  if (typeof entry.metadata === "string") {
    try { return JSON.parse(entry.metadata) as Record<string, string>; } catch { return {}; }
  }
  return entry.metadata || {};
}

export function publishedAtFor(entry: Entry) {
  return metadataFor(entry).published_at || entry.updated_at || "";
}

export async function getContent(kind?: string) {
  let query = db.from("content").select("*").eq("status", "published").order("updated_at", { ascending: false });
  if (kind) query = query.eq("kind", kind);
  const { data } = await query;
  return (data || []) as Entry[];
}

export async function getContentBySlug(slug: string) {
  const { data } = await db.from("content").select("*").eq("slug", slug).eq("status", "published").maybeSingle();
  return (data || null) as Entry | null;
}

export async function getHome() {
  const { data } = await db.from("content").select("*").eq("slug", "strona-glowna").eq("status", "published").maybeSingle();
  return (data || null) as Entry | null;
}
