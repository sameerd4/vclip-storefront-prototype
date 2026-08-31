export const FALLBACK_STOREFRONT = {
  schemaVersion: 1,
  brand: {
    name: 'VClip',
    eyebrow: 'Independent aerial archive · Bay Area',
    headline: 'Finish the project.',
    subhead: 'Cinematic Bay Area aerial footage, selected by hand and prepared for real creative work.',
    contactEmail: '',
    inquiryEndpoint: ''
  },
  collections: [
    {
      id: 'sf',
      slug: 'san-francisco',
      title: 'San Francisco',
      eyebrow: 'The city collection',
      statement: 'Warm waterfronts, downtown geometry, skyline depth, and the light that makes San Francisco look impossible.',
      countLabel: '37 canonical masters in the current catalog',
      scopeLabel: 'SF only',
      accent: 'sun',
      images: [
        { src: 'assets/sf-sunbeam.webp', alt: 'Warm San Francisco skyline and bay light', position: '52% 58%' },
        { src: 'assets/sf-waterfront.webp', alt: 'San Francisco waterfront from the air', position: '50% 58%' },
        { src: 'assets/sf-towers.webp', alt: 'San Francisco downtown towers', position: '50% 58%' },
        { src: 'assets/sf-wide.webp', alt: 'Wide San Francisco skyline aerial', position: '50% 58%' }
      ],
      proof: ['4K masters', 'Landscape + vertical', 'Human-selected', 'Commercial licensing'],
      featuredLabel: 'Mission Bay · Downtown · Waterfront',
      clips: [
        { id: 'preview-sf-01', title: 'Mission Bay warm light', area: 'Mission Bay', daypart: 'Evening', orientation: 'Landscape', duration: '0:08', image: 'assets/sf-sunbeam.webp', position: '52% 58%' },
        { id: 'preview-sf-02', title: 'Waterfront approach', area: 'Northeastern Waterfront', daypart: 'Evening', orientation: 'Landscape', duration: '0:07', image: 'assets/sf-waterfront.webp', position: '50% 58%' },
        { id: 'preview-sf-03', title: 'Downtown geometry', area: 'Downtown', daypart: 'Afternoon', orientation: 'Vertical', duration: '0:06', image: 'assets/sf-towers.webp', position: '50% 50%' },
        { id: 'preview-sf-04', title: 'City-wide establishing', area: 'San Francisco', daypart: 'Blue Hour', orientation: 'Landscape', duration: '0:09', image: 'assets/sf-wide.webp', position: '50% 56%' },
        { id: 'preview-sf-05', title: 'Bay edge and towers', area: 'Rincon Hill', daypart: 'Evening', orientation: 'Landscape', duration: '0:07', image: 'assets/sf-waterfront.webp', position: '55% 52%' },
        { id: 'preview-sf-06', title: 'Warm skyline compression', area: 'Downtown', daypart: 'Evening', orientation: 'Vertical', duration: '0:05', image: 'assets/sf-sunbeam.webp', position: '61% 48%' }
      ]
    },
    {
      id: 'bay',
      slug: 'bay-area',
      title: 'Bay Area',
      eyebrow: 'The regional collection',
      statement: 'A wider visual vocabulary: coast, city, hills, water, neighborhoods, and the connective tissue around the Bay.',
      countLabel: 'A broader regional catalog',
      scopeLabel: 'SF + greater Bay Area',
      accent: 'coast',
      images: [
        { src: 'assets/sf-wide.webp', alt: 'Wide aerial view across the Bay Area', position: '50% 57%' },
        { src: 'assets/sf-sunbeam.webp', alt: 'Late-day Bay Area aerial light', position: '60% 50%' },
        { src: 'assets/sf-waterfront.webp', alt: 'Bay shoreline aerial', position: '50% 57%' },
        { src: 'assets/sf-towers.webp', alt: 'Urban Bay Area architecture', position: '50% 62%' }
      ],
      proof: ['Coast + city', 'Multiple dayparts', '4K masters', 'Custom shoots available'],
      featuredLabel: 'Half Moon Bay · East Bay · South Bay · Santa Cruz',
      clips: [
        { id: 'preview-bay-01', title: 'Coastal establishing', area: 'Coast', daypart: 'Afternoon', orientation: 'Landscape', duration: '0:08', image: 'assets/sf-waterfront.webp', position: '45% 55%' },
        { id: 'preview-bay-02', title: 'Bay-facing city', area: 'East Bay', daypart: 'Blue Hour', orientation: 'Landscape', duration: '0:07', image: 'assets/sf-wide.webp', position: '50% 55%' },
        { id: 'preview-bay-03', title: 'Regional urban detail', area: 'South Bay', daypart: 'Evening', orientation: 'Vertical', duration: '0:06', image: 'assets/sf-towers.webp', position: '50% 55%' },
        { id: 'preview-bay-04', title: 'Warm regional light', area: 'Bay Area', daypart: 'Evening', orientation: 'Landscape', duration: '0:09', image: 'assets/sf-sunbeam.webp', position: '50% 56%' },
        { id: 'preview-bay-05', title: 'Water and skyline', area: 'Bay Area', daypart: 'Evening', orientation: 'Landscape', duration: '0:07', image: 'assets/sf-waterfront.webp', position: '52% 50%' },
        { id: 'preview-bay-06', title: 'Regional establishing', area: 'Bay Area', daypart: 'Morning', orientation: 'Vertical', duration: '0:06', image: 'assets/sf-wide.webp', position: '58% 52%' }
      ]
    }
  ]
};

export function normalizeStorefront(payload) {
  if (!payload || typeof payload !== 'object') throw new Error('Storefront catalog must be an object.');
  const collections = Array.isArray(payload.collections) ? payload.collections : [];
  if (!collections.length) throw new Error('Storefront catalog must include at least one collection.');
  const seen = new Set();
  const normalized = collections.map((collection) => {
    const slug = String(collection.slug || '').trim();
    if (!slug) throw new Error('Every collection requires a slug.');
    if (seen.has(slug)) throw new Error(`Duplicate collection slug: ${slug}`);
    seen.add(slug);
    const images = Array.isArray(collection.images) ? collection.images.filter((image) => image?.src) : [];
    if (images.length < 3) throw new Error(`Collection ${slug} needs at least three presentation images.`);
    const clips = Array.isArray(collection.clips) ? collection.clips : [];
    return {
      ...collection,
      slug,
      title: String(collection.title || slug),
      images,
      clips: clips.map((clip, index) => ({
        id: String(clip.id || `${slug}-${index + 1}`),
        title: String(clip.title || `Clip ${index + 1}`),
        area: String(clip.area || collection.title || ''),
        daypart: String(clip.daypart || 'Any light'),
        orientation: String(clip.orientation || 'Landscape'),
        duration: String(clip.duration || ''),
        image: String(clip.image || images[index % images.length].src),
        position: String(clip.position || '50% 50%'),
        previewUrl: clip.previewUrl ? String(clip.previewUrl) : '',
        posterUrl: clip.posterUrl ? String(clip.posterUrl) : ''
      }))
    };
  });
  return {
    schemaVersion: Number(payload.schemaVersion || 1),
    brand: { ...FALLBACK_STOREFRONT.brand, ...(payload.brand || {}) },
    collections: normalized
  };
}

export async function loadStorefront(url = 'data/storefront.json') {
  try {
    const response = await fetch(url, { cache: 'no-store' });
    if (!response.ok) throw new Error(`Catalog request failed (${response.status}).`);
    return { catalog: normalizeStorefront(await response.json()), source: 'data' };
  } catch (error) {
    console.warn('VClip storefront is using bundled fallback data.', error);
    return { catalog: normalizeStorefront(FALLBACK_STOREFRONT), source: 'fallback', error };
  }
}
