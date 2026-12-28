import type { Metadata } from 'next';
import { Inter, Playfair_Display } from 'next/font/google';
import SideTabs from '@/components/SideTabs';
import { COMPANY } from '@/lib/constants';
import './globals.css';

const display = Playfair_Display({ subsets: ['latin'], display: 'swap', variable: '--font-display' });
const sans = Inter({ subsets: ['latin'], display: 'swap', variable: '--font-sans' });

export const metadata: Metadata = {
  metadataBase: new URL('https://roseraops.com'),
  authors: [{ name: 'RoseraOps' }],
  robots: { index: true, follow: true },
};

export const viewport = {
  themeColor: '#FAF7F0',
  width: 'device-width',
  initialScale: 1,
  viewportFit: 'cover',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${display.variable} ${sans.variable}`}>
      <body>
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:rounded-lg focus:bg-ink focus:px-4 focus:py-2 focus:font-semibold focus:text-white"
        >
          Skip to content
        </a>
        <SideTabs />
        <div className="lg:pl-60">
          {children}
          <footer className="wrap bg-ivory pb-24 pt-6 text-sm leading-relaxed text-muted lg:bg-transparent lg:pb-8">
            <p className="mb-2 text-base">
              Questions or ideas?{' '}
              <a href={`mailto:${COMPANY.email}`} className="font-semibold text-ink underline decoration-rose decoration-2 underline-offset-4">
                {COMPANY.email}
              </a>
            </p>
            <p className="max-w-xl">
              © {new Date().getFullYear()} RoseraOps. Companies, people and orders in the demo are made up. Product
              names belong to their owners, and RoseraOps is not affiliated with them.
            </p>
          </footer>
        </div>
      </body>
    </html>
  );
}
