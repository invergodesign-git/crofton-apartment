"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useSiteContent } from "./LanguageProvider";

gsap.registerPlugin(ScrollTrigger);

export default function ResidentPortalSection() {
  const content = useSiteContent();
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    if (!sectionRef.current) return;
    const ctx = gsap.context(() => {
      gsap.fromTo(".resident-animate", { y: 75, opacity: 0 }, { y: 0, opacity: 1, duration: 0.9, stagger: 0.12, ease: "power3.out", scrollTrigger: { trigger: sectionRef.current, start: "top 80%", once: true } });
    }, sectionRef);
    return () => ctx.revert();
  }, []);

  return (
    <section id="resident" ref={sectionRef} className="px-6 py-28 sm:py-32">
      <div className="resident-animate mx-auto max-w-7xl overflow-hidden rounded-[2.5rem] border border-[var(--gold)]/30 bg-[var(--navy)] text-white shadow-2xl shadow-[var(--navy)]/15">
        <div className="grid grid-cols-1 lg:grid-cols-[1fr_0.8fr]">
          <div className="p-8 sm:p-12 lg:p-16">
            <p className="mb-5 text-xs font-bold uppercase tracking-[0.24em] text-[var(--gold)]">{content.resident.eyebrow}</p>
            <h2 className="font-[family-name:var(--font-display)] text-4xl font-bold leading-tight tracking-tight sm:text-7xl">{content.resident.title}</h2>
            <p className="mt-6 max-w-2xl text-lg leading-relaxed text-white/68">{content.resident.intro}</p>
            <div className="mt-9 grid grid-cols-1 gap-3 sm:grid-cols-2">
              {content.resident.actions.map((item) => (
                <div key={item} className="rounded-2xl border border-white/12 bg-white/8 p-4 text-sm font-semibold text-white/80">{item}</div>
              ))}
            </div>
            <div className="mt-9 flex flex-col gap-3 sm:flex-row">
              <a href={content.contact.phoneHref} className="rounded-full bg-[var(--gold)] px-7 py-4 text-center text-sm font-black text-[var(--navy)] transition-transform hover:-translate-y-1">{content.resident.cta1}</a>
              <a href={`${content.contact.emailHref}?subject=Crofton%20Place%20Apartments%20Question`} className="rounded-full border border-white/20 px-7 py-4 text-center text-sm font-black text-white transition-all hover:-translate-y-1 hover:border-[var(--gold)]">{content.resident.cta2}</a>
            </div>
          </div>
          <div className="relative min-h-[360px] bg-[linear-gradient(135deg,rgba(200,164,93,0.24),rgba(255,255,255,0.06))] p-8 sm:p-12">
            <div className="absolute right-8 top-8 h-28 w-28 rounded-full bg-[var(--gold)]/25 blur-2xl" />
            <div className="relative flex h-full flex-col justify-end rounded-[2rem] border border-white/12 bg-white/8 p-7 backdrop-blur-xl">
              <p className="text-xs font-bold uppercase tracking-[0.22em] text-[var(--gold)]">Crofton Place</p>
              <p className="mt-4 font-[family-name:var(--font-display)] text-5xl font-bold">{content.contact.phone}</p>
              <p className="mt-4 break-words text-white/68">{content.contact.email}</p>
              <p className="mt-8 text-white/68">{content.contact.addressLine1}<br />{content.contact.addressLine2}</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
