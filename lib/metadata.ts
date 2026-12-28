import type { Metadata } from 'next';

/** Search listing and link preview for one page. `image` is a 1200 by 630 file in public/. */
export function pageMetadata(path: string, title: string, description: string, image: string): Metadata {
  const images = [{ url: image, width: 1200, height: 630, alt: title }];

  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: { type: 'website', url: path, siteName: 'RoseraOps', title, description, images },
    twitter: { card: 'summary_large_image', title, description, images },
  };
}
