"use client";

import { useRef, type PointerEvent, type ReactNode } from "react";
import {
  motion,
  useMotionValue,
  useReducedMotion,
  useSpring,
} from "framer-motion";

import { cn } from "@/lib/cn";
import { magneticOffset } from "@/lib/magnetic";

/**
 * Gently pulls its child toward the cursor while the pointer is nearby.
 * Only reacts to a mouse/pen, and never moves for reduced-motion users.
 * The outer box keeps its size, so the hit area does not chase the button.
 */
export function Magnetic({
  children,
  className,
  strength = 0.22,
  max = 8,
}: {
  children: ReactNode;
  className?: string;
  strength?: number;
  max?: number;
}) {
  const areaRef = useRef<HTMLDivElement>(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const springX = useSpring(x, { stiffness: 260, damping: 20, mass: 0.35 });
  const springY = useSpring(y, { stiffness: 260, damping: 20, mass: 0.35 });
  const reduceMotion = useReducedMotion();

  function handlePointerMove(event: PointerEvent<HTMLDivElement>) {
    if (reduceMotion || event.pointerType !== "mouse") return;
    const area = areaRef.current;
    if (!area) return;
    const rect = area.getBoundingClientRect();
    const { x: nextX, y: nextY } = magneticOffset({
      pointerX: event.clientX,
      pointerY: event.clientY,
      geometry: {
        left: rect.left,
        top: rect.top,
        width: rect.width,
        height: rect.height,
      },
      strength,
      max,
    });
    x.set(nextX);
    y.set(nextY);
  }

  function reset() {
    x.set(0);
    y.set(0);
  }

  return (
    <motion.div
      ref={areaRef}
      onPointerMove={handlePointerMove}
      onPointerLeave={reset}
      onBlur={reset}
      className={cn("inline-flex", className)}
    >
      <motion.div style={{ x: springX, y: springY }}>
        {children}
      </motion.div>
    </motion.div>
  );
}
