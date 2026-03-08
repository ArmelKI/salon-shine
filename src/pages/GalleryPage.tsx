import { useState } from "react";
import { X } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import SiteHeader from "@/components/SiteHeader";
import SiteFooter from "@/components/SiteFooter";
import AnimatedSection, { StaggerContainer, StaggerItem } from "@/components/AnimatedSection";
import { demoGalleryImages } from "@/lib/demo-data";

const GalleryPage = () => {
  const [lightbox, setLightbox] = useState<string | null>(null);

  return (
    <div className="min-h-screen bg-background">
      <SiteHeader />
      <div className="pt-24 pb-20">
        <div className="container px-4">
          <AnimatedSection className="text-center mb-12">
            <h1 className="text-4xl md:text-6xl font-cinzel font-bold text-foreground mb-4">
              Notre <span className="text-gradient-gold">Galerie</span>
            </h1>
            <p className="text-muted-foreground max-w-xl mx-auto text-lg">
              Découvrez nos réalisations et laissez-vous inspirer
            </p>
          </AnimatedSection>

          <StaggerContainer staggerDelay={0.06} className="columns-2 md:columns-3 gap-4 max-w-5xl mx-auto">
            {demoGalleryImages.map((img, i) => (
              <StaggerItem key={img.id} className="mb-4 break-inside-avoid">
                <div
                  className="cursor-pointer group"
                  onClick={() => setLightbox(img.url)}
                >
                  <div className="relative overflow-hidden rounded-lg shadow-card">
                    <img
                      src={img.url}
                      alt={img.caption}
                      className="w-full object-cover transition-transform duration-500 group-hover:scale-110"
                      style={{ aspectRatio: i % 3 === 0 ? "3/4" : i % 3 === 1 ? "1/1" : "4/3" }}
                      loading="lazy"
                    />
                    <div className="absolute inset-0 bg-foreground/0 group-hover:bg-foreground/40 transition-colors duration-300 flex items-end">
                      <p className="text-background font-cinzel font-semibold p-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                        {img.caption}
                      </p>
                    </div>
                  </div>
                </div>
              </StaggerItem>
            ))}
          </StaggerContainer>
        </div>
      </div>

      {/* Lightbox */}
      <AnimatePresence>
        {lightbox && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 z-50 bg-foreground/90 flex items-center justify-center p-4"
            onClick={() => setLightbox(null)}
          >
            <button
              onClick={() => setLightbox(null)}
              className="absolute top-6 right-6 text-background hover:text-secondary transition-colors"
            >
              <X className="h-8 w-8" />
            </button>
            <motion.img
              initial={{ scale: 0.85, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.85, opacity: 0 }}
              transition={{ duration: 0.3, ease: "easeOut" }}
              src={lightbox}
              alt="Galerie"
              className="max-w-full max-h-[85vh] rounded-lg object-contain"
            />
          </motion.div>
        )}
      </AnimatePresence>

      <SiteFooter />
    </div>
  );
};

export default GalleryPage;
