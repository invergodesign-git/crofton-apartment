"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useSiteContent } from "./LanguageProvider";

gsap.registerPlugin(ScrollTrigger);

export default function FeeOverviewSection() {
  const content = useSiteContent();
  const sectionRef = useRef<HTMLElement>(null);
  const cardsRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!sectionRef.current) return;
    const ctx = gsap.context(() => {
      gsap.fromTo(".fees-heading", { y: 70, opacity: 0 }, { y: 0, opacity: 1, duration: 1, ease: "power3.out", scrollTrigger: { trigger: ".fees-heading", start: "top 84%", once: true } });
      if (cardsRef.current) {
        gsap.fromTo(cardsRef.current.children, { y: 70, opacity: 0 }, { y: 0, opacity: 1, duration: 0.8, stagger: 0.12, ease: "power3.out", scrollTrigger: { trigger: cardsRef.current, start: "top 82%", once: true } });
      }
    }, sectionRef);
    return () => ctx.revert();
  }, []);

  return (
    <section id="fees" ref={sectionRef} className="relative overflow-hidden bg-[var(--navy)] px-6 py-28 text-white sm:py-32">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_18%_20%,rgba(200,164,93,0.22),transparent_26%),radial-gradient(circle_at_82%_78%,rgba(143,160,128,0.16),transparent_28%)]" />
      <div className="relative mx-auto max-w-7xl">
        <div className="fees-heading mx-auto max-w-3xl text-center">
          <p className="mb-5 text-xs font-bold uppercase tracking-[0.24em] text-[var(--gold)]">{content.fees.eyebrow}</p>
          <h2 className="font-[family-name:var(--font-display)] text-4xl font-bold leading-tight tracking-tight sm:text-7xl">{content.fees.title}</h2>
          <p className="mt-5 text-lg leading-relaxed text-white/68">{content.fees.intro}</p>
        </div>

        <div ref={cardsRef} className="mt-14 grid grid-cols-1 gap-5 md:grid-cols-2">
          {content.fees.groups.map((group, index) => (
            <article key={group.title} className="card-hover rounded-[2rem] border border-white/12 bg-white/[0.06] p-7 backdrop-blur-xl">
              <div className="mb-6 flex items-start justify-between gap-3">
                <div>
                  <h3 className="font-[family-name:var(--font-display)] text-2xl sm:text-3xl font-bold text-white">{group.title}</h3>
                  <p className="text-xs uppercase tracking-[0.18em] text-white/55 mt-1">{group.subtitle}</p>
                </div>
                <span className="rounded-full bg-[var(--gold)] px-3 py-1 text-xs font-black text-[var(--navy)]">0{index + 1}</span>
              </div>
              <ul className="space-y-3">
                {group.items.map((item) => {
                  // Highlight specific value styles
                  const isDollar = /^\$\d/.test(item.value);
                  const isIncluded = item.value === "Included" || item.value === "Incluido";
                  const isZero = item.value === "$0";
                  const isCall = item.value.toLowerCase().includes("call") || item.value.toLowerCase().includes("llamar");

                  return (
                    <li key={item.label} className="flex items-start justify-between gap-3 pb-3 border-b border-white/10 last:border-0">
                      <div className="min-w-0 flex-1">
                        <p className="text-sm font-semibold text-white">{item.label}</p>
                        <p className="text-[11px] text-white/50 mt-0.5">{item.note}</p>
                      </div>
                      <span className={`shrink-0 text-sm font-bold whitespace-nowrap ${
                        isDollar ? "text-[var(--gold)]" :
                        isIncluded ? "text-[#a8d4a8]" :
                        isZero ? "text-[#a8d4a8]" :
                        isCall ? "text-white/65 italic" :
                        "text-white/85"
                      }`}>
                        {item.value}
                      </span>
                    </li>
                  );
                })}
              </ul>
            </article>
          ))}
        </div>

        <div className="mt-8 rounded-3xl border border-[var(--gold)]/30 bg-[var(--gold)]/12 p-5 text-center text-sm leading-relaxed text-white/80">
          {content.fees.disclaimer}
        </div>
      </div>
    </section>
  );
}
