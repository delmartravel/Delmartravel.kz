"use client";

import { AnimatePresence, motion, useIsPresent, useReducedMotion } from "motion/react";
import type { ReactNode } from "react";

type SlidingPanelProps = {
  slideKey: string;
  direction: 1 | -1;
  className?: string;
  children: ReactNode;
};

const variants = {
  enter: (direction: number) => ({ x: `${direction * 100}%` }),
  center: { x: "0%" },
  exit: (direction: number) => ({ x: `${direction * -100}%` }),
};

function SlidingLayer({ direction, className, children }: Omit<SlidingPanelProps, "slideKey">) {
  const isPresent = useIsPresent();
  const reducedMotion = useReducedMotion();

  return (
    <motion.div
      className={className}
      custom={direction}
      variants={variants}
      initial="enter"
      animate="center"
      exit="exit"
      transition={{ duration: reducedMotion ? 0 : 0.48, ease: [0.22, 1, 0.36, 1] }}
      aria-hidden={!isPresent}
      inert={!isPresent}
      style={{ zIndex: isPresent ? 1 : 0 }}
    >
      {children}
    </motion.div>
  );
}

export function SlidingPanel({ slideKey, direction, className, children }: SlidingPanelProps) {
  return (
    <AnimatePresence initial={false} custom={direction}>
      <SlidingLayer key={slideKey} direction={direction} className={className}>{children}</SlidingLayer>
    </AnimatePresence>
  );
}
