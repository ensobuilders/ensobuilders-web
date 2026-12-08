import type { ImageMetadata } from 'astro';
import kitchen from '../assets/kitchen.jpg';
import bathroom from '../assets/bathroom.jpg';
import living from '../assets/living-reading.jpg';
import pool from '../assets/pool-terrace.jpg';
import hero from '../assets/hero-living.jpg';
import winter from '../assets/winter-comfort.jpg';
import terrace from '../assets/terrace-dining.jpg';
import villa from '../assets/villa-exterior.jpg';

/** Visualisations per service slug (all AI-generated renders: always captioned "Visualisation"). */
export const servicePhoto: Record<string, ImageMetadata> = {
  'home-renovation': living,
  'kitchen-renovation': kitchen,
  'bathroom-renovation': bathroom,
  'apartment-renovation': hero,
  'villa-renovation': villa,
  'year-round-comfort': winter,
  'outdoor-living': terrace,
};
export const areaPhotos: ImageMetadata[] = [villa, kitchen, pool, bathroom, terrace];
export { winter, pool, villa };
