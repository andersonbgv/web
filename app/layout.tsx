import './globals.css';
import { Geist_Mono, Poppins } from 'next/font/google';
import type { Metadata } from 'next';

const poppins = Poppins({
  subsets: ['latin'],
  weight: ['400', '600', '700'],
  variable: '--font-poppins',
  display: 'swap',
});

const geistMono = Geist_Mono({
  subsets: ['latin'],
  variable: '--font-geist-mono',
  display: 'swap',
});

export const metadata: Metadata = {
  title: 'Himnario GYD',
  description: 'Canta al Señor con más de 400 himnos, sin conexión a internet.',
  metadataBase: new URL('https://himnario-gyd.vercel.app'),
  openGraph: {
    title: 'Himnario GYD',
    description: 'Más de 400 himnos cristianos, Biblia Reina Valera, audio instrumental y más.',
    url: 'https://himnario-gyd.vercel.app',
    siteName: 'Himnario GYD',
    images: [
      {
        url: '/og-image.jpg',
        width: 1200,
        height: 630,
        alt: 'Himnario GYD App',
      },
    ],
    type: 'website',
  },
  themeColor: '#22c55e',
  icons: {
    icon: '/icono.png',
    apple: '/icono.png',
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="es" className="scroll-smooth">
      <body
        className={`${poppins.variable} ${geistMono.variable} antialiased bg-[var(--background)] text-[var(--foreground)]`}
      >
        {children}
      </body>
    </html>
  );
}
