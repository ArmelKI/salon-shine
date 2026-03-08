import { Scissors, Star, Clock, Phone, Instagram, Heart } from "lucide-react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import WhatsAppButton from "@/components/WhatsAppButton";
import ServiceCard from "@/components/ServiceCard";
import BeforeAfterSlider from "@/components/BeforeAfterSlider";
import TestimonialCard from "@/components/TestimonialCard";
import SiteHeader from "@/components/SiteHeader";
import SiteFooter from "@/components/SiteFooter";
import SEOHead from "@/components/SEOHead";
import AnimatedSection, { StaggerContainer, StaggerItem } from "@/components/AnimatedSection";
import { demoSalon, demoServices, demoTransformations, demoReviews, demoInstagramPosts } from "@/lib/demo-data";

const Index = () => {
  return (
    <div className="min-h-screen bg-background">
      <SEOHead path="/" />
      <SiteHeader />

      {/* Hero */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-foreground/90 via-foreground/70 to-background z-10" />
        <motion.img
          initial={{ scale: 1.1 }}
          animate={{ scale: 1 }}
          transition={{ duration: 1.8, ease: "easeOut" }}
          src="https://images.unsplash.com/photo-1560066984-138dadb4c035?w=1920&h=1080&fit=crop"
          alt="Salon de coiffure"
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div className="relative z-20 container text-center px-4 pt-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="inline-flex items-center gap-2 bg-secondary/20 backdrop-blur-sm px-4 py-2 rounded-full mb-6"
          >
            <Scissors className="h-4 w-4 text-secondary" />
            <span className="text-secondary text-sm font-semibold">Coiffure Professionnelle Ouagadougou</span>
          </motion.div>
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4, ease: [0.25, 0.1, 0.25, 1] }}
            className="text-5xl md:text-7xl lg:text-8xl font-cinzel font-bold text-background mb-6"
          >
            {demoSalon.name}
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.6 }}
            className="text-xl md:text-2xl text-background/80 max-w-3xl mx-auto mb-10 font-poppins"
          >
            Coiffure femme/homme • Tressage • Barbier • RDV WhatsApp 24/7
          </motion.p>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.8 }}
            className="flex flex-col sm:flex-row gap-4 justify-center"
          >
            <WhatsAppButton
              phone={demoSalon.whatsapp}
              message="Bonjour, je souhaite prendre RDV au salon"
              label="📲 Prendre RDV WhatsApp"
              size="lg"
              className="text-lg px-8 py-6 rounded-full"
            />
            <Button variant="gold" size="lg" className="rounded-full px-8 py-6 text-lg" asChild>
              <Link to="/services">Voir les Tarifs</Link>
            </Button>
          </motion.div>
          {/* Trust badges */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 1.0 }}
            className="flex flex-wrap justify-center gap-6 mt-12"
          >
            {[
              { icon: Star, text: "4.9★ Google" },
              { icon: Clock, text: demoSalon.horaires },
              { icon: Phone, text: "RDV 24/7" },
            ].map((badge) => (
              <div key={badge.text} className="flex items-center gap-2 text-background/60 text-sm">
                <badge.icon className="h-4 w-4 text-secondary" />
                {badge.text}
              </div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Avant/Après Hero */}
      <section className="py-20 bg-card">
        <div className="container px-4">
          <AnimatedSection className="text-center mb-12">
            <h2 className="text-3xl md:text-5xl font-cinzel font-bold text-foreground mb-4">
              Avant / Après <span className="text-gradient-gold">✨</span>
            </h2>
            <p className="text-muted-foreground max-w-xl mx-auto">
              Glissez pour voir la magie de nos coiffeurs professionnels
            </p>
          </AnimatedSection>
          <StaggerContainer className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-5xl mx-auto">
            {demoTransformations.slice(0, 3).map((t) => (
              <StaggerItem key={t.id}>
                <BeforeAfterSlider transformation={t} />
              </StaggerItem>
            ))}
          </StaggerContainer>
          <AnimatedSection delay={0.3} className="text-center mt-10">
            <Button variant="outline" size="lg" asChild>
              <Link to="/avant-apres">Voir toutes les transformations →</Link>
            </Button>
          </AnimatedSection>
        </div>
      </section>

      {/* Services Populaires */}
      <section id="tarifs" className="py-20 bg-background">
        <div className="container px-4">
          <AnimatedSection className="text-center mb-12">
            <h2 className="text-3xl md:text-5xl font-cinzel font-bold text-foreground mb-4">
              Nos Services
            </h2>
            <p className="text-muted-foreground">Des prix transparents, un service de qualité</p>
          </AnimatedSection>
          <StaggerContainer className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 max-w-5xl mx-auto">
            {demoServices.map((service) => (
              <StaggerItem key={service.id}>
                <ServiceCard service={service} />
              </StaggerItem>
            ))}
          </StaggerContainer>
        </div>
      </section>

      {/* Tarifs Table */}
      <section className="py-16 bg-card">
        <div className="container px-4 max-w-3xl">
          <AnimatedSection>
            <h2 className="text-3xl font-cinzel font-bold text-center mb-8">Tarifs Rapides</h2>
          </AnimatedSection>
          <AnimatedSection delay={0.2}>
            <div className="overflow-hidden rounded-lg border border-border">
              <table className="w-full">
                <thead>
                  <tr className="bg-primary text-primary-foreground">
                    <th className="text-left p-4 font-cinzel">Service</th>
                    <th className="text-right p-4 font-cinzel">Prix</th>
                    <th className="text-right p-4 font-cinzel">Durée</th>
                  </tr>
                </thead>
                <tbody>
                  {demoServices.map((s, i) => (
                    <tr key={s.id} className={i % 2 === 0 ? "bg-card" : "bg-muted/50"}>
                      <td className="p-4 font-medium text-foreground">{s.name}</td>
                      <td className="p-4 text-right font-bold text-gradient-gold">{s.price.toLocaleString()} XOF</td>
                      <td className="p-4 text-right text-muted-foreground">{s.duration_minutes}min</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </AnimatedSection>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-20 bg-background">
        <div className="container px-4">
          <AnimatedSection className="text-center mb-12">
            <h2 className="text-3xl md:text-5xl font-cinzel font-bold text-foreground mb-4">
              Avis Clients <span className="text-gradient-gold">⭐</span>
            </h2>
            <p className="text-muted-foreground max-w-xl mx-auto">
              Ce que nos clients disent de nous
            </p>
          </AnimatedSection>
          <StaggerContainer className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 max-w-6xl mx-auto">
            {demoReviews.map((review) => (
              <StaggerItem key={review.id}>
                <TestimonialCard review={review} />
              </StaggerItem>
            ))}
          </StaggerContainer>
        </div>
      </section>

      {/* Instagram Feed */}
      <section className="py-20 bg-card">
        <div className="container px-4">
          <AnimatedSection className="text-center mb-12">
            <h2 className="text-3xl md:text-5xl font-cinzel font-bold text-foreground mb-4">
              <Instagram className="inline h-8 w-8 text-accent mr-2" />
              Suivez-nous
            </h2>
            <a
              href={demoSalon.instagram}
              target="_blank"
              rel="noopener noreferrer"
              className="text-accent hover:underline font-medium"
            >
              @beaute_divine_ouaga
            </a>
          </AnimatedSection>
          <StaggerContainer staggerDelay={0.05} className="grid grid-cols-3 md:grid-cols-6 gap-3 max-w-4xl mx-auto">
            {demoInstagramPosts.map((post) => (
              <StaggerItem key={post.id}>
                <a
                  href={demoSalon.instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group relative aspect-square rounded-lg overflow-hidden block"
                >
                  <img
                    src={post.image}
                    alt="Instagram"
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                    loading="lazy"
                  />
                  <div className="absolute inset-0 bg-accent/0 group-hover:bg-accent/50 transition-colors duration-300 flex items-center justify-center">
                    <div className="opacity-0 group-hover:opacity-100 transition-opacity text-accent-foreground flex items-center gap-1 text-sm font-semibold">
                      <Heart className="h-4 w-4" />
                      {post.likes}
                    </div>
                  </div>
                </a>
              </StaggerItem>
            ))}
          </StaggerContainer>
        </div>
      </section>

      {/* CTA Final */}
      <section className="py-20 gradient-gold text-center overflow-hidden">
        <AnimatedSection variant="scaleIn">
          <div className="container px-4">
            <h2 className="text-3xl md:text-5xl font-cinzel font-bold text-primary-foreground mb-6">
              Réservez Maintenant
            </h2>
            <p className="text-primary-foreground/80 text-lg mb-8 max-w-lg mx-auto">
              Un simple message WhatsApp suffit. Réponse en moins de 5 minutes !
            </p>
            <WhatsAppButton
              phone={demoSalon.whatsapp}
              message="Bonjour, je souhaite prendre RDV"
              label="📲 RDV WhatsApp Maintenant"
              size="lg"
              className="text-lg px-10 py-6 rounded-full"
            />
          </div>
        </AnimatedSection>
      </section>

      <SiteFooter />

      {/* Floating WhatsApp */}
      <motion.a
        initial={{ scale: 0, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ delay: 2, type: "spring", stiffness: 200 }}
        href={`https://wa.me/${demoSalon.whatsapp.replace(/[^0-9]/g, "")}`}
        target="_blank"
        rel="noopener noreferrer"
        className="fixed bottom-6 right-6 z-50 w-14 h-14 rounded-full bg-[hsl(142,70%,40%)] flex items-center justify-center shadow-lg hover:scale-110 transition-transform md:hidden"
      >
        <Phone className="h-6 w-6 text-background" />
      </motion.a>
    </div>
  );
};

export default Index;
