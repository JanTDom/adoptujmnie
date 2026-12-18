import Link from "next/link";
import { ArrowRight, BookOpen, HeartHandshake, Home, Share2, Users } from "lucide-react";
import { DONATE_URL, FACEBOOK_URL } from "../../src/site";

const paths = [
  { icon: Home, number: "01", title: "Dom tymczasowy", text: "Otwierasz dom na czas leczenia, oswojenia i szukania rodziny stałej.", href: "/kontakt", label: "Porozmawiaj z nami" },
  { icon: HeartHandshake, number: "02", title: "Wsparcie leczenia", text: "Darowizna pomaga opłacić opiekę, profilaktykę i codzienne potrzeby zwierząt.", href: DONATE_URL, label: "Wesprzyj działania" },
  { icon: Users, number: "03", title: "Twój czas i umiejętności", text: "Możesz pomóc organizacyjnie, przy ogłoszeniach albo w codziennym działaniu stowarzyszenia.", href: "/kontakt", label: "Zapytaj, czego potrzeba" },
  { icon: Share2, number: "04", title: "Udostępnienie", text: "Jedno udostępnienie może połączyć konkretne zwierzę z człowiekiem, który go szuka.", href: FACEBOOK_URL, label: "Zobacz ogłoszenia" },
  { icon: BookOpen, number: "05", title: "Nauka i rozmowa", text: "Odpowiedzialna adopcja zaczyna się jeszcze przed decyzją. Poznaj perspektywę zwierzęcia.", href: "/wspolne-zycie", label: "Wejdź do edukacji" },
];

export default function SupportPaths() {
  return <section className="support-paths section" aria-labelledby="support-paths-title">
    <div className="section-heading"><div><span className="section-label">MAPA POMOCY</span><h2 id="support-paths-title">Nie musisz adoptować,<br /><em>żeby realnie pomóc.</em></h2></div><p>Pomoc ma wiele form. Wybierz tę, która pasuje do Twoich możliwości dzisiaj — i zmień ją, kiedy zmieni się Twoja sytuacja.</p></div>
    <div className="support-path-grid">{paths.map(({ icon: Icon, number, title, text, href, label }) => <Link className="support-path-card" href={href} key={number}><span className="support-path-number">{number}</span><Icon size={24} aria-hidden="true" /><h3>{title}</h3><p>{text}</p><span className="support-path-link">{label}<ArrowRight size={16} /></span></Link>)}</div>
  </section>;
}
