"use client";

import { useState } from "react";
import { ArrowRight, Check, Clock3, Eye, Heart, Sparkles } from "lucide-react";

const scenes = [
  {
    time: "07:00",
    title: "Poranek",
    human: "Muszę szybko wyjść. Dzisiaj naprawdę nie mam czasu.",
    animal: "Nie wiem, dlaczego dzisiaj wszystko dzieje się szybciej. Potrzebuję spokojnego początku dnia.",
    question: "Co robisz, kiedy poranek nie idzie zgodnie z planem?",
    choices: ["Przyspieszam wszystko", "Zostawiam czas na potrzeby zwierzęcia", "Odkładam to na później"],
    answer: "Opieka nie może zależeć wyłącznie od tego, czy mamy dobry poranek. Rutyna daje zwierzęciu bezpieczeństwo, a Tobie pomaga realnie zaplanować dzień.",
  },
  {
    time: "12:30",
    title: "Samotność",
    human: "Jestem w pracy. W domu czeka na mnie jeszcze mnóstwo rzeczy.",
    animal: "Mój człowiek wyszedł. Nie wiem, kiedy wróci, ale mój dzień nadal trwa.",
    question: "Co warto sprawdzić przed adopcją?",
    choices: ["Tylko czy zwierzę lubi zostawać samo", "Jak zorganizuję opiekę w trudne dni", "Czy poradzi sobie bez przygotowania"],
    answer: "Ważny jest plan na pracę, wyjazdy, chorobę i sytuacje, w których nie możesz wrócić do domu. Odpowiedzialność zaczyna się przed adopcją.",
  },
  {
    time: "18:00",
    title: "Granice",
    human: "Dziecko chce się bawić. Kot właśnie odchodzi.",
    animal: "Lubię być blisko, ale teraz potrzebuję spokoju. Odejście to moja wiadomość.",
    question: "Jak uczysz dziecko kontaktu ze zwierzęciem?",
    choices: ["Zwierzę musi wytrzymać", "Dziecko obserwuje i czeka na zaproszenie", "Pozwalam dotykać, kiedy tylko chce"],
    answer: "Dziecko może pomagać, ale dorosły odpowiada za bezpieczeństwo obu stron. Zwierzę ma prawo odejść, odmówić dotyku i odpocząć.",
  },
  {
    time: "23:00",
    title: "Zostajesz",
    human: "Jestem zmęczony. To nie był łatwy dzień.",
    animal: "Nie rozumiem Twojego dnia, ale wiem, że jesteś moim człowiekiem.",
    question: "Co naprawdę oznacza decyzja o adopcji?",
    choices: ["Że wszystko będzie piękne", "Że zostaję także wtedy, gdy jest trudno", "Że zwierzę dopasuje się do mnie"],
    answer: "Adopcja nie obiecuje idealnych dni. Obiecuje relację, w której odpowiedzialność nie kończy się wtedy, kiedy kończy się zachwyt.",
  },
];

const lifeChecks = [
  ["Mam czas", "Nie tylko dzisiaj, ale także w zwykły, trudny i bardzo zajęty dzień."],
  ["Mam plan", "Wiem, kto pomoże podczas choroby, wyjazdu albo nagłej zmiany."],
  ["Mam przestrzeń", "W moim domu da się przygotować bezpieczne miejsce i uszanować granice."],
  ["Mam gotowość", "Wiem, że zwierzę może nie być takie, jak wyobrażałem sobie na początku."],
];

export default function PerspectiveExperience() {
  const [sceneIndex, setSceneIndex] = useState(0);
  const [perspective, setPerspective] = useState<"me" | "animal">("me");
  const [choice, setChoice] = useState<number | null>(null);
  const [lifeCheck, setLifeCheck] = useState<number | null>(null);
  const scene = scenes[sceneIndex];

  const selectScene = (index: number) => {
    setSceneIndex(index);
    setChoice(null);
  };

  return <section id="zmien-perspektywe" className="perspective-experience">
    <div className="perspective-top section">
      <div className="perspective-heading"><span className="section-label">DOŚWIADCZENIE: 60 SEKUND</span><h2>Zmień <em>perspektywę.</em></h2><p>Nie odpowiadaj, jakim zwierzęciem jesteś. Zobacz, jak wygląda dzień, kiedy w Twoim domu mieszka ktoś, kto nie mówi Twoim językiem.</p></div>
      <div className="perspective-switch" role="group" aria-label="Wybierz perspektywę"><button className={perspective === "me" ? "active" : ""} onClick={() => setPerspective("me")}><Eye size={16} />Ja widzę</button><button className={perspective === "animal" ? "active" : ""} onClick={() => setPerspective("animal")}><Heart size={16} />Zwierzę może czuć</button></div>
    </div>

    <div className="perspective-stage">
      <div className="perspective-stage-inner">
        <div className="perspective-timeline" aria-label="Pory dnia">{scenes.map((item, index) => <button key={item.time} className={index === sceneIndex ? "active" : ""} onClick={() => selectScene(index)}><span>{item.time}</span><small>{item.title}</small></button>)}</div>
        <div className="perspective-card"><div className="perspective-card-meta"><Clock3 size={17} /><span>{scene.time} / {scene.title}</span></div><p className="perspective-quote">„{perspective === "me" ? scene.human : scene.animal}”</p><div className="perspective-prompt"><span>{scene.question}</span><div className="perspective-choices">{scene.choices.map((item, index) => <button className={choice === index ? "selected" : ""} key={item} onClick={() => setChoice(index)}>{item}<ArrowRight size={17} /></button>)}</div></div>{choice !== null && <div className="perspective-answer"><Sparkles size={18} /><p>{scene.answer}</p></div>}</div>
      </div>
    </div>

    <div className="life-check section"><div className="life-check-heading"><span className="section-label">A TERAZ TWOJE ŻYCIE</span><h3>Czy masz przestrzeń<br /><em>na czyjeś potrzeby?</em></h3><p>To nie test. To kilka uczciwych pytań, które warto zadać sobie przed adopcją.</p></div><div className="life-check-list">{lifeChecks.map(([title, text], index) => <button key={title} className={lifeCheck === index ? "active" : ""} onClick={() => setLifeCheck(index)}><span>{String(index + 1).padStart(2, "0")}</span><div><strong>{title}</strong>{lifeCheck === index && <p>{text}</p>}</div><Check size={18} /></button>)}</div></div>
  </section>;
}
