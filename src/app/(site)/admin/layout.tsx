import type { Metadata, Viewport } from 'next';
import AdminLayoutClient from './AdminLayoutClient';

/**
 * Server wrapper for the admin portal, so the portal can carry its own
 * metadata (a client component cannot export `metadata`). The portal itself
 * is AdminLayoutClient, unchanged.
 *
 * Before this, every admin page inherited the homepage's title, description
 * and canonical URL — which is also why admin page views in GA showed up as
 * the homepage title (docs/perf/perf-report.md §1.6.3). robots.txt already
 * disallows /admin/; the noindex here covers a crawler that reaches a page
 * anyway, and the canonical is removed rather than pointing at the homepage.
 */
export const metadata: Metadata = {
    title: { absolute: 'Admin | Gulf Trip Service' },
    description: 'Gulf Trip Service admin portal.',
    robots: { index: false, follow: false, nocache: true, googleBot: { index: false, follow: false } },
    alternates: { canonical: null },
    // The installable "GTS Admin" app (Dec 2026). Its own manifest, scoped
    // to /admin/, replaces the public site's for admin pages only; the
    // public manifest and every public page are unchanged.
    manifest: '/admin-manifest.webmanifest',
    applicationName: 'GTS Admin',
    appleWebApp: { capable: true, title: 'GTS Admin', statusBarStyle: 'black-translucent' },
    icons: {
        icon: [{ url: '/icons/admin-192.png', sizes: '192x192', type: 'image/png' }],
        apple: [{ url: '/icons/admin-apple-180.png', sizes: '180x180' }],
    },
};

export const viewport: Viewport = {
    themeColor: '#0B1A26',
    viewportFit: 'cover',
};

export default function AdminLayout({ children }: { children: React.ReactNode }) {
    return <AdminLayoutClient>{children}</AdminLayoutClient>;
}
