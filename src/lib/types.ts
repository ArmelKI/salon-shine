export interface Salon {
  id: string;
  slug: string;
  name: string;
  whatsapp: string;
  phone: string;
  google_calendar: string;
  instagram: string;
  colors: { primary: string; secondary: string; accent: string };
  slogan: string;
  logo_url: string;
  horaires: string;
  quartiers: string[];
  published: boolean;
}

export interface Service {
  id: string;
  salon_id: string;
  name: string;
  price: number;
  duration_minutes: number;
  description: string;
  image_url: string;
  tags: string[];
}

export interface Transformation {
  id: string;
  salon_id: string;
  avant_image: string;
  apres_image: string;
  title: string;
  service_id: string;
}

export interface Review {
  id: string;
  name: string;
  rating: number;
  text: string;
  service: string;
  avatar: string;
  date: string;
}
