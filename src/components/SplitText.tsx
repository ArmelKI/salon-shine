import { motion } from "framer-motion";

interface SplitTextProps {
  text: string;
  className?: string;
  delay?: number;
  staggerDelay?: number;
  animation?: "fadeUp" | "wave" | "bounce" | "glitch";
}

const animations = {
  fadeUp: {
    hidden: { opacity: 0, y: 50 },
    visible: { opacity: 1, y: 0 },
  },
  wave: {
    hidden: { opacity: 0, y: 20 },
    visible: (i: number) => ({
      opacity: 1,
      y: [20, -10, 0],
      transition: {
        duration: 0.5,
        times: [0, 0.6, 1],
      },
    }),
  },
  bounce: {
    hidden: { opacity: 0, scale: 0 },
    visible: {
      opacity: 1,
      scale: [0, 1.3, 1],
      transition: {
        duration: 0.4,
        times: [0, 0.6, 1],
      },
    },
  },
  glitch: {
    hidden: { opacity: 0, x: -20, skewX: 10 },
    visible: {
      opacity: 1,
      x: 0,
      skewX: 0,
    },
  },
};

const SplitText = ({
  text,
  className = "",
  delay = 0,
  staggerDelay = 0.03,
  animation = "fadeUp",
}: SplitTextProps) => {
  const words = text.split(" ");

  return (
    <span className={className}>
      {words.map((word, wordIndex) => (
        <span key={wordIndex} className="inline-block mr-[0.25em]">
          {word.split("").map((char, charIndex) => {
            const totalIndex = words.slice(0, wordIndex).join("").length + charIndex + wordIndex;
            return (
              <motion.span
                key={charIndex}
                className="inline-block"
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                variants={animations[animation]}
                custom={totalIndex}
                transition={{
                  duration: 0.4,
                  delay: delay + totalIndex * staggerDelay,
                  ease: [0.25, 0.1, 0.25, 1],
                }}
              >
                {char}
              </motion.span>
            );
          })}
        </span>
      ))}
    </span>
  );
};

export default SplitText;
