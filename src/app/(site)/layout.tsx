import type { Metadata, Viewport } from "next";
import PublicLayout from "@/components/PublicLayout";
import Footer from "@/components/Footer";
import { headerNav } from "@/config/navigation";
import { siteMetadata, siteViewport, fontClassName, SiteSchemas, SiteTracking, SiteAgentTools } from "../rootShared";
import "../globals.css";

/*
 * Root layout for the English site and /admin (route group "(site)"; the
 * folder is not part of the URL). Arabic pages have their own root layout
 * in src/app/(ar)/layout.tsx; see src/app/rootShared.tsx for what the two
 * share and why they are separate.
 */

export const metadata: Metadata = siteMetadata;

/** Browser chrome (Android address bar, PWA title bar) in the header navy. */
export const viewport: Viewport = siteViewport;

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={fontClassName}>
      <head>
        <SiteSchemas />
      </head>
      <body>
        <SiteTracking />
        <PublicLayout nav={headerNav} footer={<Footer />}>
          {children}
        </PublicLayout>
        <SiteAgentTools />
      </body>
    </html>
  );
}
