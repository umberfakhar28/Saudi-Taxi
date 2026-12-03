import type { Metadata, Viewport } from "next";
import { siteMetadata, siteViewport, fontClassName, SiteSchemas, SiteTracking, SiteAgentTools } from "../rootShared";
import "../globals.css";

/*
 * Root layout for every page under /ar (route group "(ar)"; the folder is
 * not part of the URL). Served as <html lang="ar" dir="rtl"> so the
 * document itself is Arabic, not only a <div> inside an English one
 * (Search Console, Part 2, Dec 2026). The Arabic header, footer and
 * WhatsApp button come from src/app/(ar)/ar/layout.tsx as before; the
 * English chrome (PublicLayout) is not used here. Shared pieces are in
 * src/app/rootShared.tsx.
 */

export const metadata: Metadata = siteMetadata;

export const viewport: Viewport = siteViewport;

export default function ArabicRootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ar" dir="rtl" className={fontClassName}>
      <head>
        <SiteSchemas />
      </head>
      <body>
        <SiteTracking />
        {children}
        <SiteAgentTools />
      </body>
    </html>
  );
}
