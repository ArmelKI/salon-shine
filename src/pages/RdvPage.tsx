import { useState } from "react";
import { Calendar, Clock, MapPin, Phone, CheckCircle, ChevronRight } from "lucide-react";
import { format, addDays, startOfToday } from "date-fns";
import { fr } from "date-fns/locale";
import { motion, AnimatePresence } from "framer-motion";
import SiteHeader from "@/components/SiteHeader";
import SiteFooter from "@/components/SiteFooter";
import WhatsAppButton from "@/components/WhatsAppButton";
import { Button } from "@/components/ui/button";
import AnimatedSection from "@/components/AnimatedSection";
import { demoSalon, demoServices } from "@/lib/demo-data";
import { Service } from "@/lib/types";

const timeSlots = [
  "08:00", "08:30", "09:00", "09:30", "10:00", "10:30",
  "11:00", "11:30", "12:00", "14:00", "14:30", "15:00",
  "15:30", "16:00", "16:30", "17:00", "17:30", "18:00",
  "18:30", "19:00", "19:30",
];

const stepVariants = {
  enter: { opacity: 0, x: 40 },
  center: { opacity: 1, x: 0 },
  exit: { opacity: 0, x: -40 },
};

const RdvPage = () => {
  const [step, setStep] = useState(1);
  const [selectedService, setSelectedService] = useState<Service | null>(null);
  const [selectedDate, setSelectedDate] = useState<Date | null>(null);
  const [selectedTime, setSelectedTime] = useState<string | null>(null);

  const today = startOfToday();
  const dates = Array.from({ length: 14 }, (_, i) => addDays(today, i));

  const whatsappMessage = selectedService && selectedDate && selectedTime
    ? `Bonjour, je souhaite un RDV pour ${selectedService.name} le ${format(selectedDate, "EEEE d MMMM", { locale: fr })} à ${selectedTime}. Merci !`
    : "Bonjour, je souhaite prendre RDV";

  return (
    <div className="min-h-screen bg-background">
      <SiteHeader />
      <div className="pt-24 pb-20">
        <div className="container px-4 max-w-4xl">
          <AnimatedSection className="text-center mb-12">
            <h1 className="text-4xl md:text-6xl font-cinzel font-bold text-foreground mb-4">
              Prendre Rendez-vous
            </h1>
            <p className="text-muted-foreground text-lg">
              3 étapes simples pour réserver votre créneau
            </p>
          </AnimatedSection>

          {/* Steps indicator */}
          <AnimatedSection delay={0.2}>
            <div className="flex items-center justify-center gap-2 mb-10">
              {[
                { num: 1, label: "Service" },
                { num: 2, label: "Date & Heure" },
                { num: 3, label: "Confirmer" },
              ].map((s, i) => (
                <div key={s.num} className="flex items-center gap-2">
                  <motion.button
                    whileHover={{ scale: 1.1 }}
                    whileTap={{ scale: 0.95 }}
                    onClick={() => s.num < step && setStep(s.num)}
                    className={`w-10 h-10 rounded-full flex items-center justify-center text-sm font-bold transition-all ${
                      step >= s.num
                        ? "gradient-gold text-primary-foreground shadow-gold"
                        : "bg-muted text-muted-foreground"
                    }`}
                  >
                    {step > s.num ? <CheckCircle className="h-5 w-5" /> : s.num}
                  </motion.button>
                  <span className={`text-sm font-medium hidden sm:inline ${step >= s.num ? "text-foreground" : "text-muted-foreground"}`}>
                    {s.label}
                  </span>
                  {i < 2 && <ChevronRight className="h-4 w-4 text-muted-foreground mx-1" />}
                </div>
              ))}
            </div>
          </AnimatedSection>

          <AnimatePresence mode="wait">
            {/* Step 1: Choose Service */}
            {step === 1 && (
              <motion.div
                key="step1"
                variants={stepVariants}
                initial="enter"
                animate="center"
                exit="exit"
                transition={{ duration: 0.35, ease: "easeOut" }}
                className="space-y-4"
              >
                <h2 className="text-xl font-cinzel font-bold text-foreground mb-4">Choisissez votre service</h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {demoServices.map((service, i) => (
                    <motion.button
                      key={service.id}
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: i * 0.08 }}
                      whileHover={{ y: -4, boxShadow: "0 8px 32px -8px hsl(51 100% 50% / 0.3)" }}
                      onClick={() => {
                        setSelectedService(service);
                        setStep(2);
                      }}
                      className={`text-left bg-card rounded-lg border-2 p-5 shadow-card transition-colors ${
                        selectedService?.id === service.id ? "border-secondary" : "border-border"
                      }`}
                    >
                      <div className="flex items-start gap-4">
                        <img src={service.image_url} alt={service.name} className="w-16 h-16 rounded-lg object-cover flex-shrink-0" />
                        <div className="flex-1 min-w-0">
                          <h3 className="font-cinzel font-bold text-foreground">{service.name}</h3>
                          <p className="text-sm text-muted-foreground line-clamp-1">{service.description}</p>
                          <div className="flex items-center justify-between mt-2">
                            <span className="text-gradient-gold font-bold">{service.price.toLocaleString()} XOF</span>
                            <span className="flex items-center gap-1 text-muted-foreground text-xs">
                              <Clock className="h-3 w-3" /> {service.duration_minutes}min
                            </span>
                          </div>
                        </div>
                      </div>
                    </motion.button>
                  ))}
                </div>
              </motion.div>
            )}

            {/* Step 2: Choose Date & Time */}
            {step === 2 && selectedService && (
              <motion.div
                key="step2"
                variants={stepVariants}
                initial="enter"
                animate="center"
                exit="exit"
                transition={{ duration: 0.35, ease: "easeOut" }}
                className="space-y-6"
              >
                <div className="flex items-center justify-between">
                  <h2 className="text-xl font-cinzel font-bold text-foreground">Choisissez la date et l'heure</h2>
                  <Button variant="ghost" onClick={() => setStep(1)} className="text-sm">← Changer service</Button>
                </div>

                {/* Selected service summary */}
                <motion.div
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="bg-card rounded-lg border border-secondary/30 p-4 flex items-center gap-4"
                >
                  <img src={selectedService.image_url} alt={selectedService.name} className="w-12 h-12 rounded-lg object-cover" />
                  <div>
                    <p className="font-cinzel font-bold text-foreground text-sm">{selectedService.name}</p>
                    <p className="text-xs text-muted-foreground">{selectedService.price.toLocaleString()} XOF • {selectedService.duration_minutes}min</p>
                  </div>
                </motion.div>

                {/* Date picker */}
                <div>
                  <p className="text-sm font-semibold text-foreground mb-3">📅 Date</p>
                  <div className="flex gap-2 overflow-x-auto pb-2 -mx-2 px-2">
                    {dates.map((date, i) => {
                      const isSelected = selectedDate && format(date, "yyyy-MM-dd") === format(selectedDate, "yyyy-MM-dd");
                      const dayName = format(date, "EEE", { locale: fr });
                      const dayNum = format(date, "d");
                      const monthName = format(date, "MMM", { locale: fr });
                      return (
                        <motion.button
                          key={date.toISOString()}
                          initial={{ opacity: 0, y: 10 }}
                          animate={{ opacity: 1, y: 0 }}
                          transition={{ delay: i * 0.03 }}
                          whileHover={{ scale: 1.05 }}
                          whileTap={{ scale: 0.95 }}
                          onClick={() => { setSelectedDate(date); setSelectedTime(null); }}
                          className={`flex-shrink-0 w-16 py-3 rounded-lg text-center transition-all ${
                            isSelected
                              ? "gradient-gold text-primary-foreground shadow-gold"
                              : "bg-card border border-border hover:border-secondary"
                          }`}
                        >
                          <p className="text-xs font-medium capitalize">{dayName}</p>
                          <p className="text-lg font-bold">{dayNum}</p>
                          <p className="text-xs capitalize">{monthName}</p>
                        </motion.button>
                      );
                    })}
                  </div>
                </div>

                {/* Time slots */}
                <AnimatePresence>
                  {selectedDate && (
                    <motion.div
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: "auto" }}
                      exit={{ opacity: 0, height: 0 }}
                      transition={{ duration: 0.3 }}
                    >
                      <p className="text-sm font-semibold text-foreground mb-3">🕐 Heure</p>
                      <div className="grid grid-cols-4 sm:grid-cols-6 md:grid-cols-7 gap-2">
                        {timeSlots.map((time, i) => {
                          const isSelected = selectedTime === time;
                          const isUnavailable = Math.random() > 0.8 && !isSelected;
                          return (
                            <motion.button
                              key={time}
                              initial={{ opacity: 0, scale: 0.9 }}
                              animate={{ opacity: 1, scale: 1 }}
                              transition={{ delay: i * 0.02 }}
                              whileHover={!isUnavailable ? { scale: 1.08 } : {}}
                              whileTap={!isUnavailable ? { scale: 0.95 } : {}}
                              disabled={isUnavailable}
                              onClick={() => setSelectedTime(time)}
                              className={`py-2.5 rounded-lg text-sm font-medium transition-all ${
                                isSelected
                                  ? "gradient-gold text-primary-foreground shadow-gold"
                                  : isUnavailable
                                  ? "bg-muted text-muted-foreground/40 cursor-not-allowed line-through"
                                  : "bg-card border border-border hover:border-secondary"
                              }`}
                            >
                              {time}
                            </motion.button>
                          );
                        })}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>

                {selectedDate && selectedTime && (
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="text-center pt-4"
                  >
                    <Button variant="gold" size="lg" className="rounded-full px-10 text-lg" onClick={() => setStep(3)}>
                      Continuer →
                    </Button>
                  </motion.div>
                )}
              </motion.div>
            )}

            {/* Step 3: Confirm */}
            {step === 3 && selectedService && selectedDate && selectedTime && (
              <motion.div
                key="step3"
                variants={stepVariants}
                initial="enter"
                animate="center"
                exit="exit"
                transition={{ duration: 0.35, ease: "easeOut" }}
                className="space-y-6"
              >
                <h2 className="text-xl font-cinzel font-bold text-foreground text-center">Confirmez votre rendez-vous</h2>

                <motion.div
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: 0.15 }}
                  className="bg-card rounded-lg border border-border p-8 shadow-card max-w-lg mx-auto space-y-6"
                >
                  <div className="space-y-4">
                    {[
                      { label: "Service", value: selectedService.name },
                      { label: "Date", value: format(selectedDate, "EEEE d MMMM yyyy", { locale: fr }), capitalize: true },
                      { label: "Heure", value: selectedTime },
                      { label: "Durée", value: `${selectedService.duration_minutes} min` },
                    ].map((item) => (
                      <div key={item.label} className="flex items-center justify-between py-3 border-b border-border">
                        <span className="text-muted-foreground">{item.label}</span>
                        <span className={`font-bold text-foreground ${item.capitalize ? "capitalize" : ""}`}>{item.value}</span>
                      </div>
                    ))}
                    <div className="flex items-center justify-between py-3">
                      <span className="text-muted-foreground">Prix</span>
                      <span className="font-bold text-gradient-gold text-xl">{selectedService.price.toLocaleString()} XOF</span>
                    </div>
                  </div>

                  <WhatsAppButton
                    phone={demoSalon.whatsapp}
                    message={whatsappMessage}
                    label="📲 Confirmer par WhatsApp"
                    size="lg"
                    className="w-full text-lg py-6 rounded-full"
                  />

                  <p className="text-xs text-center text-muted-foreground">
                    Votre RDV sera confirmé dès réception de notre réponse WhatsApp
                  </p>

                  <Button variant="ghost" onClick={() => setStep(2)} className="w-full text-sm">
                    ← Modifier la date/heure
                  </Button>
                </motion.div>
              </motion.div>
            )}
          </AnimatePresence>

          {/* Info pratique */}
          <AnimatedSection delay={0.2} className="mt-16">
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
          </AnimatedSection>
        </div>
      </div>
      <SiteFooter />
    </div>
  );
};

export default RdvPage;
