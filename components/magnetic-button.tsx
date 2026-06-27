"use client";

import { useRef } from "react";
import { motion, useMotionValue, useSpring, useTransform } from "motion/react";

interface MagneticButtonProps {
  children: React.ReactNode;
  className?: string;
  onClick?: () => void;
  href?: string;
  strength?: number;
}

export function MagneticButton({
  children,
  className = "",
  onClick,
  href,
  strength = 0.3,
}: MagneticButtonProps) {
  const ref = useRef<HTMLDivElement>(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);

  const springX = useSpring(x, { stiffness: 300, damping: 20 });
  const springY = useSpring(y, { stiffness: 300, damping: 20 });

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    const centerX = rect.left + rect.width / 2;
    const centerY = rect.top + rect.height / 2;
    x.set((e.clientX - centerX) * strength);
    y.set((e.clientY - centerY) * strength);
  };

  const handleMouseLeave = () => {
    x.set(0);
    y.set(0);
  };

  const glowOpacity = useTransform(springX, [-20, 0, 20], [0.6, 0.3, 0.6]);

  if (href) {
    return (
      <motion.a
        href={href}
        onClick={onClick}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        style={{ x: springX, y: springY }}
        className={`relative inline-flex cursor-pointer ${className}`}
        whileTap={{ scale: 0.97 }}
      >
        <motion.div
          className="absolute inset-0 rounded-[inherit] bg-cyan/10 blur-xl"
          style={{ opacity: glowOpacity }}
        />
        <span className="relative z-10">{children}</span>
      </motion.a>
    );
  }

  return (
    <motion.div
      ref={ref}
      onClick={onClick}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{ x: springX, y: springY }}
      className={`relative inline-flex cursor-pointer ${className}`}
      whileTap={{ scale: 0.97 }}
    >
      <motion.div
        className="absolute inset-0 rounded-[inherit] bg-cyan/10 blur-xl"
        style={{ opacity: glowOpacity }}
      />
      <span className="relative z-10">{children}</span>
    </motion.div>
  );
}
