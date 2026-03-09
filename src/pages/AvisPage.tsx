import { Star, Quote } from "lucide-react";
import { motion } from "framer-motion";
import SiteHeader from "@/components/SiteHeader";
import SiteFooter from "@/components/SiteFooter";
import TestimonialCard from "@/components/TestimonialCard";
import WhatsAppButton from "@/components/WhatsAppButton";
import AnimatedSection, { StaggerContainer, StaggerItem } from "@/components/AnimatedSection";
import PageTransition from "@/components/PageTransition";
import GradientBlob from "@/components/GradientBlob";
import SplitText from "@/components/SplitText";
import MagneticButton from "@/components/MagneticButton";
import TextReveal from "@/components/TextReveal";
import { demoSalon, demoReviews } from "@/lib/demo-data";

const AvisPage = () => {
  const avgRating = demoReviews.length
    ? (demoReviews.reduce((acc, r) => acc + r.rating, 0) / demoReviews.length).toFixed(1)
    : "0";

  const fiveStars = demoReviews.filter((r) => r.rating === 5).length;
  const pct5 = demoReviews.length ? Math.round((fiveStars / demoReviews.length) * 100) : 0;

  return (
    <PageTransition className="min-h-screen bg-background">
      <SiteHeader />
      <div className="pt-24 pb-20 relative overflow-hidden">
        <GradientBlob className="top-10 -right-20" size="lg" />
        <GradientBlob className="bottom-40 -left-20" size="md" colors={["hsl(var(--accent))", "hsl(var(--primary))", "hsl(var(--secondary))"]} />

        <div className="container px-4 relative z-10">
          {/* Header */}
          <AnimatedSection className="text-center mb-14">
            <h1 className="text-4xl md:text-6xl font-cinzel font-bold text-foreground mb-4">
              <SplitText text="Avis Clients ⭐" animation="wave" />
            </h1>
            <motion.p
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.4 }}
              className="text-muted-foreground text-lg max-w-xl mx-auto mb-10"
            >
              Ce que nos clients disent de nous
            </motion.p>

            {/* Rating summary card */}
            <motion.div
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              whileInView={{ opacity: 1, scale: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.5, type: "spring", stiffness: 150 }}
              className="inline-flex flex-col sm:flex-row items-center gap-6 bg-card rounded-2xl border border-border px-8 py-6 shadow-card"
            >
              {/* Big rating */}
              <div className="text-center">
                <div className="text-6xl font-cinzel font-bold text-gradient-gold">{avgRating}</div>
                <div className="flex items-center justify-center gap-1 mt-1">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <Star key={i} className="h-5 w-5 text-secondary fill-secondary" />
                  ))}
                </div>
                <p className="text-muted-foreground text-sm mt-1">{demoReviews.length} avis vérifiés</p>
              </div>

              <div className="hidden sm:block w-px h-16 bg-border" />

              {/* Star breakdown */}
              <div className="space-y-1.5 min-w-40">
                {[5, 4, 3].map((stars) => {
                  const count = demoReviews.filter((r) => r.rating === stars).length;
                  const pct = demoReviews.length ? Math.round((count / demoReviews.length) * 100) : 0;
                  return (
                    <div key={stars} className="flex items-center gap-2 text-sm">
                      <span className="text-muted-foreground w-4">{stars}</span>
                      <Star className="h-3.5 w-3.5 text-secondary fill-secondary shrink-0" />
                      <div className="flex-1 h-2 bg-muted rounded-full overflow-hidden">
                        <motion.div
                          initial={{ width: 0 }}
                          whileInView={{ width: `${pct}%` }}
                          viewport={{ once: true }}
                          transition={{ delay: 0.7, duration: 0.8, ease: "easeOut" }}
                          className="h-full bg-secondary rounded-full"
                        />
                      </div>
                      <span className="text-muted-foreground w-8 text-right">{pct}%</span>
                    </div>
                  );
                })}
              </div>

              <div className="hidden sm:block w-px h-16 bg-border" />

              {/* Highlight stat */}
              <div className="text-center">
                <div className="text-4xl font-cinzel font-bold text-foreground">{pct5}%</div>
                <p className="text-muted-foreground text-sm">donnent 5 étoiles</p>
                <Quote className="h-5 w-5 text-secondary mx-auto mt-2" />
              </div>
            </motion.div>
          </AnimatedSection>

          {/* Reviews grid */}
          <StaggerContainer className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto">
            {demoReviews.map((review) => (
              <StaggerItem key={review.id}>
                <TestimonialCard review={review} />
              </StaggerItem>
            ))}
          </StaggerContainer>

          {/* CTA */}
          <AnimatedSection delay={0.3} className="text-center mt-16">
            <TextReveal
              text="Vous aussi, vivez l'expérience !"
              as="p"
              className="text-lg font-cinzel font-bold text-foreground mb-6"
            />
            <MagneticButton className="inline-block">
              <WhatsAppButton
                phone={demoSalon.whatsapp}
                message="Bonjour, je souhaite prendre RDV au salon"
                label="📲 Prendre RDV WhatsApp"
                size="lg"
                className="rounded-full px-10"
              />
            </MagneticButton>
          </AnimatedSection>
        </div>
      </div>
      <SiteFooter />
    </PageTransition>
  );
};

export default AvisPage;
