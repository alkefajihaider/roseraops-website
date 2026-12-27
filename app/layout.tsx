import type { Metadata } from 'next';
import { Schibsted_Grotesk } from 'next/font/google';
import { COMPANY } from '@/lib/constants';
import './globals.css';

const sans = Schibsted_Grotesk({
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-sans',
});

const title = 'RoseraOps | AI material and submittal tracking for contractors';
const images = [
  { url: '/og.png', width: 1200, height: 630, alt: 'Know what is holding up your job, and who to call.' },
];

export const metadata: Metadata = {
  metadataBase: new URL('https://roseraops.com'),
  title,
  description: COMPANY.pitch,
  authors: [{ name: 'RoseraOps' }],
  alternates: { canonical: '/' },
  openGraph: {
    type: 'website',
    url: '/',
    siteName: 'RoseraOps',
    title,
    description: COMPANY.pitch,
    images,
  },
  twitter: { card: 'summary_large_image', title, description: COMPANY.pitch, images },
  robots: { index: true, follow: true },
};

export const viewport = {
  themeColor: '#14473B',
  width: 'device-width',
  initialScale: 1,
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={sans.variable}>
      <body className="font-sans">{children}</body>
    </html>
  );
}
