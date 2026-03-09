import { Scissors, Star, Clock, Phone, Instagram, Heart, Shield, Sparkles, Users, Award, Zap } from "lucide-react";
import { Link } from "react-router-dom";
import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import { Button } from "@/components/ui/button";
import WhatsAppButton from "@/components/WhatsAppButton";
import ServiceCard from "@/components/ServiceCard";
import BeforeAfterSlider from "@/components/BeforeAfterSlider";
import TestimonialCard from "@/components/TestimonialCard";
import SiteHeader from "@/components/SiteHeader";
import SiteFooter from "@/components/SiteFooter";
import SEOHead from "@/components/SEOHead";
import ScrollProgress from "@/components/ScrollProgress";
import FloatingParticles from "@/components/FloatingParticles";
import TextReveal from "@/components/TextReveal";
import CounterAnimation from "@/components/CounterAnimation";
import MagneticButton from "@/components/MagneticButton";
import PageTransition from "@/components/PageTransition";
import AnimatedSection, { StaggerContainer, StaggerItem } from "@/components/AnimatedSection";
import GradientBlob from "@/components/GradientBlob";
import SplitText from "@/components/SplitText";
import Marquee from "@/components/Marquee";
import { demoSalon, demoServices, demoTransformations, demoReviews, demoInstagramPosts } from "@/lib/demo-data";

const HeroSection = () => {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], [0, 200]);
  const opacity = useTransform(scrollYProgress, [0, 0.8], [1, 0]);
  const scale = useTransform(scrollYProgress, [0, 1], [1, 1.15]);

  return (
    <section ref={ref} className="relative min-h-screen flex items-center justify-center overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-foreground/90 via-foreground/70 to-background z-10" />
      <FloatingParticles count={30} className="z-20" />
      <GradientBlob className="top-20 -right-20" size="lg" />
      <GradientBlob className="bottom-20 -left-20" size="lg" colors={["hsl(var(--accent))", "hsl(var(--primary))", "hsl(var(--secondary))"]} />
      <motion.img
        style={{ scale }}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1.2 }}
        src="https://images.unsplash.com/photo-1560066984-138dadb4c035?w=1920&h=1080&fit=crop"
        alt="Salon de coiffure"
        className="absolute inset-0 w-full h-full object-cover"
      />
      <motion.div style={{ y, opacity }} className="relative z-20 container text-center px-4 pt-16">
        <motion.div
          initial={{ opacity: 0, y: 20, scale: 0.9 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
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
          {demoSalon.name.split("").map((char, i) => (
            <motion.span
              key={i}
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: 0.5 + i * 0.04 }}
              className="inline-block"
            >
              {char === " " ? "\u00A0" : char}
            </motion.span>
          ))}
        </motion.h1>
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.8 }}
          className="text-xl md:text-2xl text-background/80 max-w-3xl mx-auto mb-10 font-poppins"
        >
          Coiffure femme/homme • Tressage • Barbier • RDV WhatsApp 24/7
        </motion.p>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 1.0 }}
          className="flex flex-col sm:flex-row gap-4 justify-center"
        >
          <MagneticButton>
            <WhatsAppButton
              phone={demoSalon.whatsapp}
              message="Bonjour, je souhaite prendre RDV au salon"
              label="📲 Prendre RDV WhatsApp"
              size="lg"
              className="text-lg px-8 py-6 rounded-full"
            />
          </MagneticButton>
          <MagneticButton>
            <Button variant="gold" size="lg" className="rounded-full px-8 py-6 text-lg" asChild>
              <Link to="/services">Voir les Tarifs</Link>
            </Button>
          </MagneticButton>
        </motion.div>
        {/* Trust badges */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 1.2 }}
          className="flex flex-wrap justify-center gap-6 mt-12"
        >
          {[
            { icon: Star, text: "4.9★ Google" },
            { icon: Clock, text: demoSalon.horaires },
            { icon: Phone, text: "RDV 24/7" },
          ].map((badge, i) => (
            <motion.div
              key={badge.text}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 1.3 + i * 0.1 }}
              className="flex items-center gap-2 text-background/60 text-sm"
            >
              <badge.icon className="h-4 w-4 text-secondary" />
              {badge.text}
            </motion.div>
          ))}
        </motion.div>
      </motion.div>
      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 z-20"
      >
        <motion.div
          animate={{ y: [0, 12, 0] }}
          transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
          className="w-6 h-10 border-2 border-background/40 rounded-full flex justify-center pt-2"
        >
          <motion.div className="w-1.5 h-1.5 rounded-full bg-secondary" />
        </motion.div>
      </motion.div>
    </section>
  );
};

const Index = () => {
  return (
    <PageTransition className="min-h-screen bg-background">
      <SEOHead path="/" />
      <ScrollProgress />
      <SiteHeader />

      <HeroSection />

      {/* Stats Band */}
      <section className="py-8 gradient-animated relative overflow-hidden">
        <FloatingParticles count={10} />
        <div className="container">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
            {[
              { value: 500, suffix: "+", label: "Clients satisfaits" },
              { value: 4.9, suffix: "★", label: "Note Google" },
              { value: 8, suffix: " ans", label: "D'expérience" },
              { value: 15, suffix: "+", label: "Services" },
            ].map((stat) => (
              <div key={stat.label}>
                <div className="text-3xl md:text-4xl font-cinzel font-bold text-primary-foreground">
                  <CounterAnimation end={stat.value} suffix={stat.suffix} />
                </div>
                <p className="text-primary-foreground/70 text-sm mt-1">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Marquee band */}
      <section className="py-4 bg-foreground overflow-hidden">
        <Marquee speed={25} className="text-background/70">
          {[...demoServices.map(s => s.name), ...demoServices.flatMap(s => s.tags)].map((item, i) => (
            <span key={i} className="flex items-center gap-4 text-sm font-cinzel font-semibold uppercase tracking-widest whitespace-nowrap">
              <Sparkles className="h-3.5 w-3.5 text-secondary shrink-0" />
              {item}
            </span>
          ))}
        </Marquee>
      </section>

      {/* Avant/Après Hero */}
      <section className="py-20 bg-card relative overflow-hidden">
        <GradientBlob className="top-10 right-10" />
        <div className="container px-4">
          <AnimatedSection className="text-center mb-12">
            <h2 className="text-3xl md:text-5xl font-cinzel font-bold text-foreground mb-4">
              <SplitText text="Avant / Après ✨" animation="wave" />
            </h2>
            <motion.p
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.4 }}
              className="text-muted-foreground max-w-xl mx-auto"
            >
              Glissez pour voir la magie de nos coiffeurs professionnels
            </motion.p>
          </AnimatedSection>
          <StaggerContainer className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-5xl mx-auto">
            {demoTransformations.slice(0, 3).map((t) => (
              <StaggerItem key={t.id}>
                <BeforeAfterSlider transformation={t} />
              </StaggerItem>
            ))}
          </StaggerContainer>
          <AnimatedSection delay={0.3} className="text-center mt-10">
            <MagneticButton className="inline-block">
              <Button variant="outline" size="lg" asChild>
                <Link to="/avant-apres">Voir toutes les transformations →</Link>
              </Button>
            </MagneticButton>
          </AnimatedSection>
        </div>
      </section>

      {/* Services Populaires */}
      <section id="tarifs" className="py-20 bg-background relative overflow-hidden">
        <GradientBlob className="-bottom-40 left-1/2" size="lg" />
        <div className="container px-4 relative z-10">
          <AnimatedSection className="text-center mb-12">
            <h2 className="text-3xl md:text-5xl font-cinzel font-bold text-foreground mb-4">
              <SplitText text="Nos Services" animation="bounce" />
            </h2>
            <motion.p
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.3 }}
              className="text-muted-foreground"
            >
              Des prix transparents, un service de qualité
            </motion.p>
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
                    <motion.tr
                      key={s.id}
                      initial={{ opacity: 0, x: -20 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true }}
                      transition={{ delay: i * 0.05 }}
                      className={i % 2 === 0 ? "bg-card" : "bg-muted/50"}
                    >
                      <td className="p-4 font-medium text-foreground">{s.name}</td>
                      <td className="p-4 text-right font-bold text-gradient-gold">{s.price.toLocaleString()} XOF</td>
                      <td className="p-4 text-right text-muted-foreground">{s.duration_minutes}min</td>
                    </motion.tr>
                  ))}
                </tbody>
              </table>
            </div>
          </AnimatedSection>
        </div>
      </section>

      {/* Pourquoi nous choisir */}
      <section className="py-20 bg-background relative overflow-hidden">
        <GradientBlob className="top-10 right-10" size="sm" />
        <div className="container px-4 relative z-10">
          <AnimatedSection className="text-center mb-14">
            <h2 className="text-3xl md:text-5xl font-cinzel font-bold text-foreground mb-4">
              <SplitText text="Pourquoi nous choisir ?" animation="fadeUp" />
            </h2>
            <motion.p
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.3 }}
              className="text-muted-foreground max-w-xl mx-auto"
            >
              Une expérience premium à chaque visite
            </motion.p>
          </AnimatedSection>
          <StaggerContainer className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 max-w-5xl mx-auto">
            {[
              { icon: Award, title: "Coiffeurs Certifiés", desc: "Tous nos stylistes sont formés aux dernières tendances africaines et internationales.", color: "text-secondary" },
              { icon: Clock, title: "RDV en 5 min", desc: "Réservez en un message WhatsApp. Confirmation immédiate, pas d'attente.", color: "text-accent" },
              { icon: Shield, title: "Produits Premium", desc: "Uniquement des produits professionnels adaptés à tous types de cheveux.", color: "text-primary" },
              { icon: Users, title: "+500 Clients Fidèles", desc: "Une clientèle fidèle depuis plus de 8 ans. La confiance se mérite.", color: "text-secondary" },
              { icon: Zap, title: "Service Express", desc: "Certains services disponibles sans attente. Votre temps est précieux.", color: "text-accent" },
              { icon: Heart, title: "Ambiance Chaleureuse", desc: "Un accueil personnalisé dans un cadre confortable et moderne.", color: "text-primary" },
            ].map((feat, i) => (
              <StaggerItem key={feat.title}>
                <motion.div
                  whileHover={{ y: -6, boxShadow: "0 16px 40px -8px hsl(var(--primary) / 0.15)" }}
                  transition={{ duration: 0.3 }}
                  className="bg-card rounded-xl border border-border p-6 shadow-card group"
                >
                  <motion.div
                    whileHover={{ rotate: 15, scale: 1.15 }}
                    transition={{ type: "spring", stiffness: 300 }}
                    className={`inline-flex p-3 rounded-lg bg-muted mb-4 ${feat.color}`}
                  >
                    <feat.icon className="h-6 w-6" />
                  </motion.div>
                  <h3 className="font-cinzel font-bold text-foreground mb-2">{feat.title}</h3>
                  <p className="text-muted-foreground text-sm leading-relaxed">{feat.desc}</p>
                </motion.div>
              </StaggerItem>
            ))}
          </StaggerContainer>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-20 bg-background">
        <div className="container px-4">
          <AnimatedSection className="text-center mb-12">
            <TextReveal
              text="Avis Clients ⭐"
              as="h2"
              className="text-3xl md:text-5xl font-cinzel font-bold text-foreground mb-4"
            />
            <motion.p
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.3 }}
              className="text-muted-foreground max-w-xl mx-auto"
            >
              Ce que nos clients disent de nous
            </motion.p>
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
      <section className="py-20 bg-card overflow-hidden">
        <div className="container px-4">
          <AnimatedSection className="text-center mb-12">
            <h2 className="text-3xl md:text-5xl font-cinzel font-bold text-foreground mb-4">
              <motion.span
                animate={{ rotate: [0, 10, -10, 0] }}
                transition={{ duration: 2, repeat: Infinity, repeatDelay: 3 }}
                className="inline-block"
              >
                <Instagram className="inline h-8 w-8 text-accent mr-2" />
              </motion.span>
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
      <section className="py-20 gradient-animated text-center overflow-hidden relative">
        <FloatingParticles count={15} />
        <GradientBlob className="top-0 left-0" size="lg" />
        <GradientBlob className="bottom-0 right-0" size="lg" />
        <AnimatedSection variant="scaleIn">
          <div className="container px-4 relative z-10">
            <TextReveal
              text="Réservez Maintenant"
              as="h2"
              className="text-3xl md:text-5xl font-cinzel font-bold text-primary-foreground mb-6"
            />
            <motion.p
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.5 }}
              className="text-primary-foreground/80 text-lg mb-8 max-w-lg mx-auto"
            >
              Un simple message WhatsApp suffit. Réponse en moins de 5 minutes !
            </motion.p>
            <MagneticButton className="inline-block">
              <WhatsAppButton
                phone={demoSalon.whatsapp}
                message="Bonjour, je souhaite prendre RDV"
                label="📲 RDV WhatsApp Maintenant"
                size="lg"
                className="text-lg px-10 py-6 rounded-full"
              />
            </MagneticButton>
          </div>
        </AnimatedSection>
      </section>

      <SiteFooter />

      {/* Floating WhatsApp */}
      <motion.a
        initial={{ scale: 0, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ delay: 2, type: "spring", stiffness: 200 }}
        whileHover={{ scale: 1.2 }}
        whileTap={{ scale: 0.9 }}
        href={`https://wa.me/${demoSalon.whatsapp.replace(/[^0-9]/g, "")}`}
        target="_blank"
        rel="noopener noreferrer"
        className="fixed bottom-6 right-6 z-50 w-14 h-14 rounded-full bg-[hsl(142,70%,40%)] flex items-center justify-center shadow-lg md:hidden"
      >
        <motion.div
          animate={{ scale: [1, 1.2, 1] }}
          transition={{ duration: 2, repeat: Infinity }}
        >
          <Phone className="h-6 w-6 text-background" />
        </motion.div>
      </motion.a>
    </PageTransition>
  );
};

export default Index;
