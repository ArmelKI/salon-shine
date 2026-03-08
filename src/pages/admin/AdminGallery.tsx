import { useState } from "react";
import { Plus, Trash2, Image } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { demoGalleryImages } from "@/lib/demo-data";
import { toast } from "sonner";

interface GalleryImage {
  id: string;
  url: string;
  caption: string;
}

const AdminGallery = () => {
  const [images, setImages] = useState<GalleryImage[]>(demoGalleryImages);
  const [showForm, setShowForm] = useState(false);
  const [form, setForm] = useState({ url: "", caption: "" });

  const handleAdd = () => {
    if (!form.url && !form.caption) return;
    const newImg: GalleryImage = {
      id: `g${Date.now()}`,
      url: form.url || "https://images.unsplash.com/photo-1560066984-138dadb4c035?w=600&h=600&fit=crop",
      caption: form.caption,
    };
    setImages([...images, newImg]);
    setShowForm(false);
    setForm({ url: "", caption: "" });
    toast.success("Image ajoutée à la galerie !");
  };

  const handleDelete = (id: string) => {
    setImages(images.filter((img) => img.id !== id));
    toast.success("Image supprimée");
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-cinzel font-bold text-foreground">Galerie</h1>
          <p className="text-muted-foreground">Gérez les photos de votre salon ({images.length} photos)</p>
        </div>
        <Button variant="gold" onClick={() => setShowForm(true)}>
          <Plus className="h-4 w-4 mr-1" /> Ajouter
        </Button>
      </div>

      {showForm && (
        <div className="bg-card rounded-lg border border-border p-6 shadow-card space-y-4">
          <h2 className="font-cinzel font-bold text-foreground">Nouvelle Photo</h2>
          <Input placeholder="URL de l'image" value={form.url} onChange={(e) => setForm({ ...form, url: e.target.value })} />
          <Input placeholder="Légende (ex: Box braids style)" value={form.caption} onChange={(e) => setForm({ ...form, caption: e.target.value })} />
          <div className="flex gap-2">
            <Button variant="gold" onClick={handleAdd}>Ajouter</Button>
            <Button variant="outline" onClick={() => setShowForm(false)}>Annuler</Button>
          </div>
        </div>
      )}

      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
        {images.map((img) => (
          <div key={img.id} className="group relative rounded-lg overflow-hidden border border-border shadow-card">
            <img src={img.url} alt={img.caption} className="w-full aspect-square object-cover" />
            <div className="absolute inset-0 bg-foreground/0 group-hover:bg-foreground/50 transition-colors flex items-center justify-center">
              <Button
                variant="destructive"
                size="icon"
                className="opacity-0 group-hover:opacity-100 transition-opacity"
                onClick={() => handleDelete(img.id)}
              >
                <Trash2 className="h-4 w-4" />
              </Button>
            </div>
            {img.caption && (
              <div className="absolute bottom-0 left-0 right-0 bg-foreground/70 text-background px-3 py-2 text-xs font-medium">
                {img.caption}
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
};

export default AdminGallery;
