import type { Metadata } from "next";
import { getContent } from "../../src/server-content";
import { ContentCards, Shell, Button } from "../components/SiteChrome";
import { FACEBOOK_URL } from "../../src/site";
export const metadata: Metadata = { title: "Historie adopcji", description: "Prawdziwe historie zwierząt i ludzi, których połączyła adopcja ze Stowarzyszeniem Adoptuj Mnie.", alternates: { canonical: "/historie" } };
export const revalidate = 300;
export default async function StoriesPage() { const items = await getContent("stories"); return <Shell><section className="section article"><h1>Każdy dom<br /><em>ma swoją historię.</em></h1><ContentCards items={items} /><Button to={FACEBOOK_URL}>Historie naszych podopiecznych</Button></section></Shell>; }
