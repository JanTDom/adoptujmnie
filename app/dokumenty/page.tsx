import type { Metadata } from "next";
import { Shell, Button } from "../components/SiteChrome";
export const metadata: Metadata = { title: "Dokumenty", description: "Dokumenty i informacje o działalności Stowarzyszenia Adoptuj Mnie.", alternates: { canonical: "/dokumenty" } };
export default function DocumentsPage() { return <Shell><section className="article section"><h1>Zaufanie<br /><em>zaczyna się od prawdy.</em></h1><p>Potrzebujesz dokumentów organizacji lub informacji o pomocy? Napisz do nas.</p><Button to="mailto:adoptujmnie@wp.pl">Zapytaj o dokumenty</Button></section></Shell>; }
