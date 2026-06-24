"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useSiteContent } from "./LanguageProvider";

gsap.registerPlugin(ScrollTrigger);

export default function CTASection() {
  const content = useSiteContent();
  const sectionRef = useRef<HTMLElement>(null);
  const marqueeRef = useRef<HTMLDivElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!sectionRef.current) return;
    const ctx = gsap.context(() => {
      gsap.to(marqueeRef.current, { xPercent: -50, ease: "none", scrollTrigger: { trigger: sectionRef.current, start: "top bottom", end: "bottom top", scrub: 1 } });
      gsap.fromTo(contentRef.current, { y: 80, opacity: 0, scale: 0.96 }, { y: 0, opacity: 1, scale: 1, duration: 1, ease: "power3.out", scrollTrigger: { trigger: contentRef.current, start: "top 85%", once: true } });
    }, sectionRef);
    return () => ctx.revert();
  }, []);

  return (
    <section id="contact" ref={sectionRef} className="overflow-hidden px-6 py-28 sm:py-32">
      <div className="relative mx-auto max-w-7xl">
        <div ref={marqueeRef} className="pointer-events-none absolute left-0 top-1/2 flex -translate-y-1/2 whitespace-nowrap">
          {Array(8).fill(0).map((_, i) => (
            <span key={i} className="mx-8 font-[family-name:var(--font-display)] text-7xl font-bold tracking-tight text-[var(--navy)]/10 sm:text-9xl">Crofton Place</span>
          ))}
        </div>

        <div ref={contentRef} className="relative overflow-hidden rounded-[2.5rem] border border-[var(--gold)]/25 bg-white/78 p-8 text-center shadow-2xl shadow-[var(--navy)]/10 backdrop-blur sm:p-12 lg:p-16">
          <div className="absolute -left-16 -top-16 h-64 w-64 rounded-full bg-[var(--gold)]/15 blur-2xl" />
          <div className="absolute -bottom-20 -right-16 h-72 w-72 rounded-full bg-[var(--navy)]/10 blur-2xl" />
          <div className="relative">
            <p className="mb-5 text-xs font-bold uppercase tracking-[0.24em] text-[var(--gold)]">{content.cta.eyebrow}</p>
            <h2 className="mx-auto max-w-4xl font-[family-name:var(--font-display)] text-4xl font-bold leading-tight tracking-tight text-[var(--navy)] sm:text-7xl">{content.cta.title}</h2>
            <p className="mx-auto mb-8 mt-6 max-w-2xl leading-relaxed text-[var(--muted)]">{content.cta.intro}</p>

            <div className="mx-auto mb-10 grid max-w-5xl grid-cols-1 gap-4 md:grid-cols-3">
              <a href={content.contact.phoneHref} className="rounded-3xl bg-[var(--navy)] p-6 text-white transition-transform hover:-translate-y-2">
                <p className="mb-2 text-xs uppercase tracking-[0.18em] text-[var(--gold)]">{content.cta.callLabel}</p>
                <p className="font-[family-name:var(--font-display)] text-2xl font-bold">{content.contact.phone}</p>
              </a>
              <a href={content.contact.emailHref} className="rounded-3xl bg-[var(--navy)] p-6 text-white transition-transform hover:-translate-y-2">
                <p className="mb-2 text-xs uppercase tracking-[0.18em] text-[var(--gold)]">{content.cta.emailLabel}</p>
                <p className="break-words text-sm font-semibold">{content.contact.email}</p>
              </a>
              <a href={content.contact.mapHref} target="_blank" rel="noreferrer" className="rounded-3xl bg-[var(--navy)] p-6 text-white transition-transform hover:-translate-y-2">
                <p className="mb-2 text-xs uppercase tracking-[0.18em] text-[var(--gold)]">{content.cta.addressLabel}</p>
                <p className="font-[family-name:var(--font-display)] text-xl font-bold">{content.contact.addressLine1}<br />{content.contact.addressLine2}</p>
              </a>
            </div>

            <div className="flex flex-col justify-center gap-3 sm:flex-row">
              <a href={content.contact.phoneHref} className="rounded-full bg-[var(--navy)] px-8 py-4 text-sm font-semibold text-white transition-colors hover:bg-[var(--gold)] hover:text-[var(--navy)]">{content.cta.callNow}</a>
              <a href={`${content.contact.emailHref}?subject=Book%20a%20Viewing%20-%20Crofton%20Place%20Apartments`} className="rounded-full border border-[var(--navy)]/15 px-8 py-4 text-sm font-medium transition-colors hover:border-[var(--gold)]">{content.cta.sendEmail}</a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
