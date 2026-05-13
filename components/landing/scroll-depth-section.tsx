"use client";

import { useRef, type ReactNode } from "react";
import {
  motion,
  useScroll,
  useTransform,
  useMotionTemplate,
  useReducedMotion,
} from "framer-motion";

/**
 * As the section scrolls up and exits the viewport (Apple-style depth),
 * gently recede: slight blur, scale, opacity. Keeps mid-scroll reading sharp.
 */
export function ScrollDepthSection({
  id,
  className = "",
  children,
}: {
  id?: string;
  className?: string;
  children: ReactNode;
}) {
  const ref = useRef<HTMLElement | null>(null);
  const reduce = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  });

  const opacity = useTransform(scrollYProgress, [0, 0.62, 0.88, 1], [1, 1, 0.9, 0.78]);
  const scale = useTransform(scrollYProgress, [0, 0.62, 0.92, 1], [1, 1, 0.992, 0.978]);
  const blurPx = useTransform(scrollYProgress, [0, 0.65, 0.9, 1], [0, 0, 2.5, 7]);
  const y = useTransform(scrollYProgress, [0, 0.75, 1], [0, 0, -8]);

  const filter = useMotionTemplate`blur(${blurPx}px)`;

  if (reduce) {
    return (
      <section ref={ref} id={id} className={className}>
        {children}
      </section>
    );
  }

  return (
    <section ref={ref} id={id} className={className}>
      <motion.div
        className="relative will-change-[transform,opacity,filter]"
        style={{
          opacity,
          scale,
          y,
          filter,
          transformOrigin: "50% 0%",
        }}
      >
        {children}
      </motion.div>
    </section>
  );
}
