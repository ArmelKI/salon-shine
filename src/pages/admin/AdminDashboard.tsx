import { TrendingUp, Users, CalendarCheck, DollarSign, XCircle, Star, ArrowUpRight } from "lucide-react";
import { motion } from "framer-motion";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
} from "recharts";

const stats = [
  { label: "RDV ce mois", value: "47", icon: CalendarCheck, color: "text-secondary", bg: "bg-secondary/10", trend: "+12%" },
  { label: "Confirmés WhatsApp", value: "38", icon: Users, color: "text-accent", bg: "bg-accent/10", trend: "+8%" },
  { label: "Chiffre d'affaires", value: "312 500 XOF", icon: DollarSign, color: "text-primary", bg: "bg-primary/10", trend: "+15%" },
  { label: "Annulations", value: "3", icon: XCircle, color: "text-destructive", bg: "bg-destructive/10", trend: "-2%" },
];

const weeklyData = [
  { jour: "Lun", rdv: 8 },
  { jour: "Mar", rdv: 12 },
  { jour: "Mer", rdv: 7 },
  { jour: "Jeu", rdv: 10 },
  { jour: "Ven", rdv: 15 },
  { jour: "Sam", rdv: 18 },
  { jour: "Dim", rdv: 6 },
];

const servicesPie = [
  { name: "Tressage", value: 35, color: "hsl(51, 100%, 50%)" },
  { name: "Barbier", value: 22, color: "hsl(28, 75%, 30%)" },
  { name: "Coloration", value: 18, color: "hsl(322, 80%, 44%)" },
  { name: "Coupe", value: 15, color: "hsl(28, 60%, 55%)" },
  { name: "Lissage", value: 10, color: "hsl(20, 20%, 40%)" },
];

const recentRdv = [
  { client: "Aminata K.", service: "Box Braids", date: "Aujourd'hui 10h", status: "confirmé" },
  { client: "Ibrahim S.", service: "Barbier Complet", date: "Aujourd'hui 11h30", status: "confirmé" },
  { client: "Fatou D.", service: "Coloration", date: "Demain 9h", status: "en attente" },
  { client: "Mariam O.", service: "Lissage Kératine", date: "Demain 14h", status: "confirmé" },
  { client: "Salimata B.", service: "Cornrows", date: "Ven 10h", status: "annulé" },
];

const statusStyle: Record<string, string> = {
  confirmé: "bg-secondary/20 text-secondary-foreground",
  "en attente": "bg-primary/20 text-primary",
  annulé: "bg-destructive/20 text-destructive",
};

const CustomTooltip = ({ active, payload, label }: any) => {
  if (!active || !payload?.length) return null;
  return (
    <div className="bg-card border border-border rounded-lg p-3 shadow-card text-sm">
      <p className="font-cinzel font-bold text-foreground mb-1">{label}</p>
      {payload.map((p: any) => (
        <p key={p.name} style={{ color: p.color }}>
          {p.value} RDV
        </p>
      ))}
    </div>
  );
};

const AdminDashboard = () => {
  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-cinzel font-bold text-foreground">Dashboard</h1>
        <p className="text-muted-foreground mt-1">Vue d'ensemble de votre salon</p>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
        {stats.map((stat, i) => (
          <motion.div
            key={stat.label}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.08, type: "spring", stiffness: 150 }}
            whileHover={{ y: -3 }}
            className="bg-card rounded-xl border border-border p-5 shadow-card"
          >
            <div className="flex items-start justify-between">
              <div className={`p-2.5 rounded-lg ${stat.bg}`}>
                <stat.icon className={`h-5 w-5 ${stat.color}`} />
              </div>
              <span className={`text-xs font-semibold flex items-center gap-0.5 ${stat.trend.startsWith("+") ? "text-secondary" : "text-destructive"}`}>
                <ArrowUpRight className="h-3 w-3" />
                {stat.trend}
              </span>
            </div>
            <div className="mt-3">
              <p className="text-2xl font-cinzel font-bold text-foreground">{stat.value}</p>
              <p className="text-muted-foreground text-sm mt-0.5">{stat.label}</p>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Charts row */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Bar chart */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="lg:col-span-2 bg-card rounded-xl border border-border p-5 shadow-card"
        >
          <div className="flex items-center justify-between mb-4">
            <div>
              <h2 className="font-cinzel font-bold text-foreground">RDV cette semaine</h2>
              <p className="text-muted-foreground text-sm">76 rendez-vous au total</p>
            </div>
            <TrendingUp className="h-5 w-5 text-secondary" />
          </div>
          <ResponsiveContainer width="100%" height={220}>
            <BarChart data={weeklyData} barGap={4}>
              <XAxis dataKey="jour" tick={{ fontSize: 12, fill: "hsl(20, 10%, 45%)", fontFamily: "Cinzel" }} axisLine={false} tickLine={false} />
              <YAxis hide />
              <Tooltip content={<CustomTooltip />} cursor={{ fill: "hsl(30, 30%, 92%)" }} />
              <Bar dataKey="rdv" name="rdv" fill="hsl(51, 100%, 50%)" radius={[6, 6, 0, 0]} maxBarSize={40} />
            </BarChart>
          </ResponsiveContainer>
        </motion.div>

        {/* Pie chart */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="bg-card rounded-xl border border-border p-5 shadow-card"
        >
          <div className="mb-4">
            <h2 className="font-cinzel font-bold text-foreground">Top Services</h2>
            <p className="text-muted-foreground text-sm">Répartition du mois</p>
          </div>
          <ResponsiveContainer width="100%" height={180}>
            <PieChart>
              <Pie
                data={servicesPie}
                cx="50%"
                cy="50%"
                innerRadius={50}
                outerRadius={75}
                paddingAngle={3}
                dataKey="value"
              >
                {servicesPie.map((entry, i) => (
                  <Cell key={i} fill={entry.color} />
                ))}
              </Pie>
              <Tooltip
                formatter={(v) => [`${v}%`, ""]}
                contentStyle={{
                  background: "hsl(30, 50%, 98%)",
                  border: "1px solid hsl(30, 25%, 88%)",
                  borderRadius: "0.5rem",
                  fontFamily: "Cinzel",
                }}
              />
            </PieChart>
          </ResponsiveContainer>
          <div className="space-y-1.5 mt-2">
            {servicesPie.map((s) => (
              <div key={s.name} className="flex items-center justify-between text-xs">
                <div className="flex items-center gap-1.5">
                  <span className="w-2.5 h-2.5 rounded-full shrink-0" style={{ background: s.color }} />
                  <span className="text-muted-foreground">{s.name}</span>
                </div>
                <span className="font-semibold text-foreground">{s.value}%</span>
              </div>
            ))}
          </div>
        </motion.div>
      </div>

      {/* Recent RDV */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.5 }}
        className="bg-card rounded-xl border border-border shadow-card overflow-hidden"
      >
        <div className="flex items-center justify-between p-5 border-b border-border">
          <div>
            <h2 className="font-cinzel font-bold text-foreground">RDV Récents</h2>
            <p className="text-muted-foreground text-sm">5 derniers rendez-vous</p>
          </div>
          <Star className="h-5 w-5 text-secondary" />
        </div>
        <div className="divide-y divide-border">
          {recentRdv.map((rdv, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.55 + i * 0.06 }}
              className="flex items-center justify-between p-4 hover:bg-muted/40 transition-colors"
            >
              <div className="flex items-center gap-3">
                <div className="w-9 h-9 rounded-full bg-muted flex items-center justify-center font-cinzel font-bold text-foreground text-sm shrink-0">
                  {rdv.client[0]}
                </div>
                <div>
                  <p className="font-medium text-foreground text-sm">{rdv.client}</p>
                  <p className="text-muted-foreground text-xs">{rdv.service}</p>
                </div>
              </div>
              <div className="text-right">
                <p className="text-muted-foreground text-xs mb-1">{rdv.date}</p>
                <span className={`text-xs px-2 py-0.5 rounded-full font-medium ${statusStyle[rdv.status]}`}>
                  {rdv.status}
                </span>
              </div>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </div>
  );
};

export default AdminDashboard;
