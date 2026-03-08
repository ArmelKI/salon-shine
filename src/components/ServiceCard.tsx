import { Clock, ArrowRight } from "lucide-react";
import { motion } from "framer-motion";
import { Service } from "@/lib/types";
import TiltCard from "./TiltCard";

interface ServiceCardProps {
  service: Service;
  onBook?: (service: Service) => void;
}

const ServiceCard = ({ service, onBook }: ServiceCardProps) => {
  return (
    <TiltCard tiltAmount={8} className="h-full">
      <motion.div
        whileHover={{ y: -8 }}
        transition={{ duration: 0.3, ease: "easeOut" }}
        className="group relative overflow-hidden rounded-lg border border-border bg-card shadow-card hover:shadow-gold transition-shadow h-full"
      >
        <div className="aspect-square overflow-hidden relative">
          <motion.img
            src={service.image_url}
            alt={service.name}
            className="h-full w-full object-cover"
            whileHover={{ scale: 1.12 }}
            transition={{ duration: 0.6 }}
            loading="lazy"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-foreground/70 via-foreground/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileHover={{ opacity: 1, y: 0 }}
            className="absolute bottom-4 left-4 right-4 opacity-0 group-hover:opacity-100 transition-all duration-300"
          >
            <span className="inline-flex items-center gap-1 text-background text-sm font-semibold">
              Réserver <ArrowRight className="h-4 w-4" />
            </span>
          </motion.div>
        </div>
        <div className="p-5">
          <div className="flex items-start justify-between gap-2 mb-2">
            <h3 className="font-cinzel text-lg font-bold text-foreground leading-tight">
              {service.name}
            </h3>
            <span className="text-gradient-gold font-cinzel font-bold text-lg whitespace-nowrap">
              {service.price.toLocaleString()} XOF
            </span>
          </div>
          <p className="text-muted-foreground text-sm mb-3 line-clamp-2">
            {service.description}
          </p>
          <div className="flex items-center justify-between">
            <span className="flex items-center gap-1 text-muted-foreground text-sm">
              <Clock className="h-4 w-4" />
              {service.duration_minutes}min
            </span>
            <div className="flex gap-1">
              {service.tags.slice(0, 2).map((tag) => (
                <span
                  key={tag}
                  className="px-2 py-0.5 rounded-full bg-secondary/20 text-secondary-foreground text-xs font-medium"
                >
                  {tag}
                </span>
              ))}
            </div>
          </div>
        </div>
      </motion.div>
    </TiltCard>
  );
};

export default ServiceCard;
