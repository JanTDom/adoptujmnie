import type { Metadata } from "next";
import { getContent } from "../../src/server-content";
import { ContentCards, Shell, Button } from "../components/SiteChrome";
import { FACEBOOK_URL } from "../../src/site";
import SupportPaths from "../components/SupportPaths";
export const metadata: Metadata = { title: "Adopcja zwierzęcia", description: "Dowiedz się, jak wygląda odpowiedzialna adopcja zwierzęcia i poznaj podopiecznych Stowarzyszenia Adoptuj Mnie.", alternates: { canonical: "/adoptuj" } };
export const revalidate = 300;
export default async function AdoptPage() { const animals = await getContent("animals"); return <Shell><section className="article section"><span className="section-label">ODPOWIEDZIALNA ADOPCJA</span><h1>Dom to ktoś,<br /><em>kto zostaje.</em></h1><p className="lead">Adopcja zaczyna się od poznania potrzeb zwierzęcia i szczerej rozmowy o tym, co możesz mu dać.</p><ContentCards items={animals} /><h2>Poznaj naszych podopiecznych</h2><p>Aktualne ogłoszenia znajdziesz na profilu stowarzyszenia. Napisz w sprawie konkretnego zwierzęcia – ustalimy jego dostępność i kolejne kroki.</p><Button to={FACEBOOK_URL}>Przejdź do ogłoszeń na Facebooku</Button><h2>Zanim się zdecydujesz</h2><div className="prose"><p>Porozmawiaj ze wszystkimi domownikami. Weź pod uwagę codzienną opiekę, wyjazdy, koszty utrzymania i leczenia oraz bezpieczeństwo domu.</p><p>Zapytaj o charakter, zdrowie i potrzeby konkretnego zwierzęcia. Warunki adopcji ustalamy w bezpośrednim kontakcie.</p></div></section><SupportPaths /></Shell>; }
