import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';
import { Salon, Service, Transformation, Review } from './types';
import { seedSalon, seedServices, seedTransformations, seedReviews, seedGalleryImages } from './seed-data';

export interface GalleryImage {
  id: string;
  url: string;
  caption: string;
}

interface StoreData {
  salon: Salon;
  services: Service[];
  transformations: Transformation[];
  galleryImages: GalleryImage[];
}

interface StoreContextType extends StoreData {
  reviews: Review[];
  setSalon: (salon: Salon) => void;
  setServices: (services: Service[]) => void;
  setTransformations: (t: Transformation[]) => void;
  setGalleryImages: (images: GalleryImage[]) => void;
  resetToDefaults: () => void;
}

const STORAGE_KEY = 'coiffurebf_data';

export const hexToHsl = (hex: string): string => {
  if (!hex || !hex.startsWith('#') || hex.length !== 7) return '0 0% 0%';
  const r = parseInt(hex.slice(1, 3), 16) / 255;
  const g = parseInt(hex.slice(3, 5), 16) / 255;
  const b = parseInt(hex.slice(5, 7), 16) / 255;
  const max = Math.max(r, g, b), min = Math.min(r, g, b);
  let h = 0, s = 0;
  const l = (max + min) / 2;
  if (max !== min) {
    const d = max - min;
    s = l > 0.5 ? d / (2 - max - min) : d / (max + min);
    switch (max) {
      case r: h = ((g - b) / d + (g < b ? 6 : 0)) / 6; break;
      case g: h = ((b - r) / d + 2) / 6; break;
      case b: h = ((r - g) / d + 4) / 6; break;
    }
  }
  return `${Math.round(h * 360)} ${Math.round(s * 100)}% ${Math.round(l * 100)}%`;
};

export const applyBrandColors = (primary: string, secondary: string, accent: string) => {
  const root = document.documentElement;
  root.style.setProperty('--primary', hexToHsl(primary));
  root.style.setProperty('--secondary', hexToHsl(secondary));
  root.style.setProperty('--accent', hexToHsl(accent));
};

function loadFromStorage(): Partial<StoreData> | null {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) return JSON.parse(raw);
  } catch {}
  return null;
}

function saveToStorage(data: StoreData): void {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
  } catch {}
}

const StoreContext = createContext<StoreContextType | null>(null);

export const StoreProvider = ({ children }: { children: React.ReactNode }) => {
  const saved = loadFromStorage();

  const [salon, setSalonState] = useState<Salon>(saved?.salon ?? seedSalon);
  const [services, setServicesState] = useState<Service[]>(saved?.services ?? seedServices);
  const [transformations, setTransformationsState] = useState<Transformation[]>(saved?.transformations ?? seedTransformations);
  const [galleryImages, setGalleryImagesState] = useState<GalleryImage[]>(saved?.galleryImages ?? seedGalleryImages);
  const reviews: Review[] = seedReviews;

  const setSalon = useCallback((s: Salon) => setSalonState(s), []);
  const setServices = useCallback((s: Service[]) => setServicesState(s), []);
  const setTransformations = useCallback((t: Transformation[]) => setTransformationsState(t), []);
  const setGalleryImages = useCallback((g: GalleryImage[]) => setGalleryImagesState(g), []);

  const resetToDefaults = useCallback(() => {
    setSalonState(seedSalon);
    setServicesState(seedServices);
    setTransformationsState(seedTransformations);
    setGalleryImagesState(seedGalleryImages);
    localStorage.removeItem(STORAGE_KEY);
  }, []);

  // Apply custom colors on startup and whenever they change
  useEffect(() => {
    applyBrandColors(salon.colors.primary, salon.colors.secondary, salon.colors.accent);
  }, [salon.colors.primary, salon.colors.secondary, salon.colors.accent]);

  // Persist to localStorage on every change
  useEffect(() => {
    saveToStorage({ salon, services, transformations, galleryImages });
  }, [salon, services, transformations, galleryImages]);

  return (
    <StoreContext.Provider value={{
      salon, setSalon,
      services, setServices,
      transformations, setTransformations,
      galleryImages, setGalleryImages,
      reviews,
      resetToDefaults,
    }}>
      {children}
    </StoreContext.Provider>
  );
};

export const useStore = () => {
  const ctx = useContext(StoreContext);
  if (!ctx) throw new Error('useStore must be used within StoreProvider');
  return ctx;
};
