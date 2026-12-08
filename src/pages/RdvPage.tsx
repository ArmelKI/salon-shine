import { useCallback, useRef, useState } from "react";
import { Calendar, Clock, MapPin, Phone, CheckCircle, ChevronRight } from "lucide-react";
import { format, addDays, startOfToday } from "date-fns";
import { fr } from "date-fns/locale";
import { motion, AnimatePresence, MotionConfig } from "framer-motion";
import SiteHeader from "@/components/SiteHeader";
import SiteFooter from "@/components/SiteFooter";
import { Button } from "@/components/ui/button";
import TextReveal from "@/components/TextReveal";
import PageTransition from "@/components/PageTransition";
import MagneticButton from "@/components/MagneticButton";
import AnimatedSection from "@/components/AnimatedSection";
import { useStore } from "@/lib/store";
import { Service } from "@/lib/types";
import { bookingEnd, bookingStarts, closingTime } from "@/lib/booking-schedule";

const stepVariants = {
  enter: { opacity: 0, x: 40 },
  center: { opacity: 1, x: 0 },
  exit: { opacity: 0, x: -40 },
};

const RdvPage = () => {
  const { salon, services } = useStore();
  const [step, setStep] = useState(1);
  const [confirmed, setConfirmed] = useState(false);
  const [selectedService, setSelectedService] = useState<Service | null>(null);
  const [selectedDate, setSelectedDate] = useState<Date | null>(null);
  const [selectedTime, setSelectedTime] = useState<string | null>(null);
  const moveFocus = useRef(false);
  const timeSlots = selectedDate && selectedService
    ? bookingStarts(selectedDate.getDay(), selectedService.duration_minutes)
    : [];
  const selectedSlot = selectedTime && timeSlots.includes(selectedTime) ? selectedTime : null;

  function showStep(nextStep: number) {
    moveFocus.current = true;
    setConfirmed(false);
    setStep(nextStep);
  }

  const focusStep = useCallback((node: HTMLHeadingElement | null) => {
    if (!node || !moveFocus.current) return;
    moveFocus.current = false;
    node.focus({ preventScroll: true });
    node.scrollIntoView({ block: "nearest", behavior: "instant" });
  }, []);

  const today = startOfToday();
  const dates = Array.from({ length: 14 }, (_, i) => addDays(today, i));

  return (
    <MotionConfig reducedMotion="user">
    <PageTransition className="min-h-screen bg-background">
      <SiteHeader />
      <div className="pt-24 pb-20">
        <div className="container px-4 max-w-4xl">
          <AnimatedSection className="text-center mb-12">
            <TextReveal text="Prendre Rendez-vous" as="h1" className="text-4xl md:text-6xl font-cinzel font-bold text-foreground mb-4" />
            <motion.p initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }} transition={{ delay: 0.4 }} className="text-muted-foreground text-lg">
              3 étapes simples pour réserver votre créneau
            </motion.p>
          </AnimatedSection>

          <AnimatedSection delay={0.2}>
            <div className="flex items-center justify-center gap-2 mb-10">
              {[{ num: 1, label: "Service" }, { num: 2, label: "Date & Heure" }, { num: 3, label: "Confirmer" }].map((s, i) => (
                <div key={s.num} className="flex items-center gap-2">
                  <motion.button aria-label={s.label} aria-current={s.num === step ? "step" : undefined} disabled={s.num >= step} whileHover={{ scale: 1.1 }} whileTap={{ scale: 0.95 }} onClick={() => showStep(s.num)} className={`w-10 h-10 rounded-full flex items-center justify-center text-sm font-bold transition-all ${step >= s.num ? "gradient-gold text-primary-foreground shadow-gold" : "bg-muted text-muted-foreground"}`}>
                    {step > s.num ? <CheckCircle className="h-5 w-5" /> : s.num}
                  </motion.button>
                  <span className={`text-sm font-medium hidden sm:inline ${step >= s.num ? "text-foreground" : "text-muted-foreground"}`}>{s.label}</span>
                  {i < 2 && <ChevronRight className="h-4 w-4 text-muted-foreground mx-1" />}
                </div>
              ))}
            </div>
          </AnimatedSection>

          <AnimatePresence mode="wait">
            {step === 1 && (
              <motion.div key="step1" variants={stepVariants} initial="enter" animate="center" exit="exit" transition={{ duration: 0.35, ease: "easeOut" }} className="space-y-4">
                <h2 ref={focusStep} tabIndex={-1} className="text-xl font-cinzel font-bold text-foreground mb-4 scroll-mt-24">Choisissez votre service</h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {services.map((service, i) => (
                    <motion.button key={service.id} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.08 }} whileHover={{ y: -4, boxShadow: "0 8px 32px -8px hsl(51 100% 50% / 0.3)" }} onClick={() => {
                      if (selectedService?.id !== service.id) setSelectedTime(null);
                      setSelectedService(service);
                      showStep(2);
                    }} className={`text-left bg-card rounded-lg border-2 p-5 shadow-card transition-colors ${selectedService?.id === service.id ? "border-secondary" : "border-border"}`}>
                      <div className="flex items-start gap-4">
                        <img src={service.image_url} alt={service.name} className="w-16 h-16 rounded-lg object-cover flex-shrink-0" />
                        <div className="flex-1 min-w-0">
                          <h3 className="font-cinzel font-bold text-foreground">{service.name}</h3>
                          <p className="text-sm text-muted-foreground line-clamp-1">{service.description}</p>
                          <div className="flex items-center justify-between mt-2">
                            <span className="text-gradient-gold font-bold">{service.price.toLocaleString()} XOF</span>
                            <span className="flex items-center gap-1 text-muted-foreground text-xs"><Clock className="h-3 w-3" /> {service.duration_minutes}min</span>
                          </div>
                        </div>
                      </div>
                    </motion.button>
                  ))}
                </div>
              </motion.div>
            )}

            {step === 2 && selectedService && (
              <motion.div key="step2" variants={stepVariants} initial="enter" animate="center" exit="exit" transition={{ duration: 0.35, ease: "easeOut" }} className="space-y-6">
                <div className="flex items-center justify-between">
                  <h2 ref={focusStep} tabIndex={-1} className="text-xl font-cinzel font-bold text-foreground scroll-mt-24">Choisissez la date et l'heure</h2>
                  <Button variant="ghost" onClick={() => showStep(1)} className="text-sm">← Changer service</Button>
                </div>
                <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} className="bg-card rounded-lg border border-secondary/30 p-4 flex items-center gap-4">
                  <img src={selectedService.image_url} alt={selectedService.name} className="w-12 h-12 rounded-lg object-cover" />
                  <div>
                    <p className="font-cinzel font-bold text-foreground text-sm">{selectedService.name}</p>
                    <p className="text-xs text-muted-foreground">{selectedService.price.toLocaleString()} XOF • {selectedService.duration_minutes}min</p>
                  </div>
                </motion.div>
                <div>
                  <p className="text-sm font-semibold text-foreground mb-3">📅 Date</p>
                  <div className="flex gap-2 overflow-x-auto pb-2 -mx-2 px-2">
                    {dates.map((date, i) => {
                      const isSelected = selectedDate && format(date, "yyyy-MM-dd") === format(selectedDate, "yyyy-MM-dd");
                      return (
                        <motion.button key={date.toISOString()} aria-label={format(date, "EEEE d MMMM", { locale: fr })} aria-pressed={Boolean(isSelected)} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.03 }} whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }} onClick={() => { setSelectedDate(date); setSelectedTime(null); }} className={`flex-shrink-0 w-16 py-3 rounded-lg text-center transition-all ${isSelected ? "gradient-gold text-primary-foreground shadow-gold" : "bg-card border border-border hover:border-secondary"}`}>
                          <p className="text-xs font-medium capitalize">{format(date, "EEE", { locale: fr })}</p>
                          <p className="text-lg font-bold">{format(date, "d")}</p>
                          <p className="text-xs capitalize">{format(date, "MMM", { locale: fr })}</p>
                        </motion.button>
                      );
                    })}
                  </div>
                </div>
                <AnimatePresence>
                  {selectedDate && (
                    <motion.div initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: "auto" }} exit={{ opacity: 0, height: 0 }} transition={{ duration: 0.3 }}>
                      <p className="text-sm font-semibold text-foreground mb-3">Heure de début · fermeture à {closingTime(selectedDate.getDay())}</p>
                      <div className="grid grid-cols-4 sm:grid-cols-6 md:grid-cols-7 gap-2">
                        {timeSlots.map((time, i) => (
                          <motion.button key={time} aria-pressed={selectedTime === time} initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: i * 0.02 }} whileHover={{ scale: 1.08 }} whileTap={{ scale: 0.95 }} onClick={() => setSelectedTime(time)} className={`py-2.5 rounded-lg text-sm font-medium transition-all ${selectedTime === time ? "gradient-gold text-primary-foreground shadow-gold" : "bg-card border border-border hover:border-secondary"}`}>
                            {time}
                          </motion.button>
                        ))}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
                {selectedDate && selectedSlot && (
                  <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="text-center pt-4">
                    <MagneticButton className="inline-block">
                      <Button variant="gold" size="lg" className="rounded-full px-10 text-lg" onClick={() => showStep(3)}>Continuer →</Button>
                    </MagneticButton>
                  </motion.div>
                )}
              </motion.div>
            )}

            {step === 3 && selectedService && selectedDate && selectedSlot && (
              <motion.div key="step3" variants={stepVariants} initial="enter" animate="center" exit="exit" transition={{ duration: 0.35, ease: "easeOut" }} className="space-y-6">
                <h2 ref={focusStep} tabIndex={-1} className="text-xl font-cinzel font-bold text-foreground text-center scroll-mt-24">Vérifiez votre réservation</h2>
                <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: 0.15 }} className="bg-card rounded-lg border border-border p-8 shadow-card max-w-lg mx-auto space-y-6">
                  <div className="space-y-4">
                    {[
                      { label: "Service", value: selectedService.name },
                      { label: "Date", value: format(selectedDate, "EEEE d MMMM yyyy", { locale: fr }), capitalize: true },
                      { label: "Heure de début", value: selectedSlot },
                      { label: "Heure de fin", value: bookingEnd(selectedSlot, selectedService.duration_minutes) },
                      { label: "Durée", value: `${selectedService.duration_minutes} min` },
                    ].map((item, i) => (
                      <motion.div key={item.label} initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.2 + i * 0.08 }} className="flex items-center justify-between py-3 border-b border-border">
                        <span className="text-muted-foreground">{item.label}</span>
                        <span className={`font-bold text-foreground ${item.capitalize ? "capitalize" : ""}`}>{item.value}</span>
                      </motion.div>
                    ))}
                    <motion.div initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.55 }} className="flex items-center justify-between py-3">
                      <span className="text-muted-foreground">Prix</span>
                      <span className="font-bold text-gradient-gold text-xl">{selectedService.price.toLocaleString()} XOF</span>
                    </motion.div>
                  </div>
                  <MagneticButton>
                    <Button variant="gold" size="lg" className="w-full" aria-disabled={confirmed} onClick={() => { if (!confirmed) setConfirmed(true); }}>Confirmer le créneau fictif</Button>
                  </MagneticButton>
                  <p role="status" className="text-sm text-center text-muted-foreground">{confirmed ? "Réservation de démonstration confirmée." : "Ce créneau est fictif et aucune demande ne sera envoyée."}</p>
                  <Button variant="ghost" onClick={() => showStep(2)} className="w-full text-sm">← Modifier la date/heure</Button>
                </motion.div>
              </motion.div>
            )}
          </AnimatePresence>

          <AnimatedSection delay={0.2} className="mt-16">
            <div className="bg-card rounded-lg border border-border p-8 shadow-card">
              <h2 className="text-2xl font-cinzel font-bold text-foreground mb-6">Informations Pratiques</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-4">
                  {[
                    { icon: Calendar, title: "Horaires d'ouverture", text: salon.horaires },
                    { icon: Phone, title: "Téléphone", text: salon.phone },
                  ].map((item) => (
                    <div key={item.title} className="flex items-start gap-3">
                      <item.icon className="h-5 w-5 text-secondary mt-0.5" />
                      <div>
                        <p className="font-semibold text-foreground">{item.title}</p>
                        <p className="text-muted-foreground text-sm">{item.text}</p>
                      </div>
                    </div>
                  ))}
                </div>
                <div className="flex items-start gap-3">
                  <MapPin className="h-5 w-5 text-secondary mt-0.5" />
                  <div>
                    <p className="font-semibold text-foreground">Quartiers desservis</p>
                    <div className="flex flex-wrap gap-1 mt-1">
                      {salon.quartiers.map((q) => <span key={q} className="px-2 py-0.5 rounded-full bg-muted text-muted-foreground text-xs">{q}</span>)}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </AnimatedSection>
        </div>
      </div>
      <SiteFooter />
    </PageTransition>
    </MotionConfig>
  );
};

export default RdvPage;
