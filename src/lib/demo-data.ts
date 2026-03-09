import { Service, Transformation, Salon, Review } from "./types";
import {
  seedSalon,
  seedServices,
  seedTransformations,
  seedReviews,
  seedGalleryImages,
  seedInstagramPosts,
} from "./seed-data";

export type { Review };

export const demoSalon: Salon = seedSalon;
export const demoServices: Service[] = seedServices;
export const demoTransformations: Transformation[] = seedTransformations;
export const demoReviews: Review[] = seedReviews;
export const demoGalleryImages: { id: string; url: string; caption: string }[] = seedGalleryImages;
export const demoInstagramPosts: { id: string; image: string; likes: number }[] = seedInstagramPosts;
