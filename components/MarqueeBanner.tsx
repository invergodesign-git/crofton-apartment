"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { useSiteContent } from "./LanguageProvider";

export default function MarqueeBanner() {
  const bannerRef = useRef<HTMLDivElement>(null);
  const content = useSiteContent();

  useEffect(() => {
    if (!bannerRef.current) return;
    gsap.fromTo(bannerRef.current, { opacity: 0, y: 20 }, { opacity: 1, y: 0, duration: 0.8, delay: 1.2, ease: "power2.out" });
  }, []);

  return (
    <div ref={bannerRef} className="safe-bottom fixed bottom-0 left-0 z-40 w-full overflow-hidden border-t border-[var(--gold)]/30 bg-[var(--navy)] py-2">
      <div className="flex animate-marquee whitespace-nowrap">
        {Array(3).fill(content.marquee).flat().map((item, i) => (
          <span key={`${item}-${i}`} className="mx-6 flex items-center gap-3 text-xs font-bold uppercase tracking-[0.2em] text-white">
            <svg className="text-[var(--gold)]" width="12" height="12" viewBox="0 0 12 12" fill="none">
              <path d="M6 0L7.5 4.5L12 6L7.5 7.5L6 12L4.5 7.5L0 6L4.5 4.5L6 0Z" fill="currentColor" />
            </svg>
            {item}
          </span>
        ))}
      </div>
    </div>
  );
}
