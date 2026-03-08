import SiteHeader from "@/components/SiteHeader";
import SiteFooter from "@/components/SiteFooter";
import BeforeAfterSlider from "@/components/BeforeAfterSlider";
import AnimatedSection, { StaggerContainer, StaggerItem } from "@/components/AnimatedSection";
import { demoTransformations } from "@/lib/demo-data";

const AvantApresPage = () => {
  return (
    <div className="min-h-screen bg-background">
      <SiteHeader />
      <div className="pt-24 pb-20">
        <div className="container px-4">
          <AnimatedSection className="text-center mb-12">
            <h1 className="text-4xl md:text-6xl font-cinzel font-bold text-foreground mb-4">
              Avant / Après <span className="text-gradient-gold">✨</span>
            </h1>
            <p className="text-muted-foreground text-lg max-w-xl mx-auto">
              Découvrez les transformations réalisées par nos coiffeurs experts. Glissez pour comparer !
            </p>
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
    </div>
  );
};

export default AvantApresPage;
