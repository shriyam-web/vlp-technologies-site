import './globals.css';
import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import { Navigation } from '@/components/Navigation';
import { Footer } from '@/components/Footer';
import { SupportWidget } from '@/components/SupportWidget';
import { LeadCapturePopup } from '@/components/LeadCapturePopup';
import { seoConfig } from '@/lib/seoConfig';
import { getSiteGraphSchema } from '@/lib/schema';

const inter = Inter({ subsets: ['latin'] });

export const metadata: Metadata = {
  metadataBase: new URL(seoConfig.baseUrl),
  title: {
    default: 'VLP Technologies | Web & Mobile App Development in Noida & Delhi NCR',
    template: '%s',
  },
  description:
    'VLP Technologies is a web development and mobile app development company in Noida and Delhi NCR. We build SEO-optimized websites, MERN Stack apps, Next.js products, and React Native apps.',
  applicationName: seoConfig.brandName,
  keywords: seoConfig.keywords.primary.join(', '),
  authors: [{ name: seoConfig.brandName, url: seoConfig.baseUrl }],
  creator: seoConfig.brandName,
  publisher: seoConfig.brandName,
  category: 'Technology',
  referrer: 'origin-when-cross-origin',
  robots: {
    index: true,
    follow: true,
    nocache: false,
    googleBot: {
      index: true,
      follow: true,
      'max-image-preview': 'large',
      'max-snippet': -1,
      'max-video-preview': -1,
    },
  },
  icons: {
    icon: [
      { url: '/favicon.ico', sizes: 'any' },
      { url: '/favicon-16x16.png', sizes: '16x16', type: 'image/png' },
      { url: '/favicon-32x32.png', sizes: '32x32', type: 'image/png' },
      { url: '/favicon-48x48.png', sizes: '48x48', type: 'image/png' },
      { url: '/icon-192.png', sizes: '192x192', type: 'image/png' },
      { url: '/icon-512.png', sizes: '512x512', type: 'image/png' },
    ],
    apple: [{ url: '/apple-touch-icon.png', sizes: '180x180', type: 'image/png' }],
    shortcut: ['/favicon.ico'],
  },
  manifest: '/site.webmanifest',
  openGraph: {
    title: 'VLP Technologies | Web & Mobile App Development in Noida & Delhi NCR',
    description:
      'VLP Technologies builds SEO-optimized websites and mobile apps for businesses in Noida and Delhi NCR.',
    url: `${seoConfig.baseUrl}/`,
    siteName: seoConfig.brandName,
    type: 'website',
    locale: 'en_IN',
    images: [seoConfig.ogImage],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'VLP Technologies | Web & Mobile App Development',
    description:
      'SEO-optimized web development and mobile app development in Noida and Delhi NCR by VLP Technologies.',
    creator: '@vlptech',
    images: [seoConfig.ogImage.url],
  },
  alternates: {
    canonical: `${seoConfig.baseUrl}/`,
  },
  other: {
    'geo.region': 'IN-UP',
    'geo.placename': 'Noida',
    'geo.position': `${seoConfig.locations.primary.latitude};${seoConfig.locations.primary.longitude}`,
    ICBM: `${seoConfig.locations.primary.latitude}, ${seoConfig.locations.primary.longitude}`,
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const siteGraphSchema = getSiteGraphSchema();

  return (
    <html lang="en-IN">
      <head>
        <meta name="theme-color" content="#005192" />
        <meta name="apple-mobile-web-app-title" content="VLP Technologies" />
        <meta name="apple-mobile-web-app-capable" content="yes" />
        <meta name="mobile-web-app-capable" content="yes" />
        <meta name="apple-mobile-web-app-status-bar-style" content="black-translucent" />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(siteGraphSchema),
          }}
        />
      </head>
      <body className={inter.className}>
        <Navigation />
        <main className="min-h-screen">{children}</main>
        <Footer />
        <SupportWidget />
        <LeadCapturePopup />
      </body>
    </html>
  );
}
