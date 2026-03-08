/**
 * SEED DATA - Données de démonstration pour CoiffureBF
 * 
 * Pour remplir le template avec des données démo, copiez ce fichier
 * et remplacez les valeurs dans demo-data.ts :
 * 
 *   import { seedSalon, seedServices, ... } from "./seed-data";
 *   export const demoSalon = seedSalon;
 *   export const demoServices = seedServices;
 *   etc.
 * 
 * Ou utilisez ce fichier pour insérer en base de données (Supabase).
 */

import { Salon, Service, Transformation } from "./types";
import { Review } from "./demo-data";

export const seedSalon: Salon = {
  id: "1",
  slug: "salon-beaute-divine",
  name: "Salon Beauté Divine",
  whatsapp: "+22676543210",
  phone: "+22625301234",
  google_calendar: "",
  instagram: "https://instagram.com/beaute_divine_ouaga",
  colors: { primary: "#8B4513", secondary: "#FFD700", accent: "#C71585" },
  slogan: "Coiffure de rêve à Ouagadougou",
  logo_url: "",
  horaires: "Lun-Sam 8h-20h | Dim 9h-18h",
  quartiers: ["Centre-ville", "Nagrin", "Karpala", "Pissy", "Dassasgho"],
  published: true,
};

export const seedServices: Service[] = [
  {
    id: "s1",
    salon_id: "1",
    name: "Coupe Femme Moderne",
    price: 5000,
    duration_minutes: 30,
    description: "Coupe tendance personnalisée avec brushing",
    image_url: "https://images.unsplash.com/photo-1560066984-138dadb4c035?w=400&h=400&fit=crop",
    tags: ["femme", "coupe", "express"],
  },
  {
    id: "s2",
    salon_id: "1",
    name: "Tressage Box Braids",
    price: 12500,
    duration_minutes: 240,
    description: "Box braids classiques ou jumbo, toutes longueurs",
    image_url: "https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?w=400&h=400&fit=crop",
    tags: ["femme", "tressage"],
  },
  {
    id: "s3",
    salon_id: "1",
    name: "Coloration Complète",
    price: 15000,
    duration_minutes: 120,
    description: "Coloration professionnelle mèches ou intégrale",
    image_url: "https://images.unsplash.com/photo-1492106087820-71f1a00d2b11?w=400&h=400&fit=crop",
    tags: ["femme", "coloration"],
  },
  {
    id: "s4",
    salon_id: "1",
    name: "Barbier Complet",
    price: 4000,
    duration_minutes: 45,
    description: "Coupe + barbe + soins visage homme",
    image_url: "https://images.unsplash.com/photo-1503951914875-452162b0f3f1?w=400&h=400&fit=crop",
    tags: ["homme", "barbier"],
  },
  {
    id: "s5",
    salon_id: "1",
    name: "Tressage Cornrows",
    price: 8000,
    duration_minutes: 180,
    description: "Tresses collées motifs personnalisés",
    image_url: "https://images.unsplash.com/photo-1595959183082-7b570b7e1e2b?w=400&h=400&fit=crop",
    tags: ["femme", "homme", "tressage"],
  },
  {
    id: "s6",
    salon_id: "1",
    name: "Lissage Kératine",
    price: 20000,
    duration_minutes: 150,
    description: "Lissage brésilien longue durée",
    image_url: "https://images.unsplash.com/photo-1519699047748-de8e457a634e?w=400&h=400&fit=crop",
    tags: ["femme", "soin"],
  },
];

export const seedTransformations: Transformation[] = [
  {
    id: "t1",
    salon_id: "1",
    avant_image: "https://images.unsplash.com/photo-1580618672591-eb180b1a973f?w=500&h=600&fit=crop",
    apres_image: "https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?w=500&h=600&fit=crop",
    title: "Transformation Box Braids",
    service_id: "s2",
  },
  {
    id: "t2",
    salon_id: "1",
    avant_image: "https://images.unsplash.com/photo-1500917293891-ef795e70e1f6?w=500&h=600&fit=crop",
    apres_image: "https://images.unsplash.com/photo-1492106087820-71f1a00d2b11?w=500&h=600&fit=crop",
    title: "Coloration Tendance",
    service_id: "s3",
  },
  {
    id: "t3",
    salon_id: "1",
    avant_image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=500&h=600&fit=crop",
    apres_image: "https://images.unsplash.com/photo-1503951914875-452162b0f3f1?w=500&h=600&fit=crop",
    title: "Barbier Style",
    service_id: "s4",
  },
  {
    id: "t4",
    salon_id: "1",
    avant_image: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=500&h=600&fit=crop",
    apres_image: "https://images.unsplash.com/photo-1519699047748-de8e457a634e?w=500&h=600&fit=crop",
    title: "Lissage Parfait",
    service_id: "s6",
  },
];

export const seedReviews: Review[] = [
  {
    id: "r1",
    name: "Aminata K.",
    rating: 5,
    text: "Le tressage est magnifique ! Les box braids sont parfaitement réalisées. Je recommande à 100%.",
    service: "Tressage Box Braids",
    avatar: "https://images.unsplash.com/photo-1531746020798-e6953c6e8e04?w=100&h=100&fit=crop&crop=face",
    date: "Il y a 3 jours",
  },
  {
    id: "r2",
    name: "Fatou D.",
    rating: 5,
    text: "Ma coloration est exactement ce que je voulais. L'équipe est très professionnelle et accueillante.",
    service: "Coloration Complète",
    avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&h=100&fit=crop&crop=face",
    date: "Il y a 1 semaine",
  },
  {
    id: "r3",
    name: "Ibrahim S.",
    rating: 5,
    text: "Meilleur barbier de Ouaga ! Coupe nette, barbe bien taillée. Service rapide et prix correct.",
    service: "Barbier Complet",
    avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop&crop=face",
    date: "Il y a 2 semaines",
  },
  {
    id: "r4",
    name: "Mariam O.",
    rating: 4,
    text: "Très bon lissage, mes cheveux sont doux et brillants. Le résultat dure longtemps.",
    service: "Lissage Kératine",
    avatar: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&h=100&fit=crop&crop=face",
    date: "Il y a 3 semaines",
  },
  {
    id: "r5",
    name: "Salimata B.",
    rating: 5,
    text: "Les cornrows sont incroyables ! Le motif est exactement ce que j'avais demandé. L'équipe est patiente et à l'écoute.",
    service: "Tressage Cornrows",
    avatar: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=100&h=100&fit=crop&crop=face",
    date: "Il y a 1 mois",
  },
  {
    id: "r6",
    name: "Ousmane T.",
    rating: 5,
    text: "Je viens ici tous les mois pour ma coupe. Toujours impeccable. Le meilleur rapport qualité-prix de Ouaga.",
    service: "Barbier Complet",
    avatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=100&h=100&fit=crop&crop=face",
    date: "Il y a 1 mois",
  },
  {
    id: "r7",
    name: "Adja K.",
    rating: 5,
    text: "La coupe est moderne et me va parfaitement. Le brushing tient toute la journée. Merci !",
    service: "Coupe Femme Moderne",
    avatar: "https://images.unsplash.com/photo-1580489944761-15a19d654956?w=100&h=100&fit=crop&crop=face",
    date: "Il y a 5 semaines",
  },
  {
    id: "r8",
    name: "Rasmané Z.",
    rating: 4,
    text: "Bon salon, ambiance agréable. La prise de RDV par WhatsApp est super pratique. Je reviendrai.",
    service: "Coupe Femme Moderne",
    avatar: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&h=100&fit=crop&crop=face",
    date: "Il y a 2 mois",
  },
];

export const seedGalleryImages = [
  { id: "g1", url: "https://images.unsplash.com/photo-1560066984-138dadb4c035?w=600&h=600&fit=crop", caption: "Coupe moderne" },
  { id: "g2", url: "https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?w=600&h=600&fit=crop", caption: "Box braids" },
  { id: "g3", url: "https://images.unsplash.com/photo-1492106087820-71f1a00d2b11?w=600&h=600&fit=crop", caption: "Coloration" },
  { id: "g4", url: "https://images.unsplash.com/photo-1503951914875-452162b0f3f1?w=600&h=600&fit=crop", caption: "Barbier" },
  { id: "g5", url: "https://images.unsplash.com/photo-1595959183082-7b570b7e1e2b?w=600&h=600&fit=crop", caption: "Cornrows" },
  { id: "g6", url: "https://images.unsplash.com/photo-1519699047748-de8e457a634e?w=600&h=600&fit=crop", caption: "Lissage" },
  { id: "g7", url: "https://images.unsplash.com/photo-1580618672591-eb180b1a973f?w=600&h=600&fit=crop", caption: "Tresses africaines" },
  { id: "g8", url: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=600&h=600&fit=crop", caption: "Coiffure naturelle" },
  { id: "g9", url: "https://images.unsplash.com/photo-1500917293891-ef795e70e1f6?w=600&h=600&fit=crop", caption: "Style élégant" },
];

export const seedInstagramPosts = [
  { id: "i1", image: "https://images.unsplash.com/photo-1560066984-138dadb4c035?w=300&h=300&fit=crop", likes: 234 },
  { id: "i2", image: "https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?w=300&h=300&fit=crop", likes: 189 },
  { id: "i3", image: "https://images.unsplash.com/photo-1492106087820-71f1a00d2b11?w=300&h=300&fit=crop", likes: 312 },
  { id: "i4", image: "https://images.unsplash.com/photo-1503951914875-452162b0f3f1?w=300&h=300&fit=crop", likes: 156 },
  { id: "i5", image: "https://images.unsplash.com/photo-1595959183082-7b570b7e1e2b?w=300&h=300&fit=crop", likes: 278 },
  { id: "i6", image: "https://images.unsplash.com/photo-1519699047748-de8e457a634e?w=300&h=300&fit=crop", likes: 201 },
];
