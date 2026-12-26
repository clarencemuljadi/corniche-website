import type { ImageMetadata } from 'astro';
import type { PhotoKey } from '../i18n/id';

/** Every file in src/assets/photos, looked up by file name without its extension. */
const files = import.meta.glob<{ default: ImageMetadata }>('../assets/photos/*.jpg', {
  eager: true,
});

export function photo(key: PhotoKey): ImageMetadata {
  const file = files[`../assets/photos/${key}.jpg`];
  if (!file) throw new Error(`Missing photo: src/assets/photos/${key}.jpg`);
  return file.default;
}

type CollectionKey = 'dress' | 'blouse' | 'tunic' | 'skirt' | 'casual';

/**
 * Collection showcase, in display order.
 * Add `shopeeUrl` to an item once its product link is confirmed and a link appears under it.
 */
export const collections: { key: CollectionKey; photo: PhotoKey; shopeeUrl?: string }[] = [
  { key: 'dress', photo: 'striped-dress-front' },
  { key: 'blouse', photo: 'plaid-blouse-front' },
  { key: 'tunic', photo: 'plaid-tunic-front' },
  { key: 'skirt', photo: 'plaid-skirt-pose' },
  { key: 'casual', photo: 'sweatshirt-denim-walk' },
];

export const lookbook: { photo: PhotoKey; shape: 'square' | 'portrait' }[] = [
  { photo: 'striped-dress-open', shape: 'square' },
  { photo: 'plaid-tunic-hair', shape: 'portrait' },
  { photo: 'plaid-skirt-side', shape: 'portrait' },
  { photo: 'sweatshirt-denim-front', shape: 'square' },
  { photo: 'plaid-blouse-turn', shape: 'portrait' },
  { photo: 'striped-dress-side', shape: 'portrait' },
  { photo: 'plaid-tunic-side', shape: 'square' },
];

export const social: PhotoKey[] = [
  'plaid-skirt-turn',
  'plaid-tunic-pose',
  'plaid-blouse-profile',
  'sweatshirt-denim-side',
];
