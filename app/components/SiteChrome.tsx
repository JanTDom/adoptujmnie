"use client";

import Link from "next/link";
import { useState } from "react";
import { ArrowRight, ArrowUpRight, Heart, Menu, X } from "lucide-react";
import { FACEBOOK_URL, DONATE_URL } from "../../src/site";
import { mediaUrl } from "../../src/site";
import SafeImage from "./SafeImage";

export function Button({ to, children, light = false }: { to: string; children: React.ReactNode; light?: boolean }) {
  return <a className={`button ${light ? "light" : ""}`} href={to}>{children}<ArrowUpRight size={20} /></a>;
}

export function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const closeMenu = () => setMenuOpen(false);

  return <header>
    <Link href="/" aria-label="Adoptuj Mnie – strona główna" onClick={closeMenu}>
      <SafeImage className="logo" src="/logo.png" fallback="/favicon.png" alt="Stowarzyszenie Adoptuj Mnie" />
    </Link>
    <button
      className="mobile-toggle"
      type="button"
      aria-label={menuOpen ? "Zamknij menu" : "Otwórz menu"}
      aria-expanded={menuOpen}
      aria-controls="main-navigation"
      onClick={() => setMenuOpen((open) => !open)}
    >
      {menuOpen ? <X size={25} aria-hidden="true" /> : <Menu size={25} aria-hidden="true" />}
    </button>
    <nav id="main-navigation" className={menuOpen ? "open" : ""}>
      <Link href="/adoptuj" onClick={closeMenu}>Adoptuj</Link>
      <Link href="/#pomoc" onClick={closeMenu}>Jak pomóc</Link>
      <Link href="/#o-nas" onClick={closeMenu}>O nas</Link>
      <Link href="/kontakt" onClick={closeMenu}>Kontakt</Link>
      <Button to={DONATE_URL}><Heart size={17} />Wesprzyj</Button>
    </nav>
  </header>;
}

export function Footer() {
  return <footer><div className="footer-top"><SafeImage src="/logo.png" fallback="/favicon.png" alt="Stowarzyszenie Adoptuj Mnie" /><h2>Dobro zaczyna się<br />od <em>Ciebie.</em></h2><a href={FACEBOOK_URL}>Porozmawiajmy <ArrowUpRight /></a></div><div className="footer-bottom"><span>© {new Date().getFullYear()} Stowarzyszenie Adoptuj Mnie</span><Link href="/prywatnosc">Prywatność</Link><Link href="/aktualnosci">Aktualności</Link><Link href="/historie">Historie</Link><Link href="/dokumenty">Dokumenty</Link><a href={FACEBOOK_URL}>Facebook</a><Link href="/admin">Panel redakcyjny</Link></div></footer>;
}

export function Shell({ children }: { children: React.ReactNode }) { return <><Header /><main>{children}</main><Footer /></>; }

export function ContentCards({ items }: { items: import("../../src/server-content").Entry[] }) {
  return <div className="content-grid">{items.map((item) => <Link className="content-card" href={`/historia/${item.slug}`} key={item.id}><SafeImage src={mediaUrl(item.image)} alt={item.title} />{item.updated_at && <time dateTime={item.updated_at}>{new Intl.DateTimeFormat("pl-PL", { day: "numeric", month: "long", year: "numeric" }).format(new Date(item.updated_at))}</time>}<h3>{item.title}<ArrowUpRight size={20} /></h3><p>{(typeof item.metadata === "object" && item.metadata?.summary) || item.body.slice(0, 150)}</p></Link>)}</div>;
}

export const Arrow = ArrowRight;
