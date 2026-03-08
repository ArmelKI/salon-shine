import { Calendar, Users, DollarSign, XCircle, TrendingUp } from "lucide-react";

const stats = [
  { label: "RDV cette semaine", value: "28", icon: Calendar, color: "text-primary" },
  { label: "WhatsApp confirmés", value: "15", icon: Users, color: "text-[hsl(142,70%,40%)]" },
  { label: "Revenu estimé", value: "450k XOF", icon: DollarSign, color: "text-secondary" },
  { label: "Taux annulation", value: "2%", icon: XCircle, color: "text-destructive" },
];

const topServices = [
  { name: "Tressage Box Braids", count: 12, revenue: "150.000 XOF" },
  { name: "Coupe Femme", count: 8, revenue: "40.000 XOF" },
  { name: "Barbier Complet", count: 5, revenue: "20.000 XOF" },
  { name: "Coloration", count: 3, revenue: "45.000 XOF" },
];

const recentRdv = [
  { client: "Aminata K.", service: "Tressage Box Braids", date: "Lun 14h", status: "confirmé" },
  { client: "Fatoumata D.", service: "Coloration", date: "Mar 10h", status: "confirmé" },
  { client: "Ibrahim T.", service: "Barbier Complet", date: "Mar 16h", status: "en attente" },
  { client: "Aïcha S.", service: "Coupe Femme", date: "Mer 9h", status: "confirmé" },
];

const AdminDashboard = () => {
  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-cinzel font-bold text-foreground">Dashboard</h1>
        <p className="text-muted-foreground">Vue d'ensemble de votre salon</p>
      </div>

      {/* KPIs */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {stats.map((stat) => (
          <div key={stat.label} className="bg-card rounded-lg border border-border p-5 shadow-card">
            <div className="flex items-center justify-between mb-2">
              <stat.icon className={`h-5 w-5 ${stat.color}`} />
              <TrendingUp className="h-4 w-4 text-muted-foreground" />
            </div>
            <p className="text-2xl font-bold font-cinzel text-foreground">{stat.value}</p>
            <p className="text-xs text-muted-foreground">{stat.label}</p>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Top services */}
        <div className="bg-card rounded-lg border border-border p-6 shadow-card">
          <h2 className="font-cinzel font-bold text-lg text-foreground mb-4">Top Services</h2>
          <div className="space-y-3">
            {topServices.map((s, i) => (
              <div key={s.name} className="flex items-center justify-between py-2 border-b border-border/50 last:border-0">
                <div className="flex items-center gap-3">
                  <span className="w-6 h-6 rounded-full gradient-gold flex items-center justify-center text-xs font-bold text-primary-foreground">
                    {i + 1}
                  </span>
                  <span className="font-medium text-foreground text-sm">{s.name}</span>
                </div>
                <div className="text-right">
                  <p className="text-sm font-semibold text-foreground">{s.revenue}</p>
                  <p className="text-xs text-muted-foreground">{s.count} RDV</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Recent RDV */}
        <div className="bg-card rounded-lg border border-border p-6 shadow-card">
          <h2 className="font-cinzel font-bold text-lg text-foreground mb-4">RDV Récents</h2>
          <div className="space-y-3">
            {recentRdv.map((r) => (
              <div key={r.client + r.date} className="flex items-center justify-between py-2 border-b border-border/50 last:border-0">
                <div>
                  <p className="font-medium text-foreground text-sm">{r.client}</p>
                  <p className="text-xs text-muted-foreground">{r.service} — {r.date}</p>
                </div>
                <span className={`text-xs px-2 py-1 rounded-full font-medium ${
                  r.status === "confirmé" ? "bg-[hsl(142,70%,40%)]/10 text-[hsl(142,70%,35%)]" : "bg-secondary/20 text-secondary-foreground"
                }`}>
                  {r.status}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;
