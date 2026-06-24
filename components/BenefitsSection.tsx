"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useSiteContent } from "./LanguageProvider";

gsap.registerPlugin(ScrollTrigger);

export default function BenefitsSection() {
  const content = useSiteContent();
  const sectionRef = useRef<HTMLElement>(null);
  const badgeRef = useRef<HTMLDivElement>(null);
  const headingRef = useRef<HTMLHeadingElement>(null);
  const benefitsRef = useRef<HTMLUListElement>(null);
  const logosRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!sectionRef.current) return;
    const ctx = gsap.context(() => {
      gsap.fromTo(badgeRef.current, { scale: 0.8, opacity: 0 }, { scale: 1, opacity: 1, duration: 0.7, ease: "back.out(1.7)", scrollTrigger: { trigger: badgeRef.current, start: "top 85%", once: true } });
      gsap.fromTo(headingRef.current, { y: 70, opacity: 0 }, { y: 0, opacity: 1, duration: 1, ease: "power3.out", scrollTrigger: { trigger: headingRef.current, start: "top 85%", once: true } });
      if (benefitsRef.current) {
        gsap.fromTo(benefitsRef.current.querySelectorAll("li"), { y: 50, opacity: 0 }, { y: 0, opacity: 1, duration: 0.8, stagger: 0.15, ease: "power3.out", scrollTrigger: { trigger: benefitsRef.current, start: "top 80%", once: true } });
      }
      if (logosRef.current) {
        gsap.fromTo(logosRef.current, { opacity: 0 }, { opacity: 1, duration: 1, scrollTrigger: { trigger: logosRef.current, start: "top 90%", once: true } });
      }
    }, sectionRef);
    return () => ctx.revert();
  }, []);

  return (
    <section id="leasing-flow" ref={sectionRef} className="px-6 py-28 sm:py-32">
      <div className="mx-auto max-w-7xl">
        <div ref={badgeRef} className="mx-auto mb-8 w-fit rounded-full border border-[var(--gold)]/40 bg-white/55 px-5 py-2 text-xs font-bold uppercase tracking-[0.22em] text-[var(--navy)]">
          {content.leasingFlow.eyebrow}
        </div>
        <h2 ref={headingRef} className="mx-auto max-w-5xl text-center font-[family-name:var(--font-display)] text-4xl font-bold leading-tight tracking-tight sm:text-7xl">
          {content.leasingFlow.title}
        </h2>

        <ul ref={benefitsRef} className="mt-16 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-4">
          {content.leasingFlow.steps.map((step, i) => (
            <li key={step.title} className="card-hover relative overflow-hidden rounded-3xl border border-[var(--navy)]/10 bg-white/65 p-7 backdrop-blur sm:p-8">
              <span className="absolute right-6 top-6 font-[family-name:var(--font-display)] text-6xl font-bold text-[var(--gold)]/15">{String(i + 1).padStart(2, "0")}</span>
              <h3 className="relative mb-3 font-[family-name:var(--font-display)] text-3xl font-bold text-[var(--navy)]">{step.title}</h3>
              <p className="relative max-w-xl leading-relaxed text-[var(--muted)]">{step.description}</p>
            </li>
          ))}
        </ul>

        <div ref={logosRef} className="mt-16 overflow-hidden rounded-3xl border border-[var(--gold)]/20 bg-[var(--navy)] py-5">
          <div className="flex animate-marquee-slow whitespace-nowrap">
            {Array(3).fill(content.leasingFlow.nearby).flat().map((item, i) => (
              <span key={`${item}-${i}`} className="mx-8 flex items-center gap-4 text-xs uppercase tracking-[0.22em] text-white/65">
                <span className="h-2 w-2 rounded-full bg-[var(--gold)]" /> {item}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
