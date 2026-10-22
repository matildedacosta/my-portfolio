import type { MetadataRoute } from 'next';

// Lets phones save the site to the home screen with the Digital Casa keys icon.
export default function manifest(): MetadataRoute.Manifest {
  return {
    name: 'Digital Casa',
    short_name: 'Digital Casa',
    description:
      'Marketing websites, portfolios and landing pages by Matilde da Costa, freelance web developer in Lisbon.',
    start_url: '/',
    display: 'browser',
    background_color: '#FDFDFD',
    theme_color: '#855866',
    icons: [
      { src: '/icon-192.png', sizes: '192x192', type: 'image/png' },
      { src: '/icon-512.png', sizes: '512x512', type: 'image/png' },
    ],
  };
}
