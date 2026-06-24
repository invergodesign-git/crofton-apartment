"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useSiteContent } from "./LanguageProvider";

gsap.registerPlugin(ScrollTrigger);

// Note: This component renders the Rental Requirements section (id="requirements").
// The filename is a legacy carry-over from the template.

export default function TestimonialsSection() {
  const content = useSiteContent();
  const sectionRef = useRef<HTMLElement>(null);
  const cardsRef = useRef<HTMLDivElement>(null);
  const docsRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!sectionRef.current) return;
    const ctx = gsap.context(() => {
      gsap.fromTo(".requirements-heading", { y: 70, opacity: 0 }, { y: 0, opacity: 1, duration: 1.1, ease: "power3.out", scrollTrigger: { trigger: ".requirements-heading", start: "top 85%", once: true } });
      if (cardsRef.current) {
        gsap.fromTo(cardsRef.current.children, { y: 40, opacity: 0, scale: 0.94 }, { y: 0, opacity: 1, scale: 1, duration: 0.7, stagger: 0.07, ease: "back.out(1.3)", scrollTrigger: { trigger: cardsRef.current, start: "top 82%", once: true } });
      }
      if (docsRef.current) {
        gsap.fromTo(docsRef.current.querySelectorAll("li"), { x: -20, opacity: 0 }, { x: 0, opacity: 1, duration: 0.55, stagger: 0.07, ease: "power3.out", scrollTrigger: { trigger: docsRef.current, start: "top 85%", once: true } });
      }
    }, sectionRef);
    return () => ctx.revert();
  }, []);

  return (
    <section id="requirements" ref={sectionRef} className="px-6 py-28 sm:py-32">
      <div className="mx-auto max-w-7xl">
        <div className="requirements-heading mb-14 grid grid-cols-1 items-end gap-10 lg:grid-cols-[0.9fr_1.1fr]">
          <div>
            <p className="mb-5 text-xs font-bold uppercase tracking-[0.24em] text-[var(--gold)]">{content.requirements.eyebrow}</p>
            <h2 className="font-[family-name:var(--font-display)] text-4xl font-bold leading-tight tracking-tight sm:text-7xl">{content.requirements.title}</h2>
          </div>
          <p className="max-w-2xl text-lg leading-relaxed text-[var(--muted)]">{content.requirements.intro}</p>
        </div>

        {/* Key requirement criteria — label + value pairs */}
        <div ref={cardsRef} className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {content.requirements.bullets.map((item, i) => (
            <div key={item.label} className="card-hover relative flex flex-col justify-between overflow-hidden rounded-3xl border border-[var(--navy)]/10 bg-white/70 p-6 min-h-[180px]">
              <span className="absolute -right-4 -top-5 font-[family-name:var(--font-display)] text-7xl font-bold text-[var(--gold)]/12">{String(i + 1).padStart(2, "0")}</span>
              <div className="mb-6 flex h-10 w-10 items-center justify-center rounded-full bg-[var(--navy)] text-white">
                <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M20 6L9 17l-5-5" /></svg>
              </div>
              <p className="text-xs uppercase tracking-[0.18em] text-[var(--muted)] font-bold mb-1.5">{item.label}</p>
              <p className="font-[family-name:var(--font-display)] text-lg sm:text-xl font-bold text-[var(--navy)] leading-tight">{item.value}</p>
            </div>
          ))}
        </div>

        {/* Documents required */}
        <div ref={docsRef} className="mt-10 rounded-[2rem] bg-[var(--cream)] border border-[var(--gold)]/30 p-8 sm:p-10">
          <h3 className="font-[family-name:var(--font-display)] text-2xl sm:text-3xl font-bold text-[var(--navy)] mb-6">{content.requirements.docsTitle}</h3>
          <ul className="grid grid-cols-1 md:grid-cols-2 gap-3">
            {content.requirements.docs.map((doc) => (
              <li key={doc} className="flex items-start gap-3 group">
                <span className="mt-1.5 inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[var(--gold)]/15 text-[var(--gold)] group-hover:bg-[var(--gold)] group-hover:text-white transition-colors">
                  <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3"><path d="M20 6L9 17l-5-5" /></svg>
                </span>
                <span className="text-[var(--navy)] leading-relaxed">{doc}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* Move-in special CTA strip */}
        <div className="mt-10 flex flex-col items-start justify-between gap-6 rounded-3xl border border-[var(--gold)]/30 bg-[var(--navy)] p-6 text-white sm:p-8 md:flex-row md:items-center">
          <div>
            <p className="mb-2 text-xs font-bold uppercase tracking-[0.22em] text-[var(--gold)]">{content.requirements.specialLabel}</p>
            <h3 className="font-[family-name:var(--font-display)] text-3xl font-bold">{content.requirements.specialTitle}</h3>
          </div>
          <a href={content.contact.phoneHref} className="rounded-full bg-[var(--gold)] px-6 py-4 text-sm font-bold text-[var(--navy)] transition-colors hover:bg-white">{content.requirements.call}</a>
        </div>
      </div>
    </section>
  );
}
