"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useSiteContent } from "./LanguageProvider";

gsap.registerPlugin(ScrollTrigger);

export default function ShowcaseSection() {
  const content = useSiteContent();
  const sectionRef = useRef<HTMLElement>(null);
  const mapRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!sectionRef.current) return;
    const ctx = gsap.context(() => {
      gsap.fromTo(".location-heading", { y: 80, opacity: 0 }, { y: 0, opacity: 1, duration: 1.1, ease: "power3.out", scrollTrigger: { trigger: ".location-heading", start: "top 85%", once: true } });
      if (mapRef.current) {
        gsap.fromTo(mapRef.current, { y: 70, scale: 0.94, opacity: 0 }, { y: 0, scale: 1, opacity: 1, duration: 1.2, ease: "power3.out", scrollTrigger: { trigger: mapRef.current, start: "top 85%", once: true } });
      }
    }, sectionRef);
    return () => ctx.revert();
  }, []);

  return (
    <section id="location" ref={sectionRef} className="overflow-hidden px-6 py-28 sm:py-32">
      <div className="mx-auto max-w-7xl">
        <div className="location-heading mb-14 text-center">
          <p className="mb-5 text-xs font-bold uppercase tracking-[0.24em] text-[var(--gold)]">{content.location.eyebrow}</p>
          <h2 className="font-[family-name:var(--font-display)] text-4xl font-bold leading-tight tracking-tight sm:text-7xl">{content.location.title}</h2>
          <p className="mx-auto mt-5 max-w-2xl text-lg text-[var(--muted)]">{content.location.intro}</p>
        </div>

        <div ref={mapRef} className="map-card overflow-hidden rounded-[2rem] border border-[var(--gold)]/25 bg-[var(--navy)] shadow-2xl shadow-[var(--navy)]/10">
          <div className="grid grid-cols-1 lg:grid-cols-[0.85fr_1.15fr]">
            <div className="relative flex min-h-[420px] flex-col justify-between overflow-hidden p-8 text-white sm:p-10">
              <div className="absolute -right-20 -top-20 h-72 w-72 rounded-full bg-[var(--gold)]/15" />
              <div className="relative">
                <p className="mb-4 text-xs font-bold uppercase tracking-[0.24em] text-[var(--gold)]">Address</p>
                <h3 className="mb-5 whitespace-pre-line font-[family-name:var(--font-display)] text-4xl font-bold leading-tight sm:text-5xl">{content.location.address}</h3>
                <p className="max-w-md leading-relaxed text-white/65">{content.location.text}</p>
              </div>
              <div className="relative mt-8 flex flex-col gap-3 sm:flex-row">
                <a href={content.contact.mapHref} target="_blank" rel="noreferrer" className="rounded-full bg-[var(--gold)] px-6 py-4 text-center text-sm font-bold text-[var(--navy)] transition-colors hover:bg-white">{content.location.openMap}</a>
                <a href={content.contact.phoneHref} className="rounded-full border border-white/15 px-6 py-4 text-center text-sm font-bold transition-colors hover:border-[var(--gold)]">{content.location.call}</a>
              </div>
            </div>
            <div className="relative min-h-[420px] bg-white">
              <iframe
                title="Crofton Place Apartments Google Map"
                src={content.contact.mapEmbed}
                className="absolute inset-0 h-full w-full border-0"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                allowFullScreen
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
