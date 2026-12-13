"use client";

import { useRef, type PointerEvent, type ReactNode } from "react";
import {
  motion,
  useMotionValue,
  useReducedMotion,
  useSpring,
} from "framer-motion";

import { cn } from "@/lib/cn";
import { tiltAngles } from "@/lib/tilt";

/**
 * Subtle 3D tilt that follows a mouse pointer. Touch input and
 * reduced-motion users get the static card, and the layout box never moves.
 */
export function TiltCard({
  children,
  className,
  max = 6,
}: {
  children: ReactNode;
  className?: string;
  max?: number;
}) {
  const areaRef = useRef<HTMLDivElement>(null);
  const rotateX = useMotionValue(0);
  const rotateY = useMotionValue(0);
  const springX = useSpring(rotateX, {
    stiffness: 220,
    damping: 22,
    mass: 0.4,
  });
  const springY = useSpring(rotateY, {
    stiffness: 220,
    damping: 22,
    mass: 0.4,
  });
  const reduceMotion = useReducedMotion();

  function handlePointerMove(event: PointerEvent<HTMLDivElement>) {
    if (reduceMotion || event.pointerType !== "mouse") return;
    const area = areaRef.current;
    if (!area) return;
    const rect = area.getBoundingClientRect();
    const { rotateX: nextX, rotateY: nextY } = tiltAngles({
      pointerX: event.clientX,
      pointerY: event.clientY,
      geometry: {
        left: rect.left,
        top: rect.top,
        width: rect.width,
        height: rect.height,
      },
      max,
    });
    rotateX.set(nextX);
    rotateY.set(nextY);
  }

  function reset() {
    rotateX.set(0);
    rotateY.set(0);
  }

  return (
    <div
      ref={areaRef}
      onPointerMove={handlePointerMove}
      onPointerLeave={reset}
      className={cn("h-full [perspective:1100px]", className)}
    >
      <motion.div
        style={{
          rotateX: springX,
          rotateY: springY,
          transformStyle: "preserve-3d",
        }}
        className="h-full will-change-transform"
      >
        {children}
      </motion.div>
    </div>
  );
}
