import type { Metadata } from 'next';

const images = [
  { url: '/og.png', width: 1200, height: 630, alt: 'Know what is holding up your job, and who to call.' },
];

export function pageMetadata(path: string, title: string, description: string): Metadata {
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: { type: 'website', url: path, siteName: 'RoseraOps', title, description, images },
    twitter: { card: 'summary_large_image', title, description, images },
  };
}
