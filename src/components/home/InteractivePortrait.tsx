
"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import {
  motion,
  useMotionValue,
  useSpring,
  useTransform,
  useReducedMotion,
} from "motion/react";

export default function InteractivePortrait() {
  const portraitRef = useRef<HTMLDivElement>(null);

  const shouldReduceMotion = useReducedMotion();

  // Mouse movement values
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  // Smooth spring animation
  const smoothX = useSpring(mouseX, {
    stiffness: 90,
    damping: 22,
    mass: 0.8,
  });

  const smoothY = useSpring(mouseY, {
    stiffness: 90,
    damping: 22,
    mass: 0.8,
  });

  // Subtle 3D rotation
  const rotateY = useTransform(smoothX, [-1, 1], [-8, 8]);
  const rotateX = useTransform(smoothY, [-1, 1], [8, -8]);

  useEffect(() => {
    if (shouldReduceMotion) return;

    const handleMouseMove = (event: MouseEvent) => {
      if (event.buttons !== 0) return;

      const x = (event.clientX / window.innerWidth) * 2 - 1;
      const y = (event.clientY / window.innerHeight) * 2 - 1;

      mouseX.set(x);
      mouseY.set(y);
    };

    const resetTilt = () => {
      mouseX.set(0);
      mouseY.set(0);
    };

    window.addEventListener("mousemove", handleMouseMove, {
      passive: true,
    });

    window.addEventListener("blur", resetTilt);
    document.addEventListener("mouseleave", resetTilt);

    return () => {
      window.removeEventListener("mousemove", handleMouseMove);
      window.removeEventListener("blur", resetTilt);
      document.removeEventListener("mouseleave", resetTilt);
    };
  }, [mouseX, mouseY, shouldReduceMotion]);

  return (
    <div
      ref={portraitRef}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 z-0"
    >
      <motion.div
        initial={
          shouldReduceMotion
            ? false
            : { opacity: 0, scale: 0.9, y: 20 }
        }
        animate={
          shouldReduceMotion
            ? { opacity: 1, scale: 1, y: 0 }
            : { opacity: 1, scale: 1, y: [0, -8, 0] }
        }
        transition={
          shouldReduceMotion
            ? { duration: 0 }
            : {
                opacity: { duration: 1.1, delay: 0.3 },
                scale: { duration: 1.1, delay: 0.3 },
                y: {
                  duration: 6,
                  repeat: Infinity,
                  ease: "easeInOut",
                },
              }
        }
        className="absolute right-[-105px] top-[18%] h-[260px] w-[260px] sm:right-[-35px] sm:top-[16%] sm:h-[340px] sm:w-[340px] lg:right-[0%] lg:top-[20%] lg:h-[420px] lg:w-[420px]"
        style={{ perspective: 1000 }}
      >
        <motion.div
          className="relative h-full w-full"
          style={{
            rotateX: shouldReduceMotion ? 0 : rotateX,
            rotateY: shouldReduceMotion ? 0 : rotateY,
            transformStyle: "preserve-3d",
          }}
        >
          {/* Soft cinematic glow */}
          <div
            className="absolute -inset-14 rounded-full"
            style={{
              background:
                "radial-gradient(circle, rgba(56,217,255,0.18) 0%, rgba(56,217,255,0.10) 35%, rgba(255,179,71,0.07) 55%, transparent 75%)",
            }}
          />

          {/* Cyan + golden rim glow */}
          <div
            className="absolute -inset-8 rounded-full opacity-60 blur-3xl"
            style={{
              background:
                "conic-gradient(from 135deg, rgba(56,217,255,0.28), transparent 40%, rgba(255,179,71,0.24), transparent 85%)",
            }}
          />

          {/* Circular portrait */}
          <div className="relative aspect-square h-full w-full overflow-hidden rounded-full bg-[#08090d]">
            <Image
              src="/nadia-portrait.png"
              alt=""
              fill
              priority
              sizes="(max-width: 640px) 260px, (max-width: 1024px) 340px, 420px"
              className="object-cover object-[center_28%]"
            />
          </div>
        </motion.div>
      </motion.div>
    </div>
  );
}
