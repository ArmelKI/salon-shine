import { motion } from "framer-motion";
import SiteHeader from "@/components/SiteHeader";
import SiteFooter from "@/components/SiteFooter";
import ServiceCard from "@/components/ServiceCard";
import WhatsAppButton from "@/components/WhatsAppButton";
import AnimatedSection, { StaggerContainer, StaggerItem } from "@/components/AnimatedSection";
import { demoSalon, demoServices } from "@/lib/demo-data";

const ServicesPage = () => {
  const tags = [...new Set(demoServices.flatMap((s) => s.tags))];

  return (
    <div className="min-h-screen bg-background">
      <SiteHeader />
      <div className="pt-24 pb-20">
        <div className="container px-4">
          <AnimatedSection className="text-center mb-12">
            <h1 className="text-4xl md:text-6xl font-cinzel font-bold text-foreground mb-4">
              Nos Tarifs
            </h1>
            <p className="text-muted-foreground text-lg max-w-xl mx-auto">
              Tous nos services avec prix transparents en XOF
            </p>
          </AnimatedSection>

          {/* Tags */}
          <AnimatedSection delay={0.2} className="flex flex-wrap justify-center gap-2 mb-10">
            {tags.map((tag, i) => (
              <motion.span
                key={tag}
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.3 + i * 0.05 }}
                className="px-4 py-2 rounded-full bg-muted text-muted-foreground text-sm font-medium capitalize"
              >
                {tag}
              </motion.span>
            ))}
          </AnimatedSection>

          <StaggerContainer className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 max-w-5xl mx-auto">
            {demoServices.map((service) => (
              <StaggerItem key={service.id}>
                <ServiceCard service={service} />
              </StaggerItem>
            ))}
          </StaggerContainer>

          {/* Table */}
          <AnimatedSection delay={0.2} className="max-w-3xl mx-auto mt-16">
            <h2 className="text-2xl font-cinzel font-bold text-center mb-6">Grille Tarifaire Complète</h2>
            <div className="overflow-hidden rounded-lg border border-border">
              <table className="w-full">
                <thead>
                  <tr className="bg-primary text-primary-foreground">
                    <th className="text-left p-4 font-cinzel">Service</th>
                    <th className="text-right p-4 font-cinzel">Prix</th>
                    <th className="text-right p-4 font-cinzel">Durée</th>
                    <th className="text-left p-4 font-cinzel hidden md:table-cell">Tags</th>
                  </tr>
                </thead>
                <tbody>
                  {demoServices.map((s, i) => (
                    <tr key={s.id} className={i % 2 === 0 ? "bg-card" : "bg-muted/50"}>
                      <td className="p-4 font-medium text-foreground">{s.name}</td>
                      <td className="p-4 text-right font-bold text-gradient-gold">{s.price.toLocaleString()} XOF</td>
                      <td className="p-4 text-right text-muted-foreground">{s.duration_minutes}min</td>
                      <td className="p-4 hidden md:table-cell">
                        <div className="flex gap-1">
                          {s.tags.map((t) => (
                            <span key={t} className="px-2 py-0.5 rounded-full bg-secondary/20 text-xs">{t}</span>
                          ))}
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </AnimatedSection>

          <AnimatedSection delay={0.3} className="text-center mt-12">
            <WhatsAppButton
              phone={demoSalon.whatsapp}
              message="Bonjour, je souhaite connaître vos disponibilités"
              label="📲 Réserver un Service"
              size="lg"
              className="rounded-full px-8"
            />
          </AnimatedSection>
        </div>
      </div>
      <SiteFooter />
    </div>
  );
};

export default ServicesPage;
