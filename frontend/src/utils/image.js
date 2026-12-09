// Placeholder photos served as WebP (about a third of the JPEG size). Swap the
// host for the real image CDN once product media exists.
const HOST = "https://picsum.photos/seed";

export const placeholderImage = (seed, width, height) =>
  `${HOST}/${seed}/${width}/${height}.webp`;

// srcset for one image at several widths, keeping the same aspect ratio
// (`ratio` = height / width).
export const placeholderSrcSet = (seed, widths, ratio) =>
  widths
    .map((w) => `${placeholderImage(seed, w, Math.round(w * ratio))} ${w}w`)
    .join(", ");
