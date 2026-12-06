import { MouseEvent, ReactNode, useRef, useState } from 'react';

interface Tilt3DCardProps {
  children: ReactNode;
  className?: string;
  maxTilt?: number;
  glareOpacity?: number;
}

export function Tilt3DCard({
  children,
  className = '',
  maxTilt = 5,
  glareOpacity = 0.08,
}: Tilt3DCardProps) {
  const cardRef = useRef<HTMLDivElement | null>(null);
  const [styleState, setStyleState] = useState({
    rotateX: 0,
    rotateY: 0,
    scale: 1,
    glareX: 50,
    glareY: 50,
    hovered: false,
  });

  const handleMouseMove = (e: MouseEvent<HTMLDivElement>) => {
    if (
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches
    ) {
      return;
    }

    const el = cardRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    if (!rect.width || !rect.height) return;

    const normX = (e.clientX - rect.left) / rect.width;
    const normY = (e.clientY - rect.top) / rect.height;

    const rotateY = (normX - 0.5) * maxTilt * 2;
    const rotateX = -(normY - 0.5) * maxTilt * 2;

    setStyleState({
      rotateX,
      rotateY,
      scale: 1.015,
      glareX: normX * 100,
      glareY: normY * 100,
      hovered: true,
    });
  };

  const handleMouseLeave = () => {
    setStyleState((prev) => ({
      ...prev,
      rotateX: 0,
      rotateY: 0,
      scale: 1,
      hovered: false,
    }));
  };

  return (
    <div
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{
        transform: `perspective(1000px) rotateX(${styleState.rotateX.toFixed(
          2
        )}deg) rotateY(${styleState.rotateY.toFixed(2)}deg) scale3d(${styleState.scale}, ${
          styleState.scale
        }, ${styleState.scale})`,
        transition: styleState.hovered
          ? 'transform 110ms cubic-bezier(0.16, 1, 0.3, 1)'
          : 'transform 320ms cubic-bezier(0.16, 1, 0.3, 1)',
        transformStyle: 'preserve-3d',
      }}
      className={`relative ${className}`}
    >
      {children}

      {/* Subtle cursor-tracked specular surface sheen */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 rounded-2xl transition-opacity duration-200"
        style={{
          opacity: styleState.hovered ? 1 : 0,
          background: `radial-gradient(480px circle at ${styleState.glareX}% ${styleState.glareY}%, rgba(255, 255, 255, ${glareOpacity}), transparent 55%)`,
        }}
      />
    </div>
  );
}
