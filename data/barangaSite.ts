import type { PropertyGalleryImage } from '@/types/property';

export const BARANGA_AREA = 'Baranga area';

const areaQuery = `location=${encodeURIComponent(BARANGA_AREA)}`;
export const BARANGA_VISIT_HREF = `/contact?interest=Baranga%20site%20visit&${areaQuery}`;
export const BARANGA_DIRECTIONS_HREF = `/contact?interest=Directions%20to%20the%20Baranga%20site&${areaQuery}`;

export const BARANGA_PHOTOS = {
  arrival: {
    src: '/images/baranga/site-arrival.webp',
    alt: 'Unpaved approach road with light poles and low brick edging beside open plots',
    caption: 'View along the approach road',
  },
  edges: {
    src: '/images/baranga/plot-edges.webp',
    alt: 'Grassy plots edged with low red-and-white brickwork beside a dirt lane',
    caption: 'Plot edges',
  },
  approach: {
    src: '/images/baranga/site-approach.webp',
    alt: 'Straight view along the dirt road between brick-edged plots',
    caption: 'Site approach',
  },
  plots: {
    src: '/images/baranga/road-and-plots.webp',
    alt: 'Roadside view with grassy plots and a row of light poles',
    caption: 'Road and adjoining plots',
  },
  roadside: {
    src: '/images/baranga/roadside-view.webp',
    alt: 'Wide view of the unpaved road, low brick edges and open land',
    caption: 'Wide roadside view',
  },
} satisfies Record<string, PropertyGalleryImage>;
