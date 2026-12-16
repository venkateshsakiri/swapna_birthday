// Photos live in public/images and are named swapna-1.jpg, swapna-2.jpg, and so on.
// To add more: copy the next numbered .jpg files there, then increase PHOTO_COUNT.
export const PHOTO_COUNT = 13;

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
