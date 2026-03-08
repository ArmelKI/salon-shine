import { useState, useRef, useCallback } from "react";
import { motion } from "framer-motion";
import { Transformation } from "@/lib/types";

interface BeforeAfterSliderProps {
  transformation: Transformation;
}

const BeforeAfterSlider = ({ transformation }: BeforeAfterSliderProps) => {
  const [sliderPosition, setSliderPosition] = useState(50);
  const containerRef = useRef<HTMLDivElement>(null);
  const isDragging = useRef(false);

  const updatePosition = useCallback((clientX: number) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const x = Math.max(0, Math.min(clientX - rect.left, rect.width));
    setSliderPosition((x / rect.width) * 100);
  }, []);

  const handleMouseDown = () => { isDragging.current = true; };
  const handleMouseUp = () => { isDragging.current = false; };
  const handleMouseMove = (e: React.MouseEvent) => {
    if (isDragging.current) updatePosition(e.clientX);
  };
  const handleTouchMove = (e: React.TouchEvent) => {
    updatePosition(e.touches[0].clientX);
  };

  return (
    <motion.div
      className="space-y-3"
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5 }}
    >
      <motion.div
        ref={containerRef}
        whileHover={{ scale: 1.02 }}
        transition={{ duration: 0.3 }}
        className="relative w-full aspect-[4/5] rounded-lg overflow-hidden cursor-col-resize select-none shadow-card"
        onMouseDown={handleMouseDown}
        onMouseUp={handleMouseUp}
        onMouseLeave={handleMouseUp}
        onMouseMove={handleMouseMove}
        onTouchMove={handleTouchMove}
      >
        {/* After image (full) */}
        <img
          src={transformation.apres_image}
          alt="Après"
          className="absolute inset-0 w-full h-full object-cover"
        />
        {/* Before image (clipped) */}
        <div
          className="absolute inset-0 overflow-hidden"
          style={{ width: `${sliderPosition}%` }}
        >
          <img
            src={transformation.avant_image}
            alt="Avant"
            className="absolute inset-0 w-full h-full object-cover"
            style={{ width: containerRef.current?.offsetWidth || "100%" }}
          />
        </div>
        {/* Slider line */}
        <div
          className="absolute top-0 bottom-0 w-1 bg-secondary shadow-gold z-10"
          style={{ left: `${sliderPosition}%`, transform: "translateX(-50%)" }}
        >
          <motion.div
            animate={{ scale: [1, 1.1, 1] }}
            transition={{ duration: 2, repeat: Infinity }}
            className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-10 h-10 rounded-full gradient-gold flex items-center justify-center shadow-gold"
          >
            <span className="text-primary-foreground text-xs font-bold">↔</span>
          </motion.div>
        </div>
        {/* Labels */}
        <div className="absolute top-3 left-3 bg-foreground/70 text-background px-3 py-1 rounded-full text-xs font-semibold z-20 backdrop-blur-sm">
          Avant
        </div>
        <div className="absolute top-3 right-3 bg-secondary/90 text-secondary-foreground px-3 py-1 rounded-full text-xs font-semibold z-20 backdrop-blur-sm">
          Après ✨
        </div>
      </motion.div>
      <p className="text-center font-cinzel text-sm font-semibold text-foreground">
        {transformation.title}
      </p>
    </motion.div>
  );
};

export default BeforeAfterSlider;
