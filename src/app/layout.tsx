import type { ReactNode } from "react";
import type { Metadata } from "next";
import { Albert_Sans, Literata, Saira } from "next/font/google";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteHeader } from "@/components/SiteHeader";
import "./globals.css";

const saira = Saira({ subsets: ["latin"], style: ["normal", "italic"], variable: "--font-saira" });
const albert = Albert_Sans({ subsets: ["latin"], variable: "--font-albert" });
const literata = Literata({ subsets: ["latin"], style: ["normal", "italic"], variable: "--font-literata", preload: false });

export const metadata: Metadata = {
  title: { default: "Pixblog - Demo", template: "%s | Pixblog" },
  description: "Noticias, reseñas y tecnología para quienes viven los videojuegos.",
};

// Runs before first paint so a returning reader never sees a flash of the other language or reading mode.
const restorePreferences = `try{const r=document.documentElement;if(localStorage.getItem("lang")==="en")r.lang="en";if(localStorage.getItem("reading")==="dark")r.dataset.reading="dark"}catch{}`;

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html
      lang="es"
      suppressHydrationWarning
      data-scroll-behavior="smooth"
      className={`${saira.variable} ${albert.variable} ${literata.variable}`}
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: restorePreferences }} />
      </head>
      {/* Browser extensions can add attributes to <body> before React loads. */}
      <body suppressHydrationWarning className="flex min-h-dvh flex-col antialiased">
        <SiteHeader />
        {children}
        <SiteFooter />
      </body>
    </html>
  );
}
