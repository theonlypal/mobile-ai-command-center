import type { Metadata, Viewport } from 'next';
import '../styles/globals.css';
import { Inter } from 'next/font/google';
import { Providers } from '@/components/Providers';
import { BottomNav } from '@/components/BottomNav';
import { ServiceWorkerRegister } from '@/components/ServiceWorkerRegister';

const inter = Inter({ subsets: ['latin'] });

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  viewportFit: 'cover',
  themeColor: '#0f766e',
};

export const metadata: Metadata = {
  title: 'Mobile AI Command Center',
  description: 'Capture, summarize, and organize AI-powered workflows on mobile.',
  manifest: '/manifest.json',
  appleWebApp: {
    capable: true,
    title: 'Command Center',
    statusBarStyle: 'default',
  },
  icons: {
    icon: '/icon.svg',
    apple: '/icon.svg',
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <meta name="mobile-web-app-capable" content="yes" />
        <meta name="apple-mobile-web-app-capable" content="yes" />
        <meta name="apple-mobile-web-app-title" content="Command Center" />
      </head>
      <body className={`${inter.className} bg-slate-50 text-slate-900`}>
        <ServiceWorkerRegister />
        <Providers>
          <div className="mx-auto flex min-h-screen max-w-xl flex-col pb-24">
            {children}
          </div>
          <BottomNav />
        </Providers>
      </body>
    </html>
  );
}
