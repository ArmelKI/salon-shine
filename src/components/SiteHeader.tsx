import { Link, useLocation } from "react-router-dom";
import { Scissors, Menu, X } from "lucide-react";
import { useState } from "react";
import WhatsAppButton from "./WhatsAppButton";
import { demoSalon } from "@/lib/demo-data";

const SiteHeader = () => {
  const [open, setOpen] = useState(false);
  const location = useLocation();

  const links = [
    { href: "/", label: "Accueil" },
    { href: "/services", label: "Tarifs" },
    { href: "/avant-apres", label: "Avant/Après" },
    { href: "/galerie", label: "Galerie" },
    { href: "/avis", label: "Avis" },
    { href: "/rdv", label: "RDV" },
    { href: "/contact", label: "Contact" },
  ];

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-background/80 backdrop-blur-lg border-b border-border">
      <div className="container flex items-center justify-between h-16">
        <Link to="/" className="flex items-center gap-2">
          <Scissors className="h-7 w-7 text-secondary" />
          <span className="font-cinzel font-bold text-lg text-foreground">
            {demoSalon.name}
          </span>
        </Link>

        {/* Desktop nav */}
        <nav className="hidden md:flex items-center gap-5">
          {links.map((link) => (
            <Link
              key={link.href}
              to={link.href}
              className={`text-sm font-medium transition-colors hover:text-primary ${
                location.pathname === link.href
                  ? "text-primary font-semibold"
                  : "text-muted-foreground"
              }`}
            >
              {link.label}
            </Link>
          ))}
          <WhatsAppButton phone={demoSalon.whatsapp} size="sm" />
        </nav>

        {/* Mobile toggle */}
        <button className="md:hidden text-foreground" onClick={() => setOpen(!open)}>
          {open ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </div>

      {/* Mobile menu */}
      {open && (
        <div className="md:hidden bg-background border-b border-border px-4 pb-4 animate-slide-in">
          {links.map((link) => (
            <Link
              key={link.href}
              to={link.href}
              onClick={() => setOpen(false)}
              className={`block py-3 font-medium border-b border-border/50 ${
                location.pathname === link.href ? "text-primary" : "text-foreground"
              }`}
            >
              {link.label}
            </Link>
          ))}
          <div className="pt-3">
            <WhatsAppButton phone={demoSalon.whatsapp} className="w-full" />
          </div>
        </div>
      )}
    </header>
  );
};

export default SiteHeader;
