import type { Metadata } from "next";
import { Geist } from "next/font/google";
import { Suspense } from "react";
import { AppShell } from "@/components/app-shell";
import { PageTransition } from "@/components/page-transition";
import { PromoBar } from "@/components/promo-bar";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { getSiteUrl } from "@/lib/site-url";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL(getSiteUrl()),
  title: {
    default: "MINTX — Streetwear & Sneakers | Argentina",
    template: "%s | MINTX",
  },
  description:
    "Sneakers y streetwear premium. Compras por WhatsApp con envío a todo Argentina.",
  openGraph: {
    type: "website",
    locale: "es_AR",
    siteName: "MINTX",
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="es-AR" className={`${geistSans.variable} h-full antialiased`}>
      <body className="min-h-full flex flex-col">
        <AppShell>
          <PromoBar />
          <SiteHeader />
          <main className="flex-1">
            <Suspense fallback={children}>
              <PageTransition>{children}</PageTransition>
            </Suspense>
          </main>
          <SiteFooter />
        </AppShell>
      </body>
    </html>
  );
}