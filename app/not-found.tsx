import Link from "next/link";
import { Shell } from "./components/SiteChrome";
export default function NotFound() { return <Shell><section className="article section"><h1>Nie znaleziono strony</h1><Link href="/">Wróć na stronę główną</Link></section></Shell>; }
