import { Service, Transformation, Salon } from "./types";

/**
 * TEMPLATE VIDE - Données par défaut pour un nouveau salon.
 * Pour remplir avec des données démo, voir seed-data.ts
 */

export const demoSalon: Salon = {
  id: "",
  slug: "",
  name: "Nom du Salon",
  whatsapp: "",
  phone: "",
  google_calendar: "",
  instagram: "",
  colors: { primary: "#8B4513", secondary: "#FFD700", accent: "#C71585" },
  slogan: "Votre slogan ici",
  logo_url: "",
  horaires: "",
  quartiers: [],
  published: false,
};

export const demoServices: Service[] = [];

export const demoTransformations: Transformation[] = [];

export interface Review {
  id: string;
  name: string;
  rating: number;
  text: string;
  service: string;
  avatar: string;
  date: string;
}

export const demoReviews: Review[] = [];

export const demoGalleryImages: { id: string; url: string; caption: string }[] = [];

export const demoInstagramPosts: { id: string; image: string; likes: number }[] = [];
