import { motion, useScroll, useTransform } from "framer-motion";
import { ReactNode, useRef } from "react";

interface RevealOnScrollProps {
  children: ReactNode;
  className?: string;
  direction?: "up" | "down" | "left" | "right";
}

const RevealOnScroll = ({ children, className = "", direction = "up" }: RevealOnScrollProps) => {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });

  const getTransform = () => {
    switch (direction) {
      case "up":
        return { y: useTransform(scrollYProgress, [0, 0.5], [100, 0]) };
      case "down":
        return { y: useTransform(scrollYProgress, [0, 0.5], [-100, 0]) };
      case "left":
        return { x: useTransform(scrollYProgress, [0, 0.5], [100, 0]) };
      case "right":
        return { x: useTransform(scrollYProgress, [0, 0.5], [-100, 0]) };
    }
  };

  const opacity = useTransform(scrollYProgress, [0, 0.3], [0, 1]);
  const transform = getTransform();

  return (
    <motion.div ref={ref} style={{ opacity, ...transform }} className={className}>
      {children}
    </motion.div>
  );
};

export default RevealOnScroll;
