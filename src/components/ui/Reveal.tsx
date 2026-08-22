import { motion, type Variants } from "framer-motion";
import type { ReactNode } from "react";

interface RevealProps {
  children: ReactNode;
  className?: string;
  delay?: number;
  y?: number;
  once?: boolean;
  direction?: "up" | "down" | "left" | "right" | "none";
  duration?: number;
}

const buildVariants = (y: number, direction: RevealProps["direction"]): Variants => {
  const offset: Record<string, { x?: number; y?: number }> = {
    up: { y },
    down: { y: -y },
    left: { x: y },
    right: { x: -y },
    none: {},
  };

  return {
    hidden: { opacity: 0, ...offset[direction ?? "up"] },
    visible: { opacity: 1, x: 0, y: 0 },
  };
};

const Reveal = ({
  children,
  className,
  delay = 0,
  y = 40,
  once = true,
  direction = "up",
  duration = 0.9,
}: RevealProps) => {
  return (
    <motion.div
      className={className}
      initial="hidden"
      whileInView="visible"
      viewport={{ once, amount: 0.2 }}
      variants={buildVariants(y, direction)}
      transition={{ duration, delay, ease: [0.16, 1, 0.3, 1] }}
    >
      {children}
    </motion.div>
  );
};

export default Reveal;

export const RevealGroup = ({
  children,
  className,
  stagger = 0.12,
  delay = 0,
}: {
  children: ReactNode;
  className?: string;
  stagger?: number;
  delay?: number;
}) => (
  <motion.div
    className={className}
    initial="hidden"
    whileInView="visible"
    viewport={{ once: true, amount: 0.2 }}
    transition={{ staggerChildren: stagger, delayChildren: delay }}
  >
    {children}
  </motion.div>
);

export const RevealItem = ({
  children,
  className,
  y = 30,
}: {
  children: ReactNode;
  className?: string;
  y?: number;
}) => (
  <motion.div
    className={className}
    variants={{
      hidden: { opacity: 0, y },
      visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1] } },
    }}
  >
    {children}
  </motion.div>
);
