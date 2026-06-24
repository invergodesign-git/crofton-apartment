"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";

export default function PageTransition() {
  const overlayRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!overlayRef.current) return;

    const tl = gsap.timeline();
    tl.to(overlayRef.current, {
      scaleY: 0,
      transformOrigin: "top",
      duration: 0.8,
      ease: "power4.inOut",
      delay: 0.1,
    });
  }, []);

  return (
    <div
      ref={overlayRef}
      className="fixed inset-0 z-[9999] bg-[var(--foreground)] pointer-events-none"
    />
  );
}
