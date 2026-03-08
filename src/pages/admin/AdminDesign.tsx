import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { demoSalon } from "@/lib/demo-data";
import { toast } from "sonner";

const AdminDesign = () => {
  const [design, setDesign] = useState({
    name: demoSalon.name,
    slogan: demoSalon.slogan,
    instagram: demoSalon.instagram,
    primary: demoSalon.colors.primary,
    secondary: demoSalon.colors.secondary,
    accent: demoSalon.colors.accent,
  });

  const handlePublish = () => {
    toast.success("Site publié avec succès ! 🎉");
  };

  return (
    <div className="space-y-6 max-w-2xl">
      <div>
        <h1 className="text-3xl font-cinzel font-bold text-foreground">Design & Branding</h1>
        <p className="text-muted-foreground">Personnalisez l'apparence de votre site</p>
      </div>

      <div className="bg-card rounded-lg border border-border p-6 shadow-card space-y-5">
        <div className="space-y-2">
          <label className="text-sm font-semibold text-foreground">Nom du salon</label>
          <Input value={design.name} onChange={(e) => setDesign({ ...design, name: e.target.value })} />
        </div>
        <div className="space-y-2">
          <label className="text-sm font-semibold text-foreground">Slogan</label>
          <Input value={design.slogan} onChange={(e) => setDesign({ ...design, slogan: e.target.value })} />
        </div>
        <div className="space-y-2">
          <label className="text-sm font-semibold text-foreground">Logo (URL 400x150)</label>
          <Input placeholder="https://..." />
        </div>
        <div className="space-y-2">
          <label className="text-sm font-semibold text-foreground">Lien Instagram</label>
          <Input value={design.instagram} onChange={(e) => setDesign({ ...design, instagram: e.target.value })} />
        </div>

        <div className="space-y-3">
          <label className="text-sm font-semibold text-foreground">Couleurs personnalisées</label>
          <div className="grid grid-cols-3 gap-4">
            <div className="space-y-1">
              <label className="text-xs text-muted-foreground">Primaire</label>
              <div className="flex gap-2 items-center">
                <input type="color" value={design.primary} onChange={(e) => setDesign({ ...design, primary: e.target.value })} className="w-10 h-10 rounded cursor-pointer" />
                <span className="text-xs text-muted-foreground">{design.primary}</span>
              </div>
            </div>
            <div className="space-y-1">
              <label className="text-xs text-muted-foreground">Secondaire</label>
              <div className="flex gap-2 items-center">
                <input type="color" value={design.secondary} onChange={(e) => setDesign({ ...design, secondary: e.target.value })} className="w-10 h-10 rounded cursor-pointer" />
                <span className="text-xs text-muted-foreground">{design.secondary}</span>
              </div>
            </div>
            <div className="space-y-1">
              <label className="text-xs text-muted-foreground">Accent</label>
              <div className="flex gap-2 items-center">
                <input type="color" value={design.accent} onChange={(e) => setDesign({ ...design, accent: e.target.value })} className="w-10 h-10 rounded cursor-pointer" />
                <span className="text-xs text-muted-foreground">{design.accent}</span>
              </div>
            </div>
          </div>
        </div>

        <div className="pt-4 border-t border-border space-y-3">
          <Button variant="gold" onClick={handlePublish} className="w-full text-lg py-6 font-cinzel">
            🚀 PUBLIER LE SITE
          </Button>
          <p className="text-xs text-center text-muted-foreground">
            Les modifications seront visibles immédiatement sur votre site
          </p>
        </div>
      </div>
    </div>
  );
};

export default AdminDesign;
