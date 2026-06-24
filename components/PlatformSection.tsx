"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import TiltedCard from "./TiltedCard";
import { useLanguage } from "./LanguageProvider";

gsap.registerPlugin(ScrollTrigger);

const gallery = [
  { nameEn: "Walk-In Storage", nameEs: "Almacenaje", catEn: "Closet", catEs: "Clóset", img: "/crofton/gallery/gallery-1.jpeg" },
  { nameEn: "Open Kitchen", nameEs: "Cocina Abierta", catEn: "Kitchen", catEs: "Cocina", img: "/crofton/gallery/gallery-2.jpeg" },
  { nameEn: "Full Bathroom", nameEs: "Baño Completo", catEn: "Bathroom", catEs: "Baño", img: "/crofton/gallery/gallery-3.jpeg" },
  { nameEn: "Bright Hallway", nameEs: "Pasillo Iluminado", catEn: "Interior", catEs: "Interior", img: "/crofton/gallery/gallery-4.jpeg" },
  { nameEn: "Tile Living Area", nameEs: "Sala con Piso", catEn: "Living", catEs: "Sala", img: "/crofton/gallery/gallery-5.jpeg" },
  { nameEn: "Ready Bedroom", nameEs: "Recámara Lista", catEn: "Bedroom", catEs: "Recámara", img: "/crofton/gallery/gallery-6.jpeg" },
  { nameEn: "Clean Finishes", nameEs: "Acabados Limpios", catEn: "Move-In Ready", catEs: "Lista para Mudanza", img: "/crofton/gallery/gallery-8.jpeg" },
  { nameEn: "Room Views", nameEs: "Vistas de Cuartos", catEn: "Interior", catEs: "Interior", img: "/crofton/gallery/gallery-10.jpeg" },
];

export default function PlatformSection() {
  const { content, language } = useLanguage();
  const isSpanish = language === "es";
  const sectionRef = useRef<HTMLElement>(null);
  const headingRef = useRef<HTMLDivElement>(null);
  const gridRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!sectionRef.current) return;
    const ctx = gsap.context(() => {
      if (headingRef.current) {
        gsap.fromTo(headingRef.current, { y: 100, opacity: 0 }, { y: 0, opacity: 1, duration: 1.2, ease: "power3.out", scrollTrigger: { trigger: headingRef.current, start: "top 85%", once: true } });
      }
      if (gridRef.current) {
        gsap.fromTo(gridRef.current, { scale: 0.92, opacity: 0, y: 60 }, { scale: 1, opacity: 1, y: 0, duration: 1.5, ease: "power3.out", scrollTrigger: { trigger: gridRef.current, start: "top 85%", once: true } });
      }
    }, sectionRef);
    return () => ctx.revert();
  }, []);

  return (
    <section id="gallery" ref={sectionRef} className="px-6 py-28 sm:py-32">
      <div className="mx-auto max-w-7xl">
        <div ref={headingRef} className="mb-12">
          <p className="mb-5 text-xs font-bold uppercase tracking-[0.24em] text-[var(--gold)]">{content.gallery.eyebrow}</p>
          <div className="flex flex-wrap items-baseline gap-4">
            <h2 className="font-[family-name:var(--font-display)] text-6xl font-bold tracking-tight sm:text-8xl lg:text-[9rem]">{content.gallery.title}</h2>
            <span className="text-2xl font-light italic text-[var(--gold)] sm:text-3xl">( Real Photos )</span>
          </div>
          <p className="mt-6 max-w-3xl text-lg text-[var(--muted)] sm:text-xl">{content.gallery.intro}</p>
        </div>

        <div ref={gridRef} className="relative overflow-hidden rounded-3xl border border-[var(--gold)]/20 bg-[var(--navy)] p-6 shadow-2xl shadow-[var(--navy)]/10 sm:p-10">
          <div className="mb-8 flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-center">
            <div className="flex items-center gap-3">
              <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-[var(--gold)] text-xs font-bold text-[var(--navy)]">CP</div>
              <span className="text-sm text-white/65">{content.gallery.label}</span>
            </div>
            <div className="flex flex-wrap gap-2">
              {(isSpanish ? ["Cocina", "Baño", "Cuartos", "Clósets"] : ["Kitchen", "Bath", "Rooms", "Closets"]).map((tab) => (
                <span key={tab} className="cursor-pointer rounded-full border border-white/10 px-3 py-1.5 text-xs text-white/45 transition-colors hover:border-[var(--gold)]/50 hover:text-white">{tab}</span>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 gap-5 sm:grid-cols-3 lg:grid-cols-4">
            {gallery.map((item, i) => {
              const name = isSpanish ? item.nameEs : item.nameEn;
              const cat = isSpanish ? item.catEs : item.catEn;
              return (
                <TiltedCard key={item.img} imageSrc={item.img} altText={name} containerHeight="230px" containerWidth="100%" imageHeight="230px" imageWidth="100%" rotateAmplitude={10} scaleOnHover={1.04} showMobileWarning={false} showTooltip captionText={name}>
                  <div className="absolute inset-0 bg-gradient-to-t from-[var(--navy)]/85 via-[var(--navy)]/10 to-transparent" />
                  <div className="relative mt-auto">
                    <p className="mb-1 text-[10px] uppercase tracking-[0.16em] text-[var(--gold)]">{cat}</p>
                    <p className="font-[family-name:var(--font-display)] text-lg font-bold tracking-tight text-white">{name}</p>
                  </div>
                </TiltedCard>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
