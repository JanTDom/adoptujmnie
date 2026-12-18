import type { Metadata } from "next";
import { Shell } from "../components/SiteChrome";
import LifeTogether from "../components/LifeTogether";

export const metadata: Metadata = {
  title: "Wspólne życie — edukacja przed adopcją",
  description: "Dowiedz się, jak żyć ze zwierzęciem z szacunkiem, cierpliwością i odpowiedzialnością.",
  alternates: { canonical: "/wspolne-zycie" },
};

export default function LifeTogetherPage() {
  return <Shell><LifeTogether /></Shell>;
}
