import { Star, Quote } from "lucide-react";
import { motion } from "framer-motion";
import { Review } from "@/lib/demo-data";

const TestimonialCard = ({ review }: { review: Review }) => {
  return (
    <motion.div
      whileHover={{ y: -6, boxShadow: "0 12px 40px -8px hsl(51 100% 50% / 0.3)" }}
      transition={{ duration: 0.3 }}
      className="bg-card rounded-lg border border-border p-6 shadow-card relative overflow-hidden group"
    >
      {/* Decorative quote */}
      <Quote className="absolute top-3 right-3 h-8 w-8 text-secondary/10 group-hover:text-secondary/20 transition-colors" />
      
      <div className="flex items-center gap-3 mb-4">
        <motion.img
          whileHover={{ scale: 1.1 }}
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
          <motion.div
            key={i}
            initial={{ opacity: 0, scale: 0 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.08 }}
          >
            <Star
              className={`h-4 w-4 ${i < review.rating ? "text-secondary fill-secondary" : "text-muted"}`}
            />
          </motion.div>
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
