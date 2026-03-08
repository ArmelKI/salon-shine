import { useState } from "react";
import { Plus, Trash2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { demoTransformations } from "@/lib/demo-data";
import { Transformation } from "@/lib/types";

const AdminAvantApres = () => {
  const [transformations, setTransformations] = useState<Transformation[]>(demoTransformations);
  const [showForm, setShowForm] = useState(false);
  const [form, setForm] = useState({ title: "", avant_image: "", apres_image: "" });

  const handleSave = () => {
    const newT: Transformation = {
      id: `t${Date.now()}`,
      salon_id: "1",
      avant_image: form.avant_image || "https://images.unsplash.com/photo-1580618672591-eb180b1a973f?w=500&h=600&fit=crop",
      apres_image: form.apres_image || "https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?w=500&h=600&fit=crop",
      title: form.title,
      service_id: "",
    };
    setTransformations([...transformations, newT]);
    setShowForm(false);
    setForm({ title: "", avant_image: "", apres_image: "" });
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-cinzel font-bold text-foreground">Avant / Après</h1>
          <p className="text-muted-foreground">Gérez votre galerie de transformations ({transformations.length}/50)</p>
        </div>
        <Button variant="gold" onClick={() => setShowForm(true)} disabled={transformations.length >= 50}>
          <Plus className="h-4 w-4 mr-1" /> Ajouter
        </Button>
      </div>

      {showForm && (
        <div className="bg-card rounded-lg border border-border p-6 shadow-card space-y-4">
          <h2 className="font-cinzel font-bold text-foreground">Nouvelle Transformation</h2>
          <Input placeholder="Titre (ex: Box Braids Transformation)" value={form.title} onChange={(e) => setForm({ ...form, title: e.target.value })} />
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <Input placeholder="URL image Avant" value={form.avant_image} onChange={(e) => setForm({ ...form, avant_image: e.target.value })} />
            <Input placeholder="URL image Après" value={form.apres_image} onChange={(e) => setForm({ ...form, apres_image: e.target.value })} />
          </div>
          <div className="flex gap-2">
            <Button variant="gold" onClick={handleSave}>Enregistrer</Button>
            <Button variant="outline" onClick={() => setShowForm(false)}>Annuler</Button>
          </div>
        </div>
      )}

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {transformations.map((t) => (
          <div key={t.id} className="bg-card rounded-lg border border-border overflow-hidden shadow-card">
            <div className="grid grid-cols-2 aspect-[2/1.2]">
              <div className="relative">
                <img src={t.avant_image} alt="Avant" className="w-full h-full object-cover" />
                <span className="absolute top-2 left-2 bg-foreground/70 text-background px-2 py-0.5 rounded-full text-xs">Avant</span>
              </div>
              <div className="relative">
                <img src={t.apres_image} alt="Après" className="w-full h-full object-cover" />
                <span className="absolute top-2 right-2 bg-secondary/90 text-secondary-foreground px-2 py-0.5 rounded-full text-xs">Après ✨</span>
              </div>
            </div>
            <div className="p-4 flex items-center justify-between">
              <p className="font-cinzel font-semibold text-foreground text-sm">{t.title}</p>
              <Button variant="ghost" size="icon" onClick={() => setTransformations(transformations.filter((x) => x.id !== t.id))}>
                <Trash2 className="h-4 w-4 text-destructive" />
              </Button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default AdminAvantApres;
