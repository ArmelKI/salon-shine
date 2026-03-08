import { motion } from "framer-motion";

interface GradientBlobProps {
  className?: string;
  colors?: string[];
  size?: "sm" | "md" | "lg";
}

const sizeMap = {
  sm: "w-64 h-64",
  md: "w-96 h-96",
  lg: "w-[500px] h-[500px]",
};

const GradientBlob = ({
  className = "",
  colors = ["hsl(var(--secondary))", "hsl(var(--accent))", "hsl(var(--primary))"],
  size = "md",
}: GradientBlobProps) => {
  return (
    <motion.div
      className={`absolute rounded-full blur-3xl opacity-30 ${sizeMap[size]} ${className}`}
      style={{
        background: `radial-gradient(circle at 30% 30%, ${colors[0]}, ${colors[1]}, ${colors[2]})`,
      }}
      animate={{
        scale: [1, 1.2, 1],
        x: [0, 30, -20, 0],
        y: [0, -20, 30, 0],
        rotate: [0, 90, 180, 270, 360],
      }}
      transition={{
        duration: 20,
        repeat: Infinity,
        ease: "linear",
      }}
    />
  );
};

export default GradientBlob;
