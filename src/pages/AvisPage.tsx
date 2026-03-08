import { Star } from "lucide-react";
import SiteHeader from "@/components/SiteHeader";
import SiteFooter from "@/components/SiteFooter";
import TestimonialCard from "@/components/TestimonialCard";
import WhatsAppButton from "@/components/WhatsAppButton";
import { demoSalon, demoReviews } from "@/lib/demo-data";

const AvisPage = () => {
  const avgRating = (demoReviews.reduce((acc, r) => acc + r.rating, 0) / demoReviews.length).toFixed(1);

  return (
    <div className="min-h-screen bg-background">
      <SiteHeader />
      <div className="pt-24 pb-20">
        <div className="container px-4">
          <div className="text-center mb-12">
            <h1 className="text-4xl md:text-6xl font-cinzel font-bold text-foreground mb-4">
              Avis <span className="text-gradient-gold">Clients</span>
            </h1>
            <p className="text-muted-foreground text-lg max-w-xl mx-auto mb-6">
              Ce que nos clients disent de nous
            </p>

            {/* Rating summary */}
            <div className="inline-flex items-center gap-4 bg-card rounded-full border border-border px-6 py-3 shadow-card">
              <div className="flex items-center gap-1">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star key={i} className="h-5 w-5 text-secondary fill-secondary" />
                ))}
              </div>
              <span className="text-2xl font-cinzel font-bold text-foreground">{avgRating}</span>
              <span className="text-muted-foreground text-sm">/ 5 ({demoReviews.length} avis)</span>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto">
            {demoReviews.map((review) => (
              <TestimonialCard key={review.id} review={review} />
            ))}
          </div>

          {/* CTA */}
          <div className="text-center mt-16">
            <p className="text-lg font-cinzel font-bold text-foreground mb-4">Vous aussi, vivez l'expérience !</p>
            <WhatsAppButton
              phone={demoSalon.whatsapp}
              message="Bonjour, je souhaite prendre RDV au salon"
              label="📲 Prendre RDV WhatsApp"
              size="lg"
              className="rounded-full px-10"
            />
          </div>
        </div>
      </div>
      <SiteFooter />
    </div>
  );
};

export default AvisPage;
