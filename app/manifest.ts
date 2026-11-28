import type { MetadataRoute } from 'next';
import { site } from '@/lib/site';

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: site.name,
    short_name: 'DDW',
    description: site.description,
    start_url: '/',
    display: 'browser',
    background_color: '#FBFBFA',
    theme_color: '#FBFBFA',
    icons: [{ src: '/icon.svg', sizes: 'any', type: 'image/svg+xml' }],
  };
}
