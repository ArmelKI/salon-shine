import { Link, useLocation, Outlet } from "react-router-dom";
import { LayoutDashboard, Scissors, ImageIcon, Calendar, Palette, ArrowLeft, Camera, LogOut, Moon, Sun } from "lucide-react";
import { useState } from "react";
import { useTheme } from "next-themes";
import { motion } from "framer-motion";
import AdminLogin from "@/pages/admin/AdminLogin";
import { isAuthenticated, logout } from "@/lib/auth";
import { toast } from "sonner";

const adminLinks = [
  { href: "/admin", label: "Dashboard", icon: LayoutDashboard },
  { href: "/admin/services", label: "Services", icon: Scissors },
  { href: "/admin/avant-apres", label: "Avant/Après", icon: ImageIcon },
  { href: "/admin/galerie", label: "Galerie", icon: Camera },
  { href: "/admin/rdv", label: "RDV & Contact", icon: Calendar },
  { href: "/admin/design", label: "Design", icon: Palette },
];

const AdminLayout = () => {
  const location = useLocation();
  const [authed, setAuthed] = useState(isAuthenticated());
  const { theme, setTheme } = useTheme();

  const handleLogout = () => {
    logout();
    setAuthed(false);
    toast.success("Déconnecté avec succès");
  };

  if (!authed) {
    return <AdminLogin onLogin={() => setAuthed(true)} />;
  }

  return (
    <div className="flex min-h-screen bg-background">
      {/* Sidebar */}
      <aside className="w-64 bg-sidebar text-sidebar-foreground border-r border-sidebar-border hidden md:flex flex-col">
        <div className="p-6 border-b border-sidebar-border">
          <Link to="/" className="flex items-center gap-2 text-sidebar-primary mb-1">
            <Scissors className="h-5 w-5" />
            <span className="font-cinzel font-bold">CoiffureBF</span>
          </Link>
          <p className="text-xs text-sidebar-foreground/60">Panel Administration</p>
        </div>

        <nav className="flex-1 p-4 space-y-1">
          {adminLinks.map((link) => {
            const isActive = location.pathname === link.href;
            return (
              <Link
                key={link.href}
                to={link.href}
                className={`flex items-center gap-3 px-4 py-3 rounded-lg text-sm font-medium transition-colors ${
                  isActive
                    ? "bg-sidebar-accent text-sidebar-primary"
                    : "text-sidebar-foreground/70 hover:bg-sidebar-accent hover:text-sidebar-foreground"
                }`}
              >
                <link.icon className="h-5 w-5" />
                {link.label}
              </Link>
            );
          })}
        </nav>

        <div className="p-4 border-t border-sidebar-border space-y-2">
          {/* Dark mode toggle */}
          <motion.button
            whileTap={{ scale: 0.95 }}
            onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
            className="flex items-center gap-2 text-sm text-sidebar-foreground/60 hover:text-sidebar-foreground w-full px-2 py-2 rounded-lg hover:bg-sidebar-accent transition-colors"
          >
            {theme === "dark" ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
            {theme === "dark" ? "Mode clair" : "Mode sombre"}
          </motion.button>

          <Link to="/" className="flex items-center gap-2 text-sm text-sidebar-foreground/60 hover:text-sidebar-foreground px-2 py-2 rounded-lg hover:bg-sidebar-accent transition-colors">
            <ArrowLeft className="h-4 w-4" /> Retour au site
          </Link>

          <motion.button
            whileTap={{ scale: 0.95 }}
            onClick={handleLogout}
            className="flex items-center gap-2 text-sm text-destructive/70 hover:text-destructive w-full px-2 py-2 rounded-lg hover:bg-destructive/10 transition-colors"
          >
            <LogOut className="h-4 w-4" />
            Déconnexion
          </motion.button>
        </div>
      </aside>

      {/* Mobile header */}
      <div className="md:hidden fixed top-0 left-0 right-0 z-50 bg-sidebar text-sidebar-foreground border-b border-sidebar-border">
        <div className="flex items-center gap-2 p-3 overflow-x-auto">
          {adminLinks.map((link) => {
            const isActive = location.pathname === link.href;
            return (
              <Link
                key={link.href}
                to={link.href}
                className={`flex items-center gap-1.5 px-3 py-2 rounded-lg text-xs font-medium whitespace-nowrap flex-shrink-0 ${
                  isActive ? "bg-sidebar-accent text-sidebar-primary" : "text-sidebar-foreground/70"
                }`}
              >
                <link.icon className="h-4 w-4" />
                {link.label}
              </Link>
            );
          })}
          <div className="flex-shrink-0 flex items-center gap-1 ml-auto pl-2 border-l border-sidebar-border">
            <button
              onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
              className="p-2 rounded-lg text-sidebar-foreground/70 hover:bg-sidebar-accent"
            >
              {theme === "dark" ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
            </button>
            <button
              onClick={handleLogout}
              className="p-2 rounded-lg text-destructive/70 hover:bg-destructive/10"
            >
              <LogOut className="h-4 w-4" />
            </button>
          </div>
        </div>
      </div>

      {/* Content */}
      <main className="flex-1 md:p-8 p-4 pt-20 md:pt-8 overflow-auto">
        <Outlet />
      </main>
    </div>
  );
};

export default AdminLayout;
