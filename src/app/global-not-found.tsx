import type { Metadata } from "next";
import Link from "@/components/IntentLink";
import PublicLayout from "@/components/PublicLayout";
import Footer from "@/components/Footer";
import { headerNav } from "@/config/navigation";
import { siteMetadata, fontClassName, SiteSchemas, SiteTracking, SiteAgentTools } from "./rootShared";
import "./globals.css";

/*
 * 404 for URLs that match no route. With two root layouts ((site) and (ar))
 * there is no top-level layout for Next.js to wrap its default 404 in, so
 * without this file an unknown URL got a bare page with no header or footer.
 * This renders the English chrome around the same message Next.js shows,
 * as the site did before the split. Needs experimental.globalNotFound in
 * next.config.ts.
 */

export const metadata: Metadata = {
  ...siteMetadata,
  title: "404: This page could not be found.",
  robots: { index: false, follow: true },
};

export default function GlobalNotFound() {
  return (
    <html lang="en" className={fontClassName}>
      <head>
        <SiteSchemas />
      </head>
      <body>
        <SiteTracking />
        <PublicLayout nav={headerNav} footer={<Footer />}>
          <main className="section-lg" style={{ textAlign: "center", minHeight: "40vh" }}>
            <div className="container">
              <h1 style={{ fontSize: "var(--text-3xl)", marginBottom: "var(--space-3)" }}>404</h1>
              <p style={{ color: "var(--text-body)", marginBottom: "var(--space-6)" }}>This page could not be found.</p>
              <Link href="/" className="btn btn-primary">Go to the homepage</Link>
            </div>
          </main>
        </PublicLayout>
        <SiteAgentTools />
      </body>
    </html>
  );
}
