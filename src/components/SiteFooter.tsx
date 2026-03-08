import { Scissors, Phone, MapPin, Instagram } from "lucide-react";
import { motion } from "framer-motion";
import AnimatedSection from "./AnimatedSection";
import { demoSalon } from "@/lib/demo-data";

const SiteFooter = () => {
  return (
    <footer className="bg-foreground text-background py-12 relative overflow-hidden">
      {/* Decorative gradient orb */}
      <div className="absolute -top-20 left-1/2 -translate-x-1/2 w-[600px] h-[200px] bg-secondary/5 rounded-full blur-3xl pointer-events-none" />
      <div className="container relative">
        <AnimatedSection>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div>
              <motion.div
                whileHover={{ scale: 1.02 }}
                className="flex items-center gap-2 mb-4"
              >
                <Scissors className="h-6 w-6 text-secondary" />
                <span className="font-cinzel font-bold text-xl">{demoSalon.name}</span>
              </motion.div>
              <p className="text-background/70 text-sm">{demoSalon.slogan}</p>
            </div>
            <div>
              <h4 className="font-cinzel font-bold mb-4">Contact</h4>
              <div className="space-y-2 text-sm text-background/70">
                <p className="flex items-center gap-2"><Phone className="h-4 w-4" /> {demoSalon.phone}</p>
                <p className="flex items-center gap-2"><MapPin className="h-4 w-4" /> Ouagadougou, Burkina Faso</p>
                <motion.a
                  whileHover={{ x: 4 }}
                  href={demoSalon.instagram}
                  className="flex items-center gap-2 hover:text-secondary transition-colors"
                >
                  <Instagram className="h-4 w-4" /> Instagram
                </motion.a>
              </div>
            </div>
            <div>
              <h4 className="font-cinzel font-bold mb-4">Horaires</h4>
              <p className="text-sm text-background/70">{demoSalon.horaires}</p>
              <div className="mt-4">
                <h4 className="font-cinzel font-bold mb-2 text-sm">Quartiers desservis</h4>
                <div className="flex flex-wrap gap-1">
                  {demoSalon.quartiers.map((q, i) => (
                    <motion.span
                      key={q}
                      initial={{ opacity: 0, scale: 0.8 }}
                      whileInView={{ opacity: 1, scale: 1 }}
                      viewport={{ once: true }}
                      transition={{ delay: i * 0.05 }}
                      className="text-xs bg-background/10 px-2 py-1 rounded-full hover:bg-secondary/20 transition-colors cursor-default"
                    >
                      {q}
                    </motion.span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </AnimatedSection>
        <motion.div
          initial={{ scaleX: 0 }}
          whileInView={{ scaleX: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="border-t border-background/20 mt-8 pt-6 text-center text-sm text-background/50 origin-left"
        >
          © 2026 {demoSalon.name} — Propulsé par CoiffureBF | Axiane Agency
        </motion.div>
      </div>
    </footer>
  );
};

export default SiteFooter;
