"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useSiteContent } from "./LanguageProvider";

gsap.registerPlugin(ScrollTrigger);

export default function OfficeHoursSection() {
  const content = useSiteContent();
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    if (!sectionRef.current) return;
    const ctx = gsap.context(() => {
      gsap.fromTo(".oh-animate", { y: 65, opacity: 0 }, { y: 0, opacity: 1, duration: 0.9, stagger: 0.1, ease: "power3.out", scrollTrigger: { trigger: sectionRef.current, start: "top 80%", once: true } });
    }, sectionRef);
    return () => ctx.revert();
  }, []);

  const oh = content.officeHours;

  return (
    <section id="location" ref={sectionRef} className="px-6 py-28 sm:py-32">
      <div className="mx-auto max-w-7xl">
        <div className="oh-animate mb-14 text-center">
          <p className="mb-5 text-xs font-bold uppercase tracking-[0.24em] text-[var(--gold)]">{oh.eyebrow}</p>
          <h2 className="font-[family-name:var(--font-display)] text-4xl font-bold leading-tight tracking-tight sm:text-7xl">{oh.title}</h2>
          <p className="mx-auto mt-5 max-w-2xl text-lg leading-relaxed text-[var(--muted)]">{oh.intro}</p>
        </div>

        <div className="grid grid-cols-1 gap-6">
          {/* Hours table + walk-ins + emergency + languages */}
          <div className="grid grid-cols-1 gap-5 lg:grid-cols-2">
            {/* Hours card */}
            <div className="oh-animate rounded-[2rem] bg-[var(--navy)] text-white p-7 sm:p-8 relative overflow-hidden">
              <div className="absolute -right-16 -top-16 h-56 w-56 rounded-full bg-[var(--gold)]/15 blur-3xl" />
              <p className="relative text-xs uppercase tracking-[0.22em] text-[var(--gold)] font-bold mb-5">{oh.eyebrow}</p>
              <ul className="relative space-y-2.5">
                {oh.hours.map((h) => (
                  <li key={h.day} className="flex items-center justify-between gap-4 py-2 border-b border-white/12 last:border-0">
                    <span className="font-[family-name:var(--font-display)] text-lg sm:text-xl font-bold">{h.day}</span>
                    <span className={`text-sm ${h.closed ? "text-white/45 italic" : "text-white/85"}`}>
                      {h.closed ? "Closed" : `${h.open} – ${h.close}`}
                    </span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Walk-ins + Emergency + Languages */}
            <div className="oh-animate grid grid-cols-1 gap-3">
              <div className="rounded-2xl bg-[var(--gold)]/12 border border-[var(--gold)]/35 p-5">
                <div className="flex items-center gap-3 mb-1.5">
                  <span className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-[var(--gold)]/25 text-[var(--gold)]">
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M4.93 19.07l1.41-1.41M17.66 6.34l1.41-1.41" /><circle cx="12" cy="12" r="5" /></svg>
                  </span>
                  <p className="font-bold text-[var(--navy)] text-sm uppercase tracking-[0.12em]">{oh.walkInsLabel}</p>
                </div>
                <p className="text-sm text-[var(--navy)]/80 leading-relaxed">{oh.walkInsBody}</p>
              </div>

              <a
                href={content.contact.phoneHref}
                className="rounded-2xl bg-white border border-[var(--navy)]/12 p-5 hover:border-[var(--gold)]/45 transition-colors block"
              >
                <p className="text-[10px] uppercase tracking-[0.18em] text-[var(--muted)] font-bold mb-1.5">{oh.emergencyLabel}</p>
                <p className="font-[family-name:var(--font-display)] text-2xl font-bold text-[var(--navy)]">{oh.emergencyPhone}</p>
              </a>

              <div className="rounded-2xl bg-white/65 border border-[var(--navy)]/10 p-5">
                <p className="text-[10px] uppercase tracking-[0.18em] text-[var(--muted)] font-bold mb-2">{oh.languagesLabel}</p>
                <div className="flex flex-wrap gap-2">
                  {oh.languages.map((lng) => (
                    <span key={lng} className="rounded-full bg-[var(--navy)] text-white px-3 py-1 text-xs font-semibold">{lng}</span>
                  ))}
                </div>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
