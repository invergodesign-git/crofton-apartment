"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useSiteContent } from "./LanguageProvider";

gsap.registerPlugin(ScrollTrigger);

export default function FAQSection() {
  const content = useSiteContent();
  const sectionRef = useRef<HTMLElement>(null);
  const [open, setOpen] = useState(0);

  useEffect(() => {
    if (!sectionRef.current) return;
    const ctx = gsap.context(() => {
      gsap.fromTo(".faq-animate", { y: 65, opacity: 0 }, { y: 0, opacity: 1, duration: 0.85, stagger: 0.08, ease: "power3.out", scrollTrigger: { trigger: sectionRef.current, start: "top 80%", once: true } });
    }, sectionRef);
    return () => ctx.revert();
  }, []);

  return (
    <section id="faq" ref={sectionRef} className="relative overflow-hidden bg-[var(--cream)] px-6 py-28 sm:py-32">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_14%_16%,rgba(200,164,93,0.18),transparent_24%),radial-gradient(circle_at_88%_72%,rgba(11,29,57,0.08),transparent_30%)]" />
      <div className="relative mx-auto max-w-5xl">
        <div className="faq-animate mb-12 text-center">
          <p className="mb-5 text-xs font-bold uppercase tracking-[0.24em] text-[var(--gold)]">{content.faq.eyebrow}</p>
          <h2 className="font-[family-name:var(--font-display)] text-4xl font-bold leading-tight tracking-tight sm:text-7xl">{content.faq.title}</h2>
        </div>
        <div className="space-y-4">
          {content.faq.items.map((item, index) => (
            <div key={item.q} className="faq-animate overflow-hidden rounded-3xl border border-[var(--navy)]/10 bg-white/75 shadow-lg shadow-[var(--navy)]/5">
              <button onClick={() => setOpen(open === index ? -1 : index)} className="flex w-full items-center justify-between gap-5 px-6 py-5 text-left sm:px-8">
                <span className="font-[family-name:var(--font-display)] text-2xl font-bold text-[var(--navy)]">{item.q}</span>
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[var(--navy)] text-white">{open === index ? "−" : "+"}</span>
              </button>
              {open === index && <p className="px-6 pb-6 leading-relaxed text-[var(--muted)] sm:px-8">{item.a}</p>}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
