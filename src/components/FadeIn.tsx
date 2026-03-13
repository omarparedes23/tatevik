"use client";

import { motion, useInView } from "framer-motion";
import { useRef }            from "react";
import { cn }                from "@/lib/utils";

interface FadeInProps {
  children:   React.ReactNode;
  className?: string;
  delay?:     number;
  direction?: "up" | "down" | "left" | "right" | "none";
  duration?:  number;
  once?:      boolean;
  amount?:    number;
}

export default function FadeIn({
  children,
  className,
  delay     = 0,
  direction = "up",
  duration  = 0.65,
  once      = true,
  amount    = 0.15,
}: FadeInProps) {
  const ref    = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once, amount });

  const directionMap = {
    up:    { y: 28 },
    down:  { y: -28 },
    left:  { x: 28 },
    right: { x: -28 },
    none:  {},
  };

  const hidden  = { opacity: 0, ...directionMap[direction] };
  const visible = { opacity: 1, x: 0, y: 0 };

  return (
    <motion.div
      ref={ref}
      initial={hidden}
      animate={inView ? visible : hidden}
      transition={{
        duration,
        delay,
        ease: [0.25, 0.1, 0.25, 1],
      }}
      className={cn(className)}
    >
      {children}
    </motion.div>
  );
}
