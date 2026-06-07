import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import './globals.css';
import { Toaster } from '../components/ui/toaster';

const inter = Inter({ subsets: ['latin'], variable: '--font-inter' });

export const metadata: Metadata = {
  title: { default: 'TMS Connect', template: '%s | TMS Connect' },
  description: 'Plateforme officielle de Touba Mbacké Santé - Gestion des adhésions et cotisations membres.',
  keywords: ['TMS', 'Touba Mbacké Santé', 'adhésion', 'cotisation', 'Sénégal'],
  authors: [{ name: 'Touba Mbacké Santé' }],
  creator: 'TMS Connect',
  metadataBase: new URL(process.env.NEXT_PUBLIC_APP_URL || 'https://membre.tms.sn'),
  openGraph: {
    type: 'website',
    locale: 'fr_SN',
    url: 'https://membre.tms.sn',
    title: 'TMS Connect - Touba Mbacké Santé',
    description: 'Gérez votre adhésion, payez votre cotisation et téléchargez votre carte membre.',
    siteName: 'TMS Connect',
  },
  icons: { icon: '/favicon.ico', apple: '/apple-touch-icon.png' },
  manifest: '/manifest.json',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="fr" suppressHydrationWarning>
      <body className={`${inter.variable} font-sans antialiased bg-slate-50 text-slate-900`}>
        {children}
        <Toaster />
      </body>
    </html>
  );
}
