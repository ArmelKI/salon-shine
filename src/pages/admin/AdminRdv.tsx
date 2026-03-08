import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { demoSalon } from "@/lib/demo-data";
import { toast } from "sonner";

const AdminRdv = () => {
  const [settings, setSettings] = useState({
    whatsapp: demoSalon.whatsapp,
    phone: demoSalon.phone,
    google_calendar: demoSalon.google_calendar,
    horaires: demoSalon.horaires,
    quartiers: demoSalon.quartiers.join(", "),
    message_rdv: "Bonjour, votre RDV [service] le [date] à [heure] est confirmé !",
  });

  const handleSave = () => {
    toast.success("Paramètres RDV enregistrés !");
  };

  return (
    <div className="space-y-6 max-w-2xl">
      <div>
        <h1 className="text-3xl font-cinzel font-bold text-foreground">RDV & Contact</h1>
        <p className="text-muted-foreground">Configurez vos informations de contact et RDV</p>
      </div>

      <div className="bg-card rounded-lg border border-border p-6 shadow-card space-y-5">
        <div className="space-y-2">
          <label className="text-sm font-semibold text-foreground">WhatsApp RDV *</label>
          <Input value={settings.whatsapp} onChange={(e) => setSettings({ ...settings, whatsapp: e.target.value })} placeholder="+226 XX XX XX XX" />
        </div>
        <div className="space-y-2">
          <label className="text-sm font-semibold text-foreground">Téléphone salon *</label>
          <Input value={settings.phone} onChange={(e) => setSettings({ ...settings, phone: e.target.value })} />
        </div>
        <div className="space-y-2">
          <label className="text-sm font-semibold text-foreground">Google Calendar ID</label>
          <Input value={settings.google_calendar} onChange={(e) => setSettings({ ...settings, google_calendar: e.target.value })} placeholder="ID du calendrier Google" />
          <p className="text-xs text-muted-foreground">Intégrez votre calendrier Google pour afficher les disponibilités</p>
        </div>
        <div className="space-y-2">
          <label className="text-sm font-semibold text-foreground">Horaires d'ouverture</label>
          <Input value={settings.horaires} onChange={(e) => setSettings({ ...settings, horaires: e.target.value })} />
        </div>
        <div className="space-y-2">
          <label className="text-sm font-semibold text-foreground">Quartiers couverts</label>
          <Input value={settings.quartiers} onChange={(e) => setSettings({ ...settings, quartiers: e.target.value })} placeholder="Centre, Nagrin, Karpala..." />
        </div>
        <div className="space-y-2">
          <label className="text-sm font-semibold text-foreground">Message RDV automatique</label>
          <Input value={settings.message_rdv} onChange={(e) => setSettings({ ...settings, message_rdv: e.target.value })} />
          <p className="text-xs text-muted-foreground">Variables : [service], [date], [heure], [client]</p>
        </div>

        <Button variant="gold" onClick={handleSave} className="w-full">Enregistrer</Button>
      </div>
    </div>
  );
};

export default AdminRdv;
