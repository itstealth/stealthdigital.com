"use client";

import { useRef, useState, useEffect } from "react";
import {
  motion,
  useScroll,
  useTransform,
  useReducedMotion,
} from "framer-motion";

interface ParallaxProps {
  children: React.ReactNode;
  className?: string;
  /** Distance in pixels the element travels relative to scroll. */
  distance?: number;
  /** Direction of the parallax effect. */
  direction?: "up" | "down";
}

/**
 * Parallax — wrapper that moves children by `distance` pixels as the
 * section scrolls through the viewport.
 *
 * SSR-safety: gates the `useReducedMotion()` branch on a `mounted` flag
 * so server and first client render produce identical DOM (avoids the
 * `removeChild` hydration error caused by the null → true/false flip).
 *
 * Layout note: the inner `motion.div` is set to `position: absolute;
 * inset: 0` so it fills the wrapper and provides a real containing
 * block for any absolutely-positioned children (e.g. `<Image fill>`).
 * Without this, `transform` on the motion.div creates a new containing
 * block of zero size, collapsing absolute children to 0×0.
 */
export function Parallax({
  children,
  className,
  distance = 40,
  direction = "up",
}: ParallaxProps) {
  const ref = useRef<HTMLDivElement>(null);
  const reduceMotion = useReducedMotion();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });

  const factor = direction === "up" ? -1 : 1;
  const y = useTransform(
    scrollYProgress,
    [0, 1],
    [distance * factor, -distance * factor]
  );

  const shouldReduceMotion = mounted && reduceMotion === true;

  if (shouldReduceMotion) {
    return <div ref={ref} className={className}>{children}</div>;
  }

  return (
    <div ref={ref} className={className}>
      <motion.div
        style={{ y, position: "absolute", inset: 0, willChange: "transform" }}
      >
        {children}
      </motion.div>
    </div>
  );
}