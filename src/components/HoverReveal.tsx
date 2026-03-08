import { motion } from "framer-motion";
import { ReactNode, useState } from "react";

interface HoverRevealProps {
  children: ReactNode;
  revealContent: ReactNode;
  className?: string;
}

const HoverReveal = ({ children, revealContent, className = "" }: HoverRevealProps) => {
  const [isHovered, setIsHovered] = useState(false);

  return (
    <motion.div
      className={`relative overflow-hidden ${className}`}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <motion.div
        animate={{ opacity: isHovered ? 0 : 1, scale: isHovered ? 0.95 : 1 }}
        transition={{ duration: 0.3 }}
      >
        {children}
      </motion.div>
      <motion.div
        className="absolute inset-0 flex items-center justify-center"
        initial={{ opacity: 0, scale: 1.1 }}
        animate={{ opacity: isHovered ? 1 : 0, scale: isHovered ? 1 : 1.1 }}
        transition={{ duration: 0.3 }}
      >
        {revealContent}
      </motion.div>
    </motion.div>
  );
};

export default HoverReveal;
