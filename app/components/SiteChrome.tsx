import Link from "next/link";
import { ArrowRight, ArrowUpRight, Heart } from "lucide-react";
import { FACEBOOK_URL, DONATE_URL } from "../../src/site";
import { mediaUrl } from "../../src/site";
import SafeImage from "./SafeImage";

export function Button({ to, children, light = false }: { to: string; children: React.ReactNode; light?: boolean }) {
  return <a className={`button ${light ? "light" : ""}`} href={to}>{children}<ArrowUpRight size={20} /></a>;
}

export function Header() {
  return <header><Link href="/" aria-label="Adoptuj Mnie – strona główna"><SafeImage className="logo" src="/logo.png" fallback="/favicon.png" alt="Stowarzyszenie Adoptuj Mnie" /></Link><nav><Link href="/adoptuj">Adoptuj</Link><Link href="/#pomoc">Jak pomóc</Link><Link href="/#o-nas">O nas</Link><Link href="/kontakt">Kontakt</Link><Button to={DONATE_URL}><Heart size={17} />Wesprzyj</Button></nav></header>;
}

export function Footer() {
  return <footer><div className="footer-top"><SafeImage src="/logo.png" fallback="/favicon.png" alt="Stowarzyszenie Adoptuj Mnie" /><h2>Dobro zaczyna się<br />od <em>Ciebie.</em></h2><a href={FACEBOOK_URL}>Porozmawiajmy <ArrowUpRight /></a></div><div className="footer-bottom"><span>© {new Date().getFullYear()} Stowarzyszenie Adoptuj Mnie</span><Link href="/prywatnosc">Prywatność</Link><Link href="/aktualnosci">Aktualności</Link><Link href="/historie">Historie</Link><Link href="/dokumenty">Dokumenty</Link><a href={FACEBOOK_URL}>Facebook</a><Link href="/admin">Panel redakcyjny</Link></div></footer>;
}

export function Shell({ children }: { children: React.ReactNode }) { return <><Header /><main>{children}</main><Footer /></>; }

export function ContentCards({ items }: { items: import("../../src/server-content").Entry[] }) {
  return <div className="content-grid">{items.map((item) => <Link className="content-card" href={`/historia/${item.slug}`} key={item.id}><SafeImage src={mediaUrl(item.image)} alt={item.title} />{item.updated_at && <time dateTime={item.updated_at}>{new Intl.DateTimeFormat("pl-PL", { day: "numeric", month: "long", year: "numeric" }).format(new Date(item.updated_at))}</time>}<h3>{item.title}<ArrowUpRight size={20} /></h3><p>{(typeof item.metadata === "object" && item.metadata?.summary) || item.body.slice(0, 150)}</p></Link>)}</div>;
}

export const Arrow = ArrowRight;
