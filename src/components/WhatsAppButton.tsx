import { Calendar } from "lucide-react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";

export default function BookingDemoLink({ className, size = "default" }: {
  phone?: string;
  message?: string;
  label?: string;
  className?: string;
  size?: "default" | "sm" | "lg" | "icon";
}) {
  return <Button variant="gold" size={size} className={className} asChild>
    <Link to="/rdv"><Calendar className="h-5 w-5" /> Essayer la réservation</Link>
  </Button>;
}
