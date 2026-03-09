import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useStore, applyBrandColors } from "@/lib/store";
import { setAdminPassword } from "@/lib/auth";
import { toast } from "sonner";
import { motion } from "framer-motion";
import { Lock, RotateCcw } from "lucide-react";

const AdminDesign = () => {
  const { salon, setSalon, resetToDefaults } = useStore();

  const [design, setDesign] = useState({
    name: salon.name,
    slogan: salon.slogan,
    instagram: salon.instagram,
    logo_url: salon.logo_url,
    primary: salon.colors.primary,
    secondary: salon.colors.secondary,
    accent: salon.colors.accent,
  });

  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");

  // Live preview of colors as user changes them
  useEffect(() => {
    if (design.primary && design.secondary && design.accent) {
      applyBrandColors(design.primary, design.secondary, design.accent);
    }
  }, [design.primary, design.secondary, design.accent]);

  const handlePublish = () => {
    setSalon({
      ...salon,
      name: design.name,
      slogan: design.slogan,
      instagram: design.instagram,
      logo_url: design.logo_url,
      colors: {
        primary: design.primary,
        secondary: design.secondary,
        accent: design.accent,
      },
    });
    toast.success("Site publié avec succès ! 🎉");
  };

  const handleChangePassword = () => {
    if (newPassword.length < 4) {
      toast.error("Le mot de passe doit avoir au moins 4 caractères");
      return;
    }
    if (newPassword !== confirmPassword) {
      toast.error("Les mots de passe ne correspondent pas");
      return;
    }
    setAdminPassword(newPassword);
    toast.success("Mot de passe admin modifié !");
    setNewPassword("");
    setConfirmPassword("");
  };

  const handleReset = () => {
    resetToDefaults();
    setDesign({
      name: "Salon Beauté Divine",
      slogan: "Coiffure de rêve à Ouagadougou",
      instagram: "https://instagram.com/beaute_divine_ouaga",
      logo_url: "",
      primary: "#8B4513",
      secondary: "#FFD700",
      accent: "#C71585",
    });
    toast.success("Données réinitialisées aux valeurs par défaut");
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
          <Input value={design.logo_url} onChange={(e) => setDesign({ ...design, logo_url: e.target.value })} placeholder="https://..." />
        </div>
        <div className="space-y-2">
          <label className="text-sm font-semibold text-foreground">Lien Instagram</label>
          <Input value={design.instagram} onChange={(e) => setDesign({ ...design, instagram: e.target.value })} />
        </div>

        <div className="space-y-3">
          <label className="text-sm font-semibold text-foreground">Couleurs personnalisées (aperçu en direct)</label>
          <div className="grid grid-cols-3 gap-4">
            {[
              { key: "primary" as const, label: "Primaire" },
              { key: "secondary" as const, label: "Secondaire" },
              { key: "accent" as const, label: "Accent" },
            ].map(({ key, label }) => (
              <div key={key} className="space-y-1">
                <label className="text-xs text-muted-foreground">{label}</label>
                <div className="flex gap-2 items-center">
                  <input
                    type="color"
                    value={design[key]}
                    onChange={(e) => setDesign({ ...design, [key]: e.target.value })}
                    className="w-10 h-10 rounded cursor-pointer border border-border"
                  />
                  <span className="text-xs text-muted-foreground font-mono">{design[key]}</span>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="pt-4 border-t border-border space-y-3">
          <Button variant="gold" onClick={handlePublish} className="w-full text-lg py-6 font-cinzel">
            🚀 PUBLIER LE SITE
          </Button>
          <p className="text-xs text-center text-muted-foreground">
            Les modifications seront visibles immédiatement et sauvegardées localement
          </p>
        </div>
      </div>

      {/* Sécurité */}
      <div className="bg-card rounded-lg border border-border p-6 shadow-card space-y-4">
        <h2 className="font-cinzel font-bold text-foreground flex items-center gap-2">
          <Lock className="h-5 w-5" /> Sécurité
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div className="space-y-2">
            <label className="text-sm font-semibold text-foreground">Nouveau mot de passe</label>
            <Input type="password" value={newPassword} onChange={(e) => setNewPassword(e.target.value)} placeholder="Min. 4 caractères" />
          </div>
          <div className="space-y-2">
            <label className="text-sm font-semibold text-foreground">Confirmer</label>
            <Input type="password" value={confirmPassword} onChange={(e) => setConfirmPassword(e.target.value)} placeholder="Confirmer le mot de passe" />
          </div>
        </div>
        <Button variant="outline" onClick={handleChangePassword} disabled={!newPassword || !confirmPassword}>
          Modifier le mot de passe admin
        </Button>
      </div>

      {/* Réinitialisation */}
      <motion.div className="bg-destructive/5 rounded-lg border border-destructive/20 p-6 space-y-3">
        <h2 className="font-cinzel font-bold text-destructive flex items-center gap-2">
          <RotateCcw className="h-5 w-5" /> Zone dangereuse
        </h2>
        <p className="text-sm text-muted-foreground">
          Réinitialiser toutes les données (services, galerie, transformations, design) aux valeurs par défaut. Cette action est irréversible.
        </p>
        <Button variant="destructive" onClick={handleReset}>
          Réinitialiser les données
        </Button>
      </motion.div>
    </div>
  );
};

export default AdminDesign;
