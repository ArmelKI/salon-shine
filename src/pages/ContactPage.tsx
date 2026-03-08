import { MapPin, Phone, Clock, Instagram, Send } from "lucide-react";
import { motion } from "framer-motion";
import SiteHeader from "@/components/SiteHeader";
import SiteFooter from "@/components/SiteFooter";
import WhatsAppButton from "@/components/WhatsAppButton";
import TextReveal from "@/components/TextReveal";
import PageTransition from "@/components/PageTransition";
import MagneticButton from "@/components/MagneticButton";
import FloatingParticles from "@/components/FloatingParticles";
import AnimatedSection from "@/components/AnimatedSection";
import { demoSalon } from "@/lib/demo-data";

const ContactPage = () => {
  return (
    <PageTransition className="min-h-screen bg-background">
      <SiteHeader />
      <div className="pt-24 pb-20">
        <div className="container px-4">
          <AnimatedSection className="text-center mb-12">
            <TextReveal
              text="Contactez-nous"
              as="h1"
              className="text-4xl md:text-6xl font-cinzel font-bold text-foreground mb-4"
            />
            <motion.p
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.4 }}
              className="text-muted-foreground max-w-xl mx-auto text-lg"
            >
              Venez nous rendre visite ou prenez RDV directement par WhatsApp
            </motion.p>
          </AnimatedSection>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 max-w-5xl mx-auto">
            {/* Info */}
            <div className="space-y-8">
              <AnimatedSection variant="slideLeft">
                <div className="bg-card rounded-lg p-8 border border-border shadow-card">
                  <h2 className="font-cinzel text-2xl font-bold text-foreground mb-6">
                    Informations
                  </h2>
                  <div className="space-y-5">
                    {[
                      { icon: MapPin, title: "Adresse", text: "Centre-ville, Ouagadougou, Burkina Faso" },
                      { icon: Phone, title: "Téléphone", text: demoSalon.phone },
                      { icon: Clock, title: "Horaires", text: demoSalon.horaires },
                    ].map((item, i) => (
                      <motion.div
                        key={item.title}
                        initial={{ opacity: 0, x: -20 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.2 + i * 0.1 }}
                        className="flex items-start gap-4 group"
                      >
                        <motion.div
                          whileHover={{ scale: 1.1, rotate: 10 }}
                          className="w-10 h-10 rounded-full gradient-gold flex items-center justify-center flex-shrink-0"
                        >
                          <item.icon className="h-5 w-5 text-primary-foreground" />
                        </motion.div>
                        <div>
                          <p className="font-semibold text-foreground">{item.title}</p>
                          <p className="text-muted-foreground">{item.text}</p>
                        </div>
                      </motion.div>
                    ))}
                    <motion.div
                      initial={{ opacity: 0, x: -20 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true }}
                      transition={{ delay: 0.5 }}
                      className="flex items-start gap-4"
                    >
                      <motion.div
                        whileHover={{ scale: 1.1, rotate: 10 }}
                        className="w-10 h-10 rounded-full gradient-gold flex items-center justify-center flex-shrink-0"
                      >
                        <Instagram className="h-5 w-5 text-primary-foreground" />
                      </motion.div>
                      <div>
                        <p className="font-semibold text-foreground">Instagram</p>
                        <a
                          href={demoSalon.instagram}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-accent hover:underline"
                        >
                          @beaute_divine_ouaga
                        </a>
                      </div>
                    </motion.div>
                  </div>
                </div>
              </AnimatedSection>

              {/* Quartiers */}
              <AnimatedSection variant="slideLeft" delay={0.2}>
                <div className="bg-card rounded-lg p-8 border border-border shadow-card">
                  <h3 className="font-cinzel text-xl font-bold text-foreground mb-4">Quartiers desservis</h3>
                  <div className="flex flex-wrap gap-2">
                    {demoSalon.quartiers.map((q, i) => (
                      <motion.span
                        key={q}
                        initial={{ opacity: 0, scale: 0.8 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        viewport={{ once: true }}
                        transition={{ delay: i * 0.05, type: "spring" }}
                        whileHover={{ scale: 1.1 }}
                        className="px-3 py-1.5 rounded-full bg-secondary/20 text-secondary-foreground text-sm font-medium cursor-default"
                      >
                        {q}
                      </motion.span>
                    ))}
                  </div>
                </div>
              </AnimatedSection>
            </div>

            {/* CTA + Map placeholder */}
            <div className="space-y-8">
              <AnimatedSection variant="slideRight">
                <div className="bg-card rounded-lg p-8 border border-border shadow-card text-center relative overflow-hidden">
                  <FloatingParticles count={8} />
                  <h2 className="font-cinzel text-2xl font-bold text-foreground mb-4 relative z-10">
                    Réservez maintenant
                  </h2>
                  <p className="text-muted-foreground mb-6 relative z-10">
                    Un simple message WhatsApp suffit. Réponse en moins de 5 minutes !
                  </p>
                  <MagneticButton className="relative z-10">
                    <WhatsAppButton
                      phone={demoSalon.whatsapp}
                      message="Bonjour, je souhaite prendre RDV au salon"
                      label="📲 RDV WhatsApp"
                      size="lg"
                      className="w-full text-lg py-6 rounded-full"
                    />
                  </MagneticButton>
                </div>
              </AnimatedSection>

              {/* Map placeholder */}
              <AnimatedSection variant="slideRight" delay={0.2}>
                <motion.div
                  whileHover={{ scale: 1.01 }}
                  className="bg-card rounded-lg border border-border shadow-card overflow-hidden"
                >
                  <div className="aspect-video bg-muted flex items-center justify-center relative overflow-hidden">
                    <div className="absolute inset-0 bg-gradient-to-br from-secondary/5 to-accent/5" />
                    <motion.div
                      initial={{ scale: 0.8, opacity: 0 }}
                      whileInView={{ scale: 1, opacity: 1 }}
                      viewport={{ once: true }}
                      className="text-center p-6 relative z-10"
                    >
                      <motion.div
                        animate={{ y: [0, -8, 0] }}
                        transition={{ duration: 2, repeat: Infinity }}
                      >
                        <MapPin className="h-12 w-12 text-secondary mx-auto mb-3" />
                      </motion.div>
                      <p className="font-cinzel font-bold text-foreground text-lg">Centre-ville, Ouagadougou</p>
                      <p className="text-muted-foreground text-sm mt-1">Burkina Faso</p>
                    </motion.div>
                  </div>
                </motion.div>
              </AnimatedSection>
            </div>
          </div>
        </div>
      </div>
      <SiteFooter />
    </PageTransition>
  );
};

export default ContactPage;
