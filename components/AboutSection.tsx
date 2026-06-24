"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useSiteContent } from "./LanguageProvider";

gsap.registerPlugin(ScrollTrigger);

export default function AboutSection() {
  const content = useSiteContent();
  const sectionRef = useRef<HTMLElement>(null);
  const headingRef = useRef<HTMLHeadingElement>(null);
  const textRef = useRef<HTMLParagraphElement>(null);
  const imageRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!sectionRef.current) return;
    const ctx = gsap.context(() => {
      gsap.fromTo(headingRef.current, { y: 80, opacity: 0 }, { y: 0, opacity: 1, duration: 1, ease: "power3.out", scrollTrigger: { trigger: headingRef.current, start: "top 85%", once: true } });
      gsap.fromTo(textRef.current, { y: 40, opacity: 0 }, { y: 0, opacity: 1, duration: 0.9, delay: 0.15, ease: "power3.out", scrollTrigger: { trigger: textRef.current, start: "top 85%", once: true } });
      gsap.fromTo(imageRef.current, { scale: 0.92, rotate: -3, opacity: 0 }, { scale: 1, rotate: 0, opacity: 1, duration: 1.1, ease: "power3.out", scrollTrigger: { trigger: imageRef.current, start: "top 82%", once: true } });
    }, sectionRef);
    return () => ctx.revert();
  }, []);

  return (
    <section id="about" ref={sectionRef} className="px-6 py-28 sm:py-32">
      <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-14 lg:grid-cols-2">
        <div>
          <p className="mb-5 text-xs font-bold uppercase tracking-[0.24em] text-[var(--gold)]">{content.about.eyebrow}</p>
          <h2 ref={headingRef} className="font-[family-name:var(--font-display)] text-4xl font-bold leading-tight tracking-tight sm:text-6xl">
            {content.about.title}
          </h2>
          <p ref={textRef} className="mt-6 text-lg leading-relaxed text-[var(--muted)]">
            {content.about.text}
          </p>
          <div className="mt-8 grid grid-cols-1 gap-3 sm:grid-cols-2">
            {content.about.bullets.map((item) => (
              <div key={item} className="rounded-2xl border border-[var(--navy)]/10 bg-white/60 p-4 text-sm font-semibold leading-relaxed text-[var(--navy)]">
                {item}
              </div>
            ))}
          </div>
          <a href="#contact" className="mt-8 inline-flex rounded-full bg-[var(--navy)] px-7 py-4 text-sm font-bold text-white transition-colors hover:bg-[var(--gold)] hover:text-[var(--navy)]">
            {content.about.cta}
          </a>
        </div>

        <div ref={imageRef} className="relative">
          <div className="relative aspect-[4/3] overflow-hidden rounded-[2.4rem] border border-[var(--gold)]/30 bg-white shadow-2xl shadow-[var(--navy)]/10">
            <Image src="/crofton/cover/modern-pool.jpg" alt="Crofton Place Apartments" fill sizes="(max-width: 1024px) 100vw, 50vw" className="object-cover" />
          </div>
        </div>
      </div>
    </section>
  );
}
