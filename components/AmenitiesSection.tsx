"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useSiteContent } from "./LanguageProvider";

gsap.registerPlugin(ScrollTrigger);

export default function AmenitiesSection() {
  const content = useSiteContent();
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    if (!sectionRef.current) return;
    const ctx = gsap.context(() => {
      gsap.fromTo(".amenity-animate", { y: 80, opacity: 0 }, { y: 0, opacity: 1, duration: 0.9, stagger: 0.12, ease: "power3.out", scrollTrigger: { trigger: sectionRef.current, start: "top 76%", once: true } });
    }, sectionRef);
    return () => ctx.revert();
  }, []);

  const columns = [
    { title: content.amenities.apartmentTitle, items: content.amenities.apartment, image: "/crofton/gallery/gallery-2.jpeg" },
    { title: content.amenities.communityTitle, items: content.amenities.community, image: "/crofton/cover/pool-luxury.jpg" },
  ];

  return (
    <section id="amenities" ref={sectionRef} className="px-6 py-28 sm:py-32">
      <div className="mx-auto max-w-7xl">
        <div className="amenity-animate mb-14 max-w-4xl">
          <p className="mb-5 text-xs font-bold uppercase tracking-[0.24em] text-[var(--gold)]">{content.amenities.eyebrow}</p>
          <h2 className="font-[family-name:var(--font-display)] text-4xl font-bold leading-tight tracking-tight sm:text-7xl">{content.amenities.title}</h2>
          <p className="mt-5 max-w-3xl text-lg leading-relaxed text-[var(--muted)]">{content.amenities.intro}</p>
        </div>

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
          {columns.map((column) => (
            <article key={column.title} className="amenity-animate overflow-hidden rounded-[2rem] border border-[var(--navy)]/10 bg-white/70 shadow-xl shadow-[var(--navy)]/5 backdrop-blur">
              <div className="relative h-64 overflow-hidden bg-[var(--navy)]">
                <Image src={column.image} alt={column.title} fill sizes="(max-width: 1024px) 100vw, 50vw" className="object-cover transition-transform duration-700 hover:scale-105" />
                <div className="absolute inset-0 bg-gradient-to-t from-[var(--navy)]/85 via-transparent to-transparent" />
                <h3 className="absolute bottom-6 left-6 right-6 font-[family-name:var(--font-display)] text-4xl font-bold text-white">{column.title}</h3>
              </div>
              <div className="grid grid-cols-1 gap-3 p-6 sm:grid-cols-2">
                {column.items.map((item) => (
                  <div key={item} className="rounded-2xl border border-[var(--navy)]/8 bg-[var(--cream)]/70 p-4 text-sm font-semibold text-[var(--navy)]">
                    {item}
                  </div>
                ))}
              </div>
            </article>
          ))}
        </div>

        <p className="amenity-animate mt-7 rounded-3xl bg-[var(--navy)] p-5 text-center text-sm leading-relaxed text-white/70">{content.amenities.note}</p>
      </div>
    </section>
  );
}
