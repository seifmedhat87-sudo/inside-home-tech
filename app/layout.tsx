import type { Metadata, Viewport } from 'next';
import { Cairo, IBM_Plex_Sans_Arabic } from 'next/font/google';
import './globals.css';
import { Header } from '@/components/ui/Header';
import { Footer } from '@/components/ui/Footer';
import { site } from '@/data/site';

const cairo = Cairo({ subsets: ['arabic', 'latin'], variable: '--font-cairo', display: 'swap', weight: ['300', '400', '500', '600', '700', '800'] });
const plex = IBM_Plex_Sans_Arabic({ subsets: ['arabic', 'latin'], variable: '--font-plex', display: 'swap', weight: ['300', '400', '500', '600', '700'] });

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: `${site.nameAr} — ${site.taglineAr}`,
    template: `%s | ${site.nameAr}`,
  },
  description: site.descriptionAr,
  applicationName: site.nameAr,
  keywords: ['أجهزة كهربائية', 'ثلاجة', 'غسالة', 'مكيف', '3D', 'تفاعلي', 'صيانة', 'كيف يعمل'],
  authors: [{ name: site.nameAr }],
  openGraph: {
    type: 'website',
    locale: 'ar_EG',
    url: site.url,
    siteName: site.nameAr,
    title: `${site.nameAr} — ${site.taglineAr}`,
    description: site.descriptionAr,
    images: [{ url: '/og/cover.png', width: 1200, height: 630, alt: site.taglineAr }],
  },
  twitter: {
    card: 'summary_large_image',
    title: `${site.nameAr} — ${site.taglineAr}`,
    description: site.descriptionAr,
    images: ['/og/cover.png'],
  },
  alternates: { canonical: '/' },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = {
  themeColor: '#05070c',
  width: 'device-width',
  initialScale: 1,
  viewportFit: 'cover',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ar" dir="rtl" className={`${cairo.variable} ${plex.variable}`}>
      <body className="min-h-screen font-sans antialiased">
        <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:right-4 focus:top-4 focus:z-50 focus:rounded-full focus:bg-electric focus:px-4 focus:py-2 focus:text-white">
          تخطَّ إلى المحتوى
        </a>
        <Header />
        <main id="main">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
