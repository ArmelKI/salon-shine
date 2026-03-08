import { Phone } from "lucide-react";
import { Button } from "@/components/ui/button";

interface WhatsAppButtonProps {
  phone: string;
  message?: string;
  label?: string;
  className?: string;
  size?: "default" | "sm" | "lg" | "icon";
}

const WhatsAppButton = ({
  phone,
  message = "Bonjour, je souhaite prendre RDV",
  label = "RDV WhatsApp",
  className,
  size = "default",
}: WhatsAppButtonProps) => {
  const url = `https://wa.me/${phone.replace(/[^0-9]/g, "")}?text=${encodeURIComponent(message)}`;

  return (
    <Button variant="whatsapp" size={size} className={className} asChild>
      <a href={url} target="_blank" rel="noopener noreferrer">
        <Phone className="h-5 w-5" />
        {label}
      </a>
    </Button>
  );
};

export default WhatsAppButton;
