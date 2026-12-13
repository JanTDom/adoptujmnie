import type { Metadata } from "next";
import { getContent } from "../../src/server-content";
import { ContentCards, Shell, Button } from "../components/SiteChrome";
import { FACEBOOK_URL } from "../../src/site";
export const metadata: Metadata = { title: "Aktualności", description: "Aktualności, działania i najnowsze wiadomości Stowarzyszenia Adoptuj Mnie.", alternates: { canonical: "/aktualnosci" } };
export const revalidate = 300;
export default async function NewsPage() { const items = await getContent("news"); return <Shell><section className="section article"><h1>Małe kroki.<br /><em>Wielkie zmiany.</em></h1><ContentCards items={items} /><p>Bieżące wiadomości publikujemy również na naszym profilu.</p><Button to={FACEBOOK_URL}>Aktualności na Facebooku</Button></section></Shell>; }
