import "./globals.css";
import Navbar from "@/components/global/Navbar";
import Footer from "@/components/global/Footer";
import { ClientProviders } from "@/components/global/ClientProviders";
import { Playfair_Display, Lato } from 'next/font/google';

import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'UNIQUE T. | Premium Oversized Streetwear',
  description: 'Redefining street fashion with premium quality oversized tees and hoodies. Crafted for the unique expression of you. Manufactured in India.',
  keywords: 'oversized tees, streetwear, premium cotton, hoodies, fashion india, unique t',
  authors: [{ name: 'Unique T.' }],
  viewport: 'width=device-width, initial-scale=1',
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

const playfair = Playfair_Display({
  subsets: ['latin'],
  variable: '--font-heading',
  weight: ['400', '700', '900'],
});

const lato = Lato({
  subsets: ['latin'],
  variable: '--font-body',
  weight: ['300', '400', '700'],
});

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${playfair.variable} ${lato.variable}`}>
      <body className="antialiased min-h-screen flex flex-col font-body bg-cream">
        <ClientProviders>
          <Navbar />
          <main className="flex-grow">
            {children}
          </main>
          <Footer />
        </ClientProviders>
      </body>
    </html>
  );
}
