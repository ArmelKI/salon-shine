import { useState } from "react";
import { Plus, Pencil, Trash2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { demoServices } from "@/lib/demo-data";
import { Service } from "@/lib/types";

const AdminServices = () => {
  const [services, setServices] = useState<Service[]>(demoServices);
  const [editing, setEditing] = useState<Service | null>(null);
  const [showForm, setShowForm] = useState(false);
  const [form, setForm] = useState({ name: "", price: "", duration_minutes: "", description: "", tags: "" });

  const handleSave = () => {
    const newService: Service = {
      id: editing?.id || `s${Date.now()}`,
      salon_id: "1",
      name: form.name,
      price: parseInt(form.price) || 0,
      duration_minutes: parseInt(form.duration_minutes) || 0,
      description: form.description,
      image_url: "https://images.unsplash.com/photo-1560066984-138dadb4c035?w=400&h=400&fit=crop",
      tags: form.tags.split(",").map((t) => t.trim()).filter(Boolean),
    };
    if (editing) {
      setServices(services.map((s) => (s.id === editing.id ? newService : s)));
    } else {
      setServices([...services, newService]);
    }
    setShowForm(false);
    setEditing(null);
    setForm({ name: "", price: "", duration_minutes: "", description: "", tags: "" });
  };

  const handleEdit = (s: Service) => {
    setEditing(s);
    setForm({ name: s.name, price: String(s.price), duration_minutes: String(s.duration_minutes), description: s.description, tags: s.tags.join(", ") });
    setShowForm(true);
  };

  const handleDelete = (id: string) => setServices(services.filter((s) => s.id !== id));

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-cinzel font-bold text-foreground">Services</h1>
          <p className="text-muted-foreground">Gérez vos prestations et tarifs</p>
        </div>
        <Button variant="gold" onClick={() => { setShowForm(true); setEditing(null); setForm({ name: "", price: "", duration_minutes: "", description: "", tags: "" }); }}>
          <Plus className="h-4 w-4 mr-1" /> Ajouter
        </Button>
      </div>

      {showForm && (
        <div className="bg-card rounded-lg border border-border p-6 shadow-card space-y-4">
          <h2 className="font-cinzel font-bold text-foreground">{editing ? "Modifier" : "Nouveau"} Service</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <Input placeholder="Nom du service" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} />
            <Input placeholder="Prix (XOF)" type="number" value={form.price} onChange={(e) => setForm({ ...form, price: e.target.value })} />
            <Input placeholder="Durée (minutes)" type="number" value={form.duration_minutes} onChange={(e) => setForm({ ...form, duration_minutes: e.target.value })} />
            <Input placeholder="Tags (femme, tressage...)" value={form.tags} onChange={(e) => setForm({ ...form, tags: e.target.value })} />
          </div>
          <Input placeholder="Description courte" value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })} />
          <div className="flex gap-2">
            <Button variant="gold" onClick={handleSave}>Enregistrer</Button>
            <Button variant="outline" onClick={() => { setShowForm(false); setEditing(null); }}>Annuler</Button>
          </div>
        </div>
      )}

      <div className="bg-card rounded-lg border border-border overflow-hidden shadow-card">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="bg-muted">
                <th className="text-left p-4 font-cinzel text-sm text-foreground">Service</th>
                <th className="text-right p-4 font-cinzel text-sm text-foreground">Prix</th>
                <th className="text-right p-4 font-cinzel text-sm text-foreground">Durée</th>
                <th className="text-left p-4 font-cinzel text-sm text-foreground hidden md:table-cell">Tags</th>
                <th className="text-right p-4 font-cinzel text-sm text-foreground">Actions</th>
              </tr>
            </thead>
            <tbody>
              {services.map((s, i) => (
                <tr key={s.id} className={i % 2 === 0 ? "bg-card" : "bg-muted/30"}>
                  <td className="p-4">
                    <div className="flex items-center gap-3">
                      <img src={s.image_url} alt={s.name} className="w-10 h-10 rounded-md object-cover" />
                      <div>
                        <p className="font-medium text-foreground text-sm">{s.name}</p>
                        <p className="text-xs text-muted-foreground line-clamp-1">{s.description}</p>
                      </div>
                    </div>
                  </td>
                  <td className="p-4 text-right font-bold text-gradient-gold text-sm">{s.price.toLocaleString()} XOF</td>
                  <td className="p-4 text-right text-muted-foreground text-sm">{s.duration_minutes}min</td>
                  <td className="p-4 hidden md:table-cell">
                    <div className="flex gap-1">{s.tags.map((t) => <span key={t} className="px-2 py-0.5 rounded-full bg-secondary/20 text-xs">{t}</span>)}</div>
                  </td>
                  <td className="p-4 text-right">
                    <div className="flex justify-end gap-1">
                      <Button variant="ghost" size="icon" onClick={() => handleEdit(s)}><Pencil className="h-4 w-4" /></Button>
                      <Button variant="ghost" size="icon" onClick={() => handleDelete(s.id)}><Trash2 className="h-4 w-4 text-destructive" /></Button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default AdminServices;
