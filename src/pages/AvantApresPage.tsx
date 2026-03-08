import SiteHeader from "@/components/SiteHeader";
import SiteFooter from "@/components/SiteFooter";
import BeforeAfterSlider from "@/components/BeforeAfterSlider";
import TextReveal from "@/components/TextReveal";
import PageTransition from "@/components/PageTransition";
import AnimatedSection, { StaggerContainer, StaggerItem } from "@/components/AnimatedSection";
import { demoTransformations } from "@/lib/demo-data";
import { motion } from "framer-motion";

const AvantApresPage = () => {
  return (
    <PageTransition className="min-h-screen bg-background">
      <SiteHeader />
      <div className="pt-24 pb-20">
        <div className="container px-4">
          <AnimatedSection className="text-center mb-12">
            <TextReveal
              text="Avant / Après ✨"
              as="h1"
              className="text-4xl md:text-6xl font-cinzel font-bold text-foreground mb-4"
            />
            <motion.p
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.4 }}
              className="text-muted-foreground text-lg max-w-xl mx-auto"
            >
              Découvrez les transformations réalisées par nos coiffeurs experts. Glissez pour comparer !
            </motion.p>
          </AnimatedSection>
          <StaggerContainer className="grid grid-cols-1 md:grid-cols-2 gap-10 max-w-4xl mx-auto">
            {demoTransformations.map((t) => (
              <StaggerItem key={t.id}>
                <BeforeAfterSlider transformation={t} />
              </StaggerItem>
            ))}
          </StaggerContainer>
        </div>
      </div>
      <SiteFooter />
    </PageTransition>
  );
};

export default AvantApresPage;
