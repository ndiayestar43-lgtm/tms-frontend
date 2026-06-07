import type { Metadata } from 'next';
import { Inter, Sora } from 'next/font/google';
import './globals.css';

const inter = Inter({ subsets: ['latin'], variable: '--font-inter', display: 'swap' });
const sora = Sora({ subsets: ['latin'], variable: '--font-sora', display: 'swap' });

export const metadata: Metadata = {
  title: { default: 'TMS Connect', template: '%s | TMS Connect' },
  description: 'Plateforme officielle de Touba Mbacké Santé — Gestion des adhésions membres.',
  keywords: ['TMS', 'Touba Mbacké Santé', 'adhésion', 'cotisation', 'Sénégal'],
  authors: [{ name: 'Touba Mbacké Santé' }],
  metadataBase: new URL(process.env.NEXT_PUBLIC_APP_URL || 'https://membre.tms.sn'),
  openGraph: {
    type: 'website',
    locale: 'fr_SN',
    title: 'TMS Connect',
    description: 'Gérez votre adhésion à Touba Mbacké Santé.',
    siteName: 'TMS Connect',
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="fr" suppressHydrationWarning>
      <body className={`${inter.variable} ${sora.variable} antialiased`}>
        {children}
      </body>
    </html>
  );
}
