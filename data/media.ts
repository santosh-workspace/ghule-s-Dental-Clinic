import type { ArtName } from "@/components/illustrations/DentalArt";

/**
 * Stock imagery from Pexels (free license). These are generic, decorative
 * dental photos representing the type of care provided — they are NOT photos of
 * this specific clinic. Replace with real clinic photography when available
 * (drop files in /public/images and swap the `src`). Each entry has an
 * illustration `fallback` so the UI never breaks if a remote image fails.
 */
export interface MediaImage {
  src: string;
  alt: string;
  credit: string;
  fallback: ArtName;
  caption?: string;
}

const pexels = (id: number, w = 1000) =>
  `https://images.pexels.com/photos/${id}/pexels-photo-${id}.jpeg?auto=compress&cs=tinysrgb&w=${w}`;

/** Technology / Safety & Standards section. */
export const techPhotos: MediaImage[] = [
  {
    src: pexels(30902075),
    alt: "Clean, modern dental treatment room",
    credit: "Photo: Duy Tân Đại học / Pexels",
    fallback: "shield",
  },
  {
    src: pexels(6812453),
    alt: "Modern dental chair and equipment",
    credit: "Photo: Pavel Danilyuk / Pexels",
    fallback: "tools",
  },
  {
    src: pexels(6528858),
    alt: "Dentist gently examining a patient",
    credit: "Photo: cottonbro studio / Pexels",
    fallback: "smile",
  },
];

/** Gallery section. */
export const galleryPhotos: MediaImage[] = [
  { src: pexels(30902075), alt: "Modern, tidy dental clinic room", credit: "Duy Tân Đại học / Pexels", fallback: "chair", caption: "Modern Clinic" },
  { src: pexels(6528858), alt: "Dentist caring for a patient", credit: "cottonbro studio / Pexels", fallback: "care", caption: "Gentle Care" },
  { src: pexels(6812453), alt: "Dental chair and equipment", credit: "Pavel Danilyuk / Pexels", fallback: "tools", caption: "Modern Equipment" },
  { src: pexels(20130737), alt: "Person with a healthy, bright smile", credit: "Boko Shots / Pexels", fallback: "smile", caption: "Healthy Smiles" },
  { src: pexels(7422519), alt: "Dental study models used for treatment planning", credit: "Emeric Kalil / Pexels", fallback: "shield", caption: "Careful Planning" },
];
