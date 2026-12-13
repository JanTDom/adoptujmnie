import type { Metadata } from "next";
import "../src/style.css";
import { SITE_NAME, SITE_URL, DEFAULT_DESCRIPTION, absoluteUrl } from "../src/site";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: { default: "Adoptuj Mnie – Mały gest. Cały ich świat.", template: "%s | Adoptuj Mnie" },
  description: DEFAULT_DESCRIPTION,
  alternates: { canonical: "/" },
  icons: { icon: "/favicon.png" },
  openGraph: { type: "website", locale: "pl_PL", siteName: SITE_NAME, title: "Adoptuj Mnie – Mały gest. Cały ich świat.", description: DEFAULT_DESCRIPTION, url: SITE_URL, images: [{ url: absoluteUrl("/logo-web.png") }] },
  twitter: { card: "summary_large_image", title: "Adoptuj Mnie – Mały gest. Cały ich świat.", description: DEFAULT_DESCRIPTION, images: [absoluteUrl("/logo-web.png")] },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="pl"><body>{children}</body></html>;
}
