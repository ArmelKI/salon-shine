import { useState } from "react";
import { X } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import SiteHeader from "@/components/SiteHeader";
import SiteFooter from "@/components/SiteFooter";
import TextReveal from "@/components/TextReveal";
import PageTransition from "@/components/PageTransition";
import AnimatedSection, { StaggerContainer, StaggerItem } from "@/components/AnimatedSection";
import GradientBlob from "@/components/GradientBlob";
import SplitText from "@/components/SplitText";
import { demoGalleryImages } from "@/lib/demo-data";

const GalleryPage = () => {
  const [lightbox, setLightbox] = useState<string | null>(null);

  return (
    <PageTransition className="min-h-screen bg-background">
      <SiteHeader />
      <div className="pt-24 pb-20 relative overflow-hidden">
        <GradientBlob className="top-1/4 -right-20" size="lg" />
        <div className="container px-4 relative z-10">
          <AnimatedSection className="text-center mb-12">
            <h1 className="text-4xl md:text-6xl font-cinzel font-bold text-foreground mb-4">
              <SplitText text="Notre Galerie" animation="fadeUp" />
            </h1>
            <motion.p
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.3 }}
              className="text-muted-foreground max-w-xl mx-auto text-lg"
            >
              Découvrez nos réalisations et laissez-vous inspirer
            </motion.p>
          </AnimatedSection>

          <StaggerContainer staggerDelay={0.06} className="columns-2 md:columns-3 gap-4 max-w-5xl mx-auto">
            {demoGalleryImages.map((img, i) => (
              <StaggerItem key={img.id} className="mb-4 break-inside-avoid">
                <motion.div
                  className="cursor-pointer group"
                  onClick={() => setLightbox(img.url)}
                  whileHover={{ scale: 1.02 }}
                  transition={{ duration: 0.3 }}
                >
                  <div className="relative overflow-hidden rounded-lg shadow-card">
                    <img
                      src={img.url}
                      alt={img.caption}
                      className="w-full object-cover transition-transform duration-700 group-hover:scale-110"
                      style={{ aspectRatio: i % 3 === 0 ? "3/4" : i % 3 === 1 ? "1/1" : "4/3" }}
                      loading="lazy"
                    />
                    <div className="absolute inset-0 bg-foreground/0 group-hover:bg-foreground/40 transition-all duration-300 flex items-end">
                      <motion.p
                        initial={{ y: 20 }}
                        className="text-background font-cinzel font-semibold p-4 opacity-0 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-300 translate-y-4"
                      >
                        {img.caption}
                      </motion.p>
                    </div>
                  </div>
                </motion.div>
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
            className="fixed inset-0 z-50 bg-foreground/90 backdrop-blur-sm flex items-center justify-center p-4"
            onClick={() => setLightbox(null)}
          >
            <motion.button
              initial={{ opacity: 0, scale: 0.5 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.2 }}
              onClick={() => setLightbox(null)}
              className="absolute top-6 right-6 text-background hover:text-secondary transition-colors"
            >
              <X className="h-8 w-8" />
            </motion.button>
            <motion.img
              initial={{ scale: 0.75, opacity: 0, rotateX: 15 }}
              animate={{ scale: 1, opacity: 1, rotateX: 0 }}
              exit={{ scale: 0.75, opacity: 0, rotateX: -15 }}
              transition={{ duration: 0.4, ease: [0.25, 0.1, 0.25, 1] }}
              src={lightbox}
              alt="Galerie"
              className="max-w-full max-h-[85vh] rounded-lg object-contain shadow-2xl"
            />
          </motion.div>
        )}
      </AnimatePresence>

      <SiteFooter />
    </PageTransition>
  );
};

export default GalleryPage;
