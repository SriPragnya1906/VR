'use client';

import { useEffect, useRef } from 'react';

export default function CursorOrb() {
  const orbRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      if (!orbRef.current) return;
      
      const { clientX, clientY, target } = e;
      const isPointer = target instanceof HTMLElement && window.getComputedStyle(target).cursor === 'pointer';
      
      // Using requestAnimationFrame for smooth performance
      requestAnimationFrame(() => {
        if (orbRef.current) {
          orbRef.current.style.transform = `translate3d(${clientX - 16}px, ${clientY - 16}px, 0) scale(${isPointer ? 2.5 : 1})`;
        }
      });
    };

    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  return (
    <div
      ref={orbRef}
      className="fixed top-0 left-0 w-8 h-8 pointer-events-none z-[9999] mix-blend-difference hidden md:block"
      style={{
        transition: 'transform 0.15s ease-out, scale 0.3s ease-out',
        willChange: 'transform',
      }}
    >
      <div className="w-full h-full bg-white rounded-full opacity-50 blur-[2px]" />
      <div className="absolute inset-0 bg-white rounded-full opacity-20 blur-[10px]" />
    </div>
  );
}
