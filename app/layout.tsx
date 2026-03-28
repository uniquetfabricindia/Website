import "./globals.css";
import Navbar from "@/components/global/Navbar";
import Footer from "@/components/global/Footer";
import ThreadLines from "@/components/global/ThreadLines";
import { ClientProviders } from "@/components/global/ClientProviders";
import dynamic from "next/dynamic";
import { Roboto, Great_Vibes } from 'next/font/google';

import type { Metadata, Viewport } from 'next';

// Lazy load non-critical components for better performance
const ChatAssist = dynamic(() => import("@/components/global/ChatAssist"));

const FloatingParticles = dynamic(() => import("@/components/global/FloatingParticles"));
const ReplacementStatusBanner = dynamic(() => import("@/components/global/ReplacementStatusBanner"));



export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
};

export const metadata: Metadata = {
  title: 'UNIQUE T. | Premium Oversized Streetwear',
  description: 'Redefining street fashion with premium quality oversized tees and hoodies. Crafted for the unique expression of you. Manufactured in India.',
  keywords: 'oversized tees, streetwear, premium cotton, hoodies, fashion india, unique t',
  authors: [{ name: 'Unique T.' }],
  icons: {
    icon: '/logo/logo.png',
    shortcut: '/logo/logo.png',
    apple: '/logo/logo.png',
  },
  openGraph: {
    title: 'UNIQUE T. | Premium Streetwear',
    description: 'Exclusive oversized collection. Shop the latest drops.',
    url: 'https://uniquet.shop',
    siteName: 'Unique T.',
    images: [
      {
        url: 'https://uniquet.shop/og-image.jpg',
        width: 1200,
        height: 630,
      },
    ],
    locale: 'en_IN',
    type: 'website',
  },
};

const roboto = Roboto({
  subsets: ['latin'],
  variable: '--font-body',
  style: ['normal', 'italic'],
  weight: ['300', '400', '500', '700', '900'],
});

const greatVibes = Great_Vibes({
  subsets: ['latin'],
  variable: '--font-brand',
  weight: '400',
});

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${roboto.variable} ${greatVibes.variable}`}>
      <body className="antialiased min-h-screen flex flex-col font-body bg-cream font-normal text-base">
        <ClientProviders>
          <FloatingParticles />
          <ThreadLines />
          <Navbar />
          <main className="flex-grow">
            {children}
          </main>
          <ChatAssist />
          <ReplacementStatusBanner />
          <Footer />
        </ClientProviders>
      </body>
    </html>
  );
}
