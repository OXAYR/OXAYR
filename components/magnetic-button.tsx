"use client";

import { useRef, useState, useCallback } from "react";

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
  const [offset, setOffset] = useState({ x: 0, y: 0 });
  const [isHovered, setIsHovered] = useState(false);

  const handleMouseMove = useCallback(
    (e: React.MouseEvent) => {
      if (!ref.current) return;
      const rect = ref.current.getBoundingClientRect();
      const centerX = rect.left + rect.width / 2;
      const centerY = rect.top + rect.height / 2;
      setOffset({
        x: (e.clientX - centerX) * strength,
        y: (e.clientY - centerY) * strength,
      });
    },
    [strength]
  );

  const handleMouseLeave = useCallback(() => {
    setOffset({ x: 0, y: 0 });
    setIsHovered(false);
  }, []);

  const style: React.CSSProperties = {
    transform: `translate3d(${offset.x}px, ${offset.y}px, 0)`,
    transition: isHovered
      ? "transform 0.1s ease-out"
      : "transform 0.4s ease-out",
  };

  const glowStyle: React.CSSProperties = {
    opacity: isHovered ? 0.4 : 0.2,
    transition: "opacity 0.3s ease-out",
  };

  if (href) {
    return (
      <a
        href={href}
        onClick={onClick}
        onMouseMove={handleMouseMove}
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={handleMouseLeave}
        style={style}
        className={`relative inline-flex cursor-pointer ${className}`}
      >
        <div
          className="absolute inset-0 rounded-[inherit] bg-cyan/10 blur-xl"
          style={glowStyle}
        />
        <span className="relative z-10">{children}</span>
      </a>
    );
  }

  return (
    <div
      ref={ref}
      onClick={onClick}
      onMouseMove={handleMouseMove}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={handleMouseLeave}
      style={style}
      className={`relative inline-flex cursor-pointer ${className}`}
    >
      <div
        className="absolute inset-0 rounded-[inherit] bg-cyan/10 blur-xl"
        style={glowStyle}
      />
      <span className="relative z-10">{children}</span>
    </div>
  );
}
