import { Calendar, Clock, MapPin, Phone } from "lucide-react";
import SiteHeader from "@/components/SiteHeader";
import SiteFooter from "@/components/SiteFooter";
import WhatsAppButton from "@/components/WhatsAppButton";
import { demoSalon, demoServices } from "@/lib/demo-data";

const RdvPage = () => {
  return (
    <div className="min-h-screen bg-background">
      <SiteHeader />
      <div className="pt-24 pb-20">
        <div className="container px-4 max-w-4xl">
          <div className="text-center mb-12">
            <h1 className="text-4xl md:text-6xl font-cinzel font-bold text-foreground mb-4">
              Prendre Rendez-vous
            </h1>
            <p className="text-muted-foreground text-lg">
              Choisissez votre service et contactez-nous directement via WhatsApp
            </p>
          </div>

          {/* Quick RDV cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-12">
            {demoServices.slice(0, 4).map((service) => (
              <div key={service.id} className="bg-card rounded-lg border border-border p-6 shadow-card">
                <div className="flex justify-between items-start mb-3">
                  <h3 className="font-cinzel font-bold text-foreground">{service.name}</h3>
                  <span className="text-gradient-gold font-bold">{service.price.toLocaleString()} XOF</span>
                </div>
                <div className="flex items-center gap-4 text-sm text-muted-foreground mb-4">
                  <span className="flex items-center gap-1"><Clock className="h-4 w-4" /> {service.duration_minutes}min</span>
                </div>
                <WhatsAppButton
                  phone={demoSalon.whatsapp}
                  message={`Bonjour, je souhaite un RDV pour ${service.name}. Quelles sont vos disponibilités ?`}
                  label={`RDV ${service.name}`}
                  size="sm"
                  className="w-full"
                />
              </div>
            ))}
          </div>

          {/* Info */}
          <div className="bg-card rounded-lg border border-border p-8 shadow-card">
            <h2 className="text-2xl font-cinzel font-bold text-foreground mb-6">Informations Pratiques</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-4">
                <div className="flex items-start gap-3">
                  <Calendar className="h-5 w-5 text-secondary mt-0.5" />
                  <div>
                    <p className="font-semibold text-foreground">Horaires d'ouverture</p>
                    <p className="text-muted-foreground text-sm">{demoSalon.horaires}</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <Phone className="h-5 w-5 text-secondary mt-0.5" />
                  <div>
                    <p className="font-semibold text-foreground">Téléphone</p>
                    <p className="text-muted-foreground text-sm">{demoSalon.phone}</p>
                  </div>
                </div>
              </div>
              <div className="space-y-4">
                <div className="flex items-start gap-3">
                  <MapPin className="h-5 w-5 text-secondary mt-0.5" />
                  <div>
                    <p className="font-semibold text-foreground">Quartiers desservis</p>
                    <div className="flex flex-wrap gap-1 mt-1">
                      {demoSalon.quartiers.map((q) => (
                        <span key={q} className="px-2 py-0.5 rounded-full bg-muted text-muted-foreground text-xs">{q}</span>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <div className="mt-8 text-center">
              <WhatsAppButton
                phone={demoSalon.whatsapp}
                label="📲 RDV WhatsApp Maintenant"
                size="lg"
                className="rounded-full px-10"
              />
            </div>
          </div>
        </div>
      </div>
      <SiteFooter />
    </div>
  );
};

export default RdvPage;
