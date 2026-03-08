import { Star } from "lucide-react";
import { motion } from "framer-motion";
import { Review } from "@/lib/demo-data";

const TestimonialCard = ({ review }: { review: Review }) => {
  return (
    <motion.div
      whileHover={{ y: -4, boxShadow: "0 8px 32px -8px hsl(51 100% 50% / 0.3)" }}
      transition={{ duration: 0.3 }}
      className="bg-card rounded-lg border border-border p-6 shadow-card"
    >
      <div className="flex items-center gap-3 mb-4">
        <img
          src={review.avatar}
          alt={review.name}
          className="w-12 h-12 rounded-full object-cover border-2 border-secondary"
          loading="lazy"
        />
        <div>
          <p className="font-cinzel font-bold text-foreground">{review.name}</p>
          <p className="text-muted-foreground text-xs">{review.date}</p>
        </div>
      </div>
      <div className="flex gap-0.5 mb-3">
        {Array.from({ length: 5 }).map((_, i) => (
          <Star
            key={i}
            className={`h-4 w-4 ${i < review.rating ? "text-secondary fill-secondary" : "text-muted"}`}
          />
        ))}
      </div>
      <p className="text-foreground text-sm leading-relaxed mb-3">"{review.text}"</p>
      <span className="text-xs px-2 py-1 rounded-full bg-secondary/20 text-secondary-foreground font-medium">
        {review.service}
      </span>
    </motion.div>
  );
};

export default TestimonialCard;
