import { MapPin, Phone, Clock, Instagram } from "lucide-react";
import SiteHeader from "@/components/SiteHeader";
import SiteFooter from "@/components/SiteFooter";
import WhatsAppButton from "@/components/WhatsAppButton";
import { demoSalon } from "@/lib/demo-data";

const ContactPage = () => {
  return (
    <div className="min-h-screen bg-background">
      <SiteHeader />
      <div className="pt-24 pb-20">
        <div className="container px-4">
          <div className="text-center mb-12">
            <h1 className="text-4xl md:text-6xl font-cinzel font-bold text-foreground mb-4">
              <span className="text-gradient-gold">Contactez</span>-nous
            </h1>
            <p className="text-muted-foreground max-w-xl mx-auto text-lg">
              Venez nous rendre visite ou prenez RDV directement par WhatsApp
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 max-w-5xl mx-auto">
            {/* Info */}
            <div className="space-y-8">
              <div className="bg-card rounded-lg p-8 border border-border shadow-card">
                <h2 className="font-cinzel text-2xl font-bold text-foreground mb-6">
                  Informations
                </h2>
                <div className="space-y-5">
                  <div className="flex items-start gap-4">
                    <div className="w-10 h-10 rounded-full gradient-gold flex items-center justify-center flex-shrink-0">
                      <MapPin className="h-5 w-5 text-primary-foreground" />
                    </div>
                    <div>
                      <p className="font-semibold text-foreground">Adresse</p>
                      <p className="text-muted-foreground">Centre-ville, Ouagadougou, Burkina Faso</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-4">
                    <div className="w-10 h-10 rounded-full gradient-gold flex items-center justify-center flex-shrink-0">
                      <Phone className="h-5 w-5 text-primary-foreground" />
                    </div>
                    <div>
                      <p className="font-semibold text-foreground">Téléphone</p>
                      <p className="text-muted-foreground">{demoSalon.phone}</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-4">
                    <div className="w-10 h-10 rounded-full gradient-gold flex items-center justify-center flex-shrink-0">
                      <Clock className="h-5 w-5 text-primary-foreground" />
                    </div>
                    <div>
                      <p className="font-semibold text-foreground">Horaires</p>
                      <p className="text-muted-foreground">{demoSalon.horaires}</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-4">
                    <div className="w-10 h-10 rounded-full gradient-gold flex items-center justify-center flex-shrink-0">
                      <Instagram className="h-5 w-5 text-primary-foreground" />
                    </div>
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
                  </div>
                </div>
              </div>

              {/* Quartiers */}
              <div className="bg-card rounded-lg p-8 border border-border shadow-card">
                <h3 className="font-cinzel text-xl font-bold text-foreground mb-4">Quartiers desservis</h3>
                <div className="flex flex-wrap gap-2">
                  {demoSalon.quartiers.map((q) => (
                    <span key={q} className="px-3 py-1.5 rounded-full bg-secondary/20 text-secondary-foreground text-sm font-medium">
                      {q}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            {/* CTA + Map placeholder */}
            <div className="space-y-8">
              <div className="bg-card rounded-lg p-8 border border-border shadow-card text-center">
                <h2 className="font-cinzel text-2xl font-bold text-foreground mb-4">
                  Réservez maintenant
                </h2>
                <p className="text-muted-foreground mb-6">
                  Un simple message WhatsApp suffit. Réponse en moins de 5 minutes !
                </p>
                <WhatsAppButton
                  phone={demoSalon.whatsapp}
                  message="Bonjour, je souhaite prendre RDV au salon"
                  label="📲 RDV WhatsApp"
                  size="lg"
                  className="w-full text-lg py-6 rounded-full"
                />
              </div>

              {/* Map placeholder */}
              <div className="bg-card rounded-lg border border-border shadow-card overflow-hidden">
                <div className="aspect-video bg-muted flex items-center justify-center">
                  <div className="text-center p-6">
                    <MapPin className="h-12 w-12 text-secondary mx-auto mb-3" />
                    <p className="font-cinzel font-bold text-foreground text-lg">Centre-ville, Ouagadougou</p>
                    <p className="text-muted-foreground text-sm mt-1">Burkina Faso</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      <SiteFooter />
    </div>
  );
};

export default ContactPage;
