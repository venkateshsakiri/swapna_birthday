// Photos live in public/images and are named swapna-1.jpg, swapna-2.jpg, and so on.
// To add more: copy the next numbered .jpg files there, then increase PHOTO_COUNT.
export const PHOTO_COUNT = 29;

export const PHOTOS: string[] = Array.from(
  { length: PHOTO_COUNT },
  (_, index) => `/images/swapna-${index + 1}.jpg`,
);

/** Returns the photo at a zero-based position, reusing earlier photos when there are too few. */
export const getPhoto = (index: number): string => PHOTOS[index % PHOTOS.length];

/** Repeats the list in full until it holds at least `minimum` items (for wide marquee rows). */
export const repeatToFill = (items: string[], minimum: number): string[] => {
  if (items.length === 0) return [];
  const copies = Math.max(1, Math.ceil(minimum / items.length));
  return Array.from({ length: copies }, () => items).flat();
};

/**
 * Deals photos left to right into `columnCount` columns, keeping each photo's
 * original position so callers can still number them.
 */
export const distributeIntoColumns = (
  items: string[],
  columnCount: number,
): { src: string; index: number }[][] => {
  const columns = Array.from({ length: Math.max(1, columnCount) }, () => [] as { src: string; index: number }[]);
  items.forEach((src, index) => columns[index % columns.length].push({ src, index }));
  return columns;
};

// Small copies made by scripts/make-thumbnails.ps1, used where photos are shown small.
export const PHOTO_THUMBS: string[] = PHOTOS.map((photo) => photo.replace("/images/", "/images/thumbs/"));

/** Converts a small copy's address back to its full-size photo. */
export const toFullSize = (thumb: string): string => thumb.replace("/images/thumbs/", "/images/");
