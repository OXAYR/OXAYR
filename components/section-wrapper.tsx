"use client";

import { useRef } from "react";
import { motion, useInView } from "motion/react";
import { cn } from "@/lib/utils";

interface SectionWrapperProps {
  children: React.ReactNode;
  className?: string;
  id?: string;
  label?: string;
  title?: string;
  description?: string;
}

export function SectionWrapper({
  children,
  className,
  id,
  label,
  title,
  description,
}: SectionWrapperProps) {
  const ref = useRef<HTMLElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section
      ref={ref}
      id={id}
      className={cn("relative py-24 md:py-32", className)}
    >
      <div className="mx-auto max-w-6xl px-6">
        {(label || title) && (
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, ease: [0.25, 0.46, 0.45, 0.94] as const }}
            className="mb-16"
          >
            {label && (
              <span className="mb-3 inline-block font-mono text-sm tracking-wider text-cyan uppercase">
                {label}
              </span>
            )}
            {title && (
              <h2 className="text-3xl font-semibold tracking-tight text-text-primary md:text-4xl lg:text-5xl">
                {title}
              </h2>
            )}
            {description && (
              <p className="mt-4 max-w-2xl text-lg text-text-secondary">
                {description}
              </p>
            )}
          </motion.div>
        )}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{
            duration: 0.7,
            delay: 0.15,
            ease: [0.25, 0.46, 0.45, 0.94] as const,
          }}
        >
          {children}
        </motion.div>
      </div>
    </section>
  );
}
