"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useSiteContent } from "./LanguageProvider";

gsap.registerPlugin(ScrollTrigger);

export default function PetParkingSection() {
  const content = useSiteContent();
  const sectionRef = useRef<HTMLElement>(null);
  const [breedsOpen, setBreedsOpen] = useState(false);

  useEffect(() => {
    if (!sectionRef.current) return;
    const ctx = gsap.context(() => {
      gsap.fromTo(".policy-animate", { y: 70, opacity: 0, scale: 0.96 }, { y: 0, opacity: 1, scale: 1, duration: 0.8, stagger: 0.12, ease: "power3.out", scrollTrigger: { trigger: sectionRef.current, start: "top 78%", once: true } });
    }, sectionRef);
    return () => ctx.revert();
  }, []);

  const { pet, parking } = content.petParking;

  return (
    <section id="pet-parking" ref={sectionRef} className="px-6 py-28 sm:py-32">
      <div className="mx-auto max-w-7xl">
        {/* Header */}
        <div className="policy-animate mb-14 grid grid-cols-1 items-end gap-8 lg:grid-cols-[0.9fr_1.1fr]">
          <div>
            <p className="mb-5 text-xs font-bold uppercase tracking-[0.24em] text-[var(--gold)]">{content.petParking.eyebrow}</p>
            <h2 className="font-[family-name:var(--font-display)] text-4xl font-bold leading-tight tracking-tight sm:text-7xl">{content.petParking.title}</h2>
          </div>
          <p className="max-w-2xl text-lg leading-relaxed text-[var(--muted)]">{content.petParking.intro}</p>
        </div>

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
          {/* PET POLICY */}
          <article className="policy-animate card-hover rounded-[2rem] bg-[var(--navy)] text-white p-7 sm:p-8 relative overflow-hidden">
            <div className="absolute -right-16 -top-16 h-60 w-60 rounded-full bg-[var(--gold)]/15 blur-3xl" />

            <div className="relative">
              <div className="mb-6 flex items-center gap-4">
                <span className="flex h-14 w-14 items-center justify-center rounded-2xl bg-[var(--gold)]/15 border border-[var(--gold)]/35 text-[var(--gold)]">
                  <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
                    <circle cx="5" cy="9" r="2" /><circle cx="19" cy="9" r="2" />
                    <circle cx="9" cy="5" r="2" /><circle cx="15" cy="5" r="2" />
                    <path d="M12 22c5 0 7-3.5 7-6 0-2-1.8-4-4-4-1.4 0-2.3.6-3 1.2-.7-.6-1.6-1.2-3-1.2-2.2 0-4 2-4 4 0 2.5 2 6 7 6Z" />
                  </svg>
                </span>
                <h3 className="font-[family-name:var(--font-display)] text-3xl font-bold">{pet.title}</h3>
              </div>

              <p className="text-white/75 leading-relaxed mb-6">{pet.summary}</p>

              <ul className="space-y-2.5 mb-6">
                {pet.rules.map((rule) => (
                  <li key={rule.label} className="flex items-start justify-between gap-3 py-2 border-b border-white/10 last:border-0">
                    <span className="text-sm text-white/85">{rule.label}</span>
                    <span className="text-sm text-[var(--gold)] font-bold text-right shrink-0">{rule.value}</span>
                  </li>
                ))}
              </ul>

              {/* Restricted breeds — collapsible */}
              <div className="rounded-2xl bg-white/5 border border-white/10 overflow-hidden">
                <button
                  onClick={() => setBreedsOpen(!breedsOpen)}
                  className="w-full flex items-center justify-between gap-3 px-5 py-4 text-left"
                  aria-expanded={breedsOpen}
                >
                  <span>
                    <p className="font-semibold text-white text-sm">{pet.breedsTitle}</p>
                    <p className="text-xs text-white/55 mt-0.5">{pet.breeds.length} breeds</p>
                  </span>
                  <span className={`inline-flex h-7 w-7 items-center justify-center rounded-full bg-[var(--gold)]/15 text-[var(--gold)] transition-transform ${breedsOpen ? "rotate-45" : ""}`}>
                    <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3"><path d="M12 5v14M5 12h14" /></svg>
                  </span>
                </button>
                <div className={`grid transition-all duration-400 ease-out ${breedsOpen ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"}`}>
                  <div className="overflow-hidden">
                    <div className="px-5 pb-5 pt-1">
                      <p className="text-xs text-white/65 leading-relaxed mb-3">{pet.breedsIntro}</p>
                      <div className="flex flex-wrap gap-1.5">
                        {pet.breeds.map((b) => (
                          <span key={b} className="text-[10px] px-2 py-1 rounded-full bg-white/10 text-white/80 border border-white/15">{b}</span>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </article>

          {/* CARS & PARKING */}
          <article className="policy-animate card-hover rounded-[2rem] border border-[var(--navy)]/10 bg-white/70 p-7 sm:p-8 backdrop-blur shadow-xl shadow-[var(--navy)]/5 relative overflow-hidden">
            <div className="absolute -right-12 -top-12 h-48 w-48 rounded-full bg-[var(--gold)]/12 blur-2xl" />

            <div className="relative">
              <div className="mb-6 flex items-center gap-4">
                <span className="flex h-14 w-14 items-center justify-center rounded-2xl bg-[var(--gold)]/15 border border-[var(--gold)]/35 text-[var(--gold)]">
                  <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
                    <path d="M5 17h14M5 17a2 2 0 0 1-2-2v-3l2-5h14l2 5v3a2 2 0 0 1-2 2M5 17l-1 3h2l1-3M19 17l1 3h-2l-1-3" />
                    <circle cx="7" cy="14" r="1.5" /><circle cx="17" cy="14" r="1.5" />
                  </svg>
                </span>
                <h3 className="font-[family-name:var(--font-display)] text-3xl font-bold text-[var(--navy)]">{parking.title}</h3>
              </div>

              <p className="text-[var(--muted)] leading-relaxed mb-6">{parking.summary}</p>

              <ul className="space-y-2.5 mb-6">
                {parking.rules.map((rule) => (
                  <li key={rule.label} className="flex items-start justify-between gap-3 py-2 border-b border-[var(--navy)]/8 last:border-0">
                    <span className="text-sm text-[var(--navy)]">{rule.label}</span>
                    <span className="text-sm text-[var(--gold)] font-bold text-right shrink-0">{rule.value}</span>
                  </li>
                ))}
              </ul>

              <div className="rounded-2xl bg-[var(--cream)] border border-[var(--gold)]/25 p-4">
                <p className="text-xs text-[var(--muted)] leading-relaxed italic">{parking.guestNote}</p>
              </div>
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}
