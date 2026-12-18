"use client";

import { useState } from "react";
import { ArrowRight, Check, ChevronDown, Heart, Shield, Sparkles } from "lucide-react";
import SafeImage from "./SafeImage";
import PerspectiveExperience from "./PerspectiveExperience";

const lessons = [
  {
    id: "someone",
    number: "01",
    eyebrow: "PERSPEKTYWA",
    title: "Zwierzę to ktoś. Nie coś.",
    intro: "Nie odkłada się go na półkę, nie wymienia na nowy model i nie przestaje kochać, kiedy przestaje być wygodne.",
    points: [
      ["Rzecz", "Czeka, aż ją wybierzesz."],
      ["Zwierzę", "Ma własne potrzeby także wtedy, gdy Ty nie masz czasu."],
      ["Rzecz", "Możesz ją odłożyć."],
      ["Zwierzę", "Potrzebuje opieki każdego dnia — przez całe swoje życie."],
    ],
  },
  {
    id: "rights",
    number: "02",
    eyebrow: "GRANICE",
    title: "Ma swoje prawa. Ty masz obowiązek ich słuchać.",
    intro: "Wspólny dom nie oznacza, że zwierzę ma dopasować się do wszystkiego. Oznacza, że obie strony uczą się siebie.",
    points: [
      ["Ma prawo", "Do bezpieczeństwa, odpoczynku i własnej przestrzeni."],
      ["Ma prawo", "Odmówić dotyku, odejść i potrzebować ciszy."],
      ["Twoja rola", "Zauważać sygnały, zanim pojawi się strach lub złość."],
      ["Twoja rola", "Organizować dom tak, aby łatwiej było mu czuć się bezpiecznie."],
    ],
  },
  {
    id: "together",
    number: "03",
    eyebrow: "CODZIENNOŚĆ",
    title: "Miłość też ma kalendarz.",
    intro: "Opieka nie dzieje się tylko wtedy, kiedy mamy dobry humor. Jest częścią planu dnia, tygodnia i całego życia.",
    points: [
      ["Każdy dzień", "Jedzenie, woda, ruch lub zabawa, higiena i obserwacja."],
      ["Każdy tydzień", "Zakupy, sprzątanie, czas tylko dla niego i plan opieki."],
      ["Trudny moment", "Choroba, wyjazd, przeprowadzka albo brak czasu nie mogą oznaczać porzucenia."],
      ["Dobra decyzja", "Zanim zaprosisz zwierzę do domu, zaplanuj również gorsze dni."],
    ],
  },
];

const signals = [
  { title: "Kot odchodzi", desc: "To może być prośba o dystans. Zatrzymaj rękę i pozwól mu zdecydować, czy chce wrócić." },
  { title: "Pies warczy", desc: "To ważna informacja, nie złośliwość. Przerwij kontakt i poproś dorosłego o pomoc." },
  { title: "Dziecko chce się bawić", desc: "Zabawę zaczyna się wtedy, kiedy zwierzę jest gotowe — nie wtedy, kiedy człowiek ma ochotę." },
];

export default function LifeTogether() {
  const [activeLesson, setActiveLesson] = useState("someone");
  const [activeSignal, setActiveSignal] = useState(0);
  const lesson = lessons.find((item) => item.id === activeLesson) || lessons[0];

  return <div className="life-together">
    <section className="life-hero">
      <SafeImage src="/wspolne-zycie/wspolne-zycie-hero.png" alt="Człowiek siedzi spokojnie obok kota w domu" />
      <div className="life-hero-copy">
        <span className="section-label">EDUKACJA PRZED ADOPCJĄ</span>
        <h1>Wspólne<br /><em>życie.</em></h1>
        <p>Nie uczymy, jak mieć zwierzę. Uczymy, jak żyć z kimś, kto nie mówi naszym językiem.</p>
        <a className="button" href="#lekcje">Wejdź do środka <ArrowRight size={19} /></a>
      </div>
      <div className="life-hero-note"><span>01</span><p>Zacznij od zmiany perspektywy.</p></div>
    </section>

    <PerspectiveExperience />

    <section id="prawa-i-granice" className="life-intro section">
      <div><span className="section-label">ZANIM POWIESZ „TAK”</span><h2>Zwierzę nie pojawia się w naszym życiu po to, żeby <em>pasować do wszystkiego.</em></h2></div>
      <p>Zaproszenie zwierzęcia do domu to nie zakup, nagroda ani spontaniczny prezent. To relacja, kompromisy i odpowiedzialność za istotę, która jest zależna od naszych decyzji.</p>
    </section>

    <section id="lekcje" className="life-lessons section">
      <span id="codziennosc" className="section-anchor" aria-hidden="true" />
      <div className="section-heading"><div><span className="section-label">TRZY RZECZY, OD KTÓRYCH WARTO ZACZĄĆ</span><h2>Najpierw <em>zrozumieć.</em></h2></div><p>Przewiń, wybierz temat i sprawdź, co naprawdę oznacza życie ze zwierzęciem.</p></div>
      <div className="lesson-layout">
        <div className="lesson-tabs">{lessons.map((item) => <button className={item.id === activeLesson ? "active" : ""} key={item.id} onClick={() => setActiveLesson(item.id)}><span>{item.number}</span><strong>{item.title}</strong><ArrowRight size={18} /></button>)}</div>
        <article className="lesson-panel"><span className="section-label">{lesson.eyebrow}</span><h3>{lesson.title}</h3><p className="lesson-intro">{lesson.intro}</p><div className="lesson-points">{lesson.points.map(([label, text]) => <div key={label + text}><span>{label}</span><p>{text}</p></div>)}</div></article>
      </div>
    </section>

    <section id="pies-czy-kot" className="life-species">
      <div className="life-species-image"><SafeImage src="/wspolne-zycie/codziennosc-ze-zwierzeciem.png" alt="Człowiek organizuje codzienność z kotem i psem" /></div>
      <div className="life-species-copy"><span className="section-label">DWA JĘZYKI. JEDNA RELACJA.</span><h2>Jak myśli pies,<br />a jak <em>kot?</em></h2><p>Nie każdy sygnał oznacza to samo. Dobra opieka zaczyna się od obserwacji, a nie od zgadywania.</p><div className="signal-tabs">{signals.map((signal, index) => <button className={activeSignal === index ? "active" : ""} key={signal.title} onClick={() => setActiveSignal(index)}><span>{String(index + 1).padStart(2, "0")}</span>{signal.title}<ChevronDown size={16} /></button>)}</div><div className="signal-answer"><Sparkles size={18} /><p>{signals[activeSignal].desc}</p></div></div>
    </section>

    <section id="dla-dzieci" className="life-children section">
      <div className="children-image"><SafeImage src="/wspolne-zycie/dziecko-i-zwierze.png" alt="Dziecko siedzi spokojnie obok psa i uczy się szacunku do zwierzęcia" /><span>MODUŁ DLA DZIECI</span></div>
      <div className="children-copy"><span className="section-label">DLA NAJMŁODSZYCH</span><h2>Zwierzę nie jest <em>zabawką.</em></h2><p>Dziecko może znudzić się prezentem. Zwierzę nie może znudzić się człowiekiem.</p><div className="children-rules"><div><Check size={18} /><span>Zabawka czeka, aż ją wybierzesz. Zwierzę może chcieć odpocząć.</span></div><div><Check size={18} /><span>Zabawka nie boi się hałasu. Zwierzę może się przestraszyć.</span></div><div><Check size={18} /><span>Zabawka nie musi Ci ufać. Zwierzę potrzebuje czasu.</span></div></div><a className="text-link" href="#zasady-dla-dzieci">Poznaj zasady dobrego opiekuna <ArrowRight size={17} /></a></div>
    </section>

    <section id="zasady-dla-dzieci" className="life-kids section"><div className="section-heading"><div><span className="section-label">CZY TO JEST DOBRA ZABAWA?</span><h2>Najpierw <em>słuchaj.</em></h2></div><p>Trzy proste zasady, które dziecko może zapamiętać.</p></div><div className="kids-grid"><div><span>01</span><h3>Patrz</h3><p>Zauważ, czy zwierzę jest spokojne, czy próbuje odejść.</p></div><div><span>02</span><h3>Zatrzymaj się</h3><p>Kiedy zwierzę odchodzi albo warczy, daj mu przestrzeń.</p></div><div><span>03</span><h3>Zawołaj dorosłego</h3><p>Opieka nad zwierzęciem zawsze jest wspólną odpowiedzialnością.</p></div></div></section>

    <section className="life-cta"><div><Shield size={22} /><span>ODPOWIEDZIALNA ADOPCJA</span></div><h2>Nie musisz wiedzieć wszystkiego.<br /><em>Ważne, żeby chcieć się nauczyć.</em></h2><a className="button light" href="/adoptuj">Przejdź do adopcji <Heart size={18} /></a></section>
  </div>;
}
