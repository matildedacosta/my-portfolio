import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { HomePage } from '@/components/home/HomePage';
import { PAGES, PREVIEW_IMAGE, SITE_NAME, getPage } from '@/utils/data/pages';

type Props = { params: Promise<{ path?: string[] }> };

// Only the URLs listed in PAGES exist; anything else is a 404.
export const dynamicParams = false;

export function generateStaticParams() {
  return PAGES.map(({ path }) => ({ path: path.split('/').filter(Boolean) }));
}

async function pageFor(params: Props['params']) {
  const { path = [] } = await params;
  return getPage(`/${path.join('/')}`);
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const page = await pageFor(params);
  if (!page) return {};

  // The home page keeps the site-wide title and description from the root layout.
  if (!page.title) return { alternates: { canonical: page.path } };

  const fullTitle = `${page.title} · ${SITE_NAME}`;
  return {
    title: fullTitle,
    description: page.description,
    alternates: { canonical: page.path },
    openGraph: {
      type: 'website',
      locale: 'en_US',
      siteName: SITE_NAME,
      url: page.path,
      title: fullTitle,
      description: page.description,
      images: [PREVIEW_IMAGE],
    },
    twitter: {
      card: 'summary_large_image',
      title: fullTitle,
      description: page.description,
      images: [PREVIEW_IMAGE],
    },
  };
}

export default async function RoomPage({ params }: Props) {
  if (!(await pageFor(params))) notFound();
  return <HomePage />;
}
