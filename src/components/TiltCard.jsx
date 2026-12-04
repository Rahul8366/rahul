import React, { useRef, useState } from 'react';
import { CardHoverContext } from './CinematicText';

export default function TiltCard({
  children,
  className = '',
  glare = true,
  maxTilt = 8,
  isIvory = false,
  filigree = true,
  onClick,
}) {
  const cardRef = useRef(null);
  const [style, setStyle] = useState({
    transform: 'perspective(1000px) rotateX(0deg) rotateY(0deg) scale3d(1, 1, 1)',
    transition: 'transform 0.5s cubic-bezier(0.23, 1, 0.32, 1)',
  });
  const [glarePos, setGlarePos] = useState({ x: 50, y: 50, opacity: 0 });
  const [isPressed, setIsPressed] = useState(false);
  const [hoverSeq, setHoverSeq] = useState(0);

  const applyTilt = (clientX, clientY, pressed = isPressed) => {
    if (!cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const x = Math.max(0, Math.min(rect.width, clientX - rect.left));
    const y = Math.max(0, Math.min(rect.height, clientY - rect.top));

    const xPercent = x / rect.width;
    const yPercent = y / rect.height;

    const rotateX = ((yPercent - 0.5) * -2 * maxTilt).toFixed(2);
    const rotateY = ((xPercent - 0.5) * 2 * maxTilt).toFixed(2);
    const scale = pressed ? 0.985 : 1.018;

    setStyle({
      transform: `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale3d(${scale}, ${scale}, ${scale})`,
      transition: 'transform 0.08s ease-out',
    });

    if (glare) {
      setGlarePos({
        x: (xPercent * 100).toFixed(1),
        y: (yPercent * 100).toFixed(1),
        opacity: isIvory ? 0.28 : 0.22,
      });
    }
  };

  const handleMouseEnter = () => {
    setHoverSeq((s) => s + 1);
  };

  const handleMouseMove = (e) => {
    applyTilt(e.clientX, e.clientY);
  };

  const handleTouchMove = (e) => {
    if (e.touches && e.touches[0]) {
      applyTilt(e.touches[0].clientX, e.touches[0].clientY, true);
    }
  };

  const handleTouchStart = (e) => {
    setIsPressed(true);
    setHoverSeq((s) => s + 1);
    if (e.touches && e.touches[0]) {
      applyTilt(e.touches[0].clientX, e.touches[0].clientY, true);
    }
  };

  const handleReset = () => {
    setIsPressed(false);
    setStyle({
      transform: 'perspective(1000px) rotateX(0deg) rotateY(0deg) scale3d(1, 1, 1)',
      transition: 'transform 0.6s cubic-bezier(0.23, 1, 0.32, 1)',
    });
    if (glare) {
      setGlarePos((prev) => ({ ...prev, opacity: 0 }));
    }
  };

  return (
    <div
      ref={cardRef}
      onMouseEnter={handleMouseEnter}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleReset}
      onTouchStart={handleTouchStart}
      onTouchMove={handleTouchMove}
      onTouchEnd={handleReset}
      onClick={onClick}
      style={style}
      className={`relative preserve-3d rounded-2xl overflow-hidden transition-all duration-300 ${
        isIvory
          ? 'bg-gradient-to-br from-[#ffffff] via-[#fdf9ef] to-[#f8f0dc] text-[#0f1f38] border-2 border-[#c59b27]/55 shadow-[0_12px_32px_rgba(133,91,10,0.14)] hover:border-[#855b0a] hover:shadow-[0_18px_40px_rgba(133,91,10,0.24)]'
          : 'bg-gradient-to-br from-[#091b33]/95 via-[#071527]/95 to-[#050f1d]/95 text-slate-100 border border-[#d4af37]/30 shadow-[0_16px_38px_rgba(0,0,0,0.55)] hover:border-[#d4af37]/70 backdrop-blur-md'
      } ${className}`}
    >
      {/* Dynamic Specular Shimmer (Desktop Hover & Mobile 3D Touch) */}
      {glare && (
        <div
          className="pointer-events-none absolute inset-0 z-30 transition-opacity duration-300"
          style={{
            background: isIvory
              ? `radial-gradient(circle 300px at ${glarePos.x}% ${glarePos.y}%, rgba(212, 175, 55, ${glarePos.opacity}), transparent 75%)`
              : `radial-gradient(circle 300px at ${glarePos.x}% ${glarePos.y}%, rgba(255, 235, 170, ${glarePos.opacity}), transparent 75%)`,
          }}
        />
      )}

      {/* Subtle Golden Top Border Highlight */}
      <div
        className={`absolute top-0 left-0 right-0 h-[3px] bg-gradient-to-r from-transparent via-[#d4af37] to-transparent ${
          isIvory ? 'opacity-90' : 'opacity-75'
        }`}
      />

      {/* Royal Gold Corner Filigree Accents */}
      {filigree && (
        <>
          <div className="pointer-events-none absolute top-2 left-2 w-3 h-3 border-t border-l border-[#d4af37]/45 rounded-tl-[3px]" />
          <div className="pointer-events-none absolute top-2 right-2 w-3 h-3 border-t border-r border-[#d4af37]/45 rounded-tr-[3px]" />
          <div className="pointer-events-none absolute bottom-2 left-2 w-3 h-3 border-b border-l border-[#d4af37]/45 rounded-bl-[3px]" />
          <div className="pointer-events-none absolute bottom-2 right-2 w-3 h-3 border-b border-r border-[#d4af37]/45 rounded-br-[3px]" />
        </>
      )}

      {/* Card Content with 3D Pop */}
      <CardHoverContext.Provider value={hoverSeq}>
        <div className="relative z-10 h-full">{children}</div>
      </CardHoverContext.Provider>
    </div>
  );
}
