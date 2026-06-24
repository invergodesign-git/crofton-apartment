"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useSiteContent } from "./LanguageProvider";

gsap.registerPlugin(ScrollTrigger);

const studioImages = [
  { src: "/crofton/hero/ground-one-day.png", label: "Ground + One Exterior" },
  { src: "/crofton/hero/ground-one-modern.png", label: "Modern Apartment Cover" },
  { src: "/crofton/manja/luxury-front.png", label: "Premium Front View" },
  { src: "/crofton/gallery/gallery-5.jpeg", label: "Clean Interior" },
];

export default function WibeStudioShowcase() {
  const content = useSiteContent();
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    if (!sectionRef.current) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        ".wibe-title-line",
        { yPercent: 120, rotateX: -65, opacity: 0 },
        {
          yPercent: 0,
          rotateX: 0,
          opacity: 1,
          duration: 1.05,
          stagger: 0.08,
          ease: "power4.out",
          scrollTrigger: { trigger: sectionRef.current, start: "top 70%", once: true },
        }
      );

      gsap.utils.toArray<HTMLElement>(".wibe-card").forEach((card, index) => {
        gsap.fromTo(
          card,
          {
            y: 120,
            rotate: index % 2 === 0 ? -6 : 6,
            scale: 0.82,
            opacity: 0,
            clipPath: "inset(16% 12% 16% 12% round 38px)",
          },
          {
            y: 0,
            rotate: 0,
            scale: 1,
            opacity: 1,
            clipPath: "inset(0% 0% 0% 0% round 34px)",
            ease: "power3.out",
            scrollTrigger: {
              trigger: card,
              start: "top 84%",
              end: "bottom 35%",
              scrub: 1.1,
            },
          }
        );

        const img = card.querySelector("img");
        if (!img) return;
        gsap.fromTo(
          img,
          { scale: 1.22, yPercent: -8 },
          {
            scale: 1.02,
            yPercent: 8,
            ease: "none",
            scrollTrigger: {
              trigger: card,
              start: "top bottom",
              end: "bottom top",
              scrub: 1.2,
            },
          }
        );
      });

      gsap.to(".wibe-marquee-track", {
        xPercent: -50,
        ease: "none",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top bottom",
          end: "bottom top",
          scrub: 0.8,
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} className="relative overflow-hidden bg-[var(--cream)] py-24 sm:py-32">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_18%_12%,rgba(200,164,93,0.16),transparent_24%),radial-gradient(circle_at_84%_22%,rgba(11,29,57,0.08),transparent_28%)]" />

      <div className="relative mx-auto max-w-7xl px-6">
        <p className="mb-4 text-xs font-bold uppercase tracking-[0.28em] text-[var(--gold)]">{content.imageStudio.eyebrow}</p>
        <h2 className="overflow-hidden font-[family-name:var(--font-display)] text-5xl font-bold leading-[0.92] tracking-tight text-[var(--navy)] sm:text-7xl lg:text-8xl">
          <span className="wibe-title-line block">{content.imageStudio.title1}</span>
          <span className="wibe-title-line block text-[var(--gold)]">{content.imageStudio.title2}</span>
        </h2>
        <p className="mt-6 max-w-2xl text-lg leading-relaxed text-[var(--muted)]">
          {content.imageStudio.text}
        </p>
      </div>

      <div className="relative mt-16 overflow-hidden border-y border-[var(--gold)]/20 bg-[var(--navy)] py-5 text-white">
        <div className="wibe-marquee-track flex w-[200%] gap-8 whitespace-nowrap text-[11px] font-black uppercase tracking-[0.34em] text-[var(--gold)]">
          {Array.from({ length: 2 }).map((_, group) => (
            <div key={group} className="flex min-w-[50%] gap-8">
              {content.marquee.map((item) => (<span key={item}>{item}</span>))}
            </div>
          ))}
        </div>
      </div>

      <div className="relative mx-auto mt-16 grid max-w-7xl grid-cols-1 gap-6 px-6 md:grid-cols-2">
        {studioImages.map((item, index) => (
          <article
            key={item.src}
            className={`wibe-card group relative h-[360px] overflow-hidden rounded-[34px] border border-[var(--gold)]/25 bg-[var(--navy)] shadow-[0_28px_90px_rgba(11,29,57,0.14)] sm:h-[470px] ${index === 1 || index === 2 ? "md:translate-y-14" : ""}`}
          >
            <Image src={item.src} alt={content.imageStudio.labels[index]} fill sizes="(max-width: 768px) 100vw, 50vw" className="object-cover" />
            <div className="absolute inset-0 bg-gradient-to-t from-[var(--navy)]/82 via-[var(--navy)]/10 to-transparent" />
            <div className="absolute bottom-6 left-6 right-6 flex items-end justify-between gap-4">
              <div>
                <p className="text-[10px] font-black uppercase tracking-[0.26em] text-[var(--gold)]">0{index + 1}</p>
                <h3 className="mt-2 font-[family-name:var(--font-display)] text-3xl font-bold text-white sm:text-4xl">{content.imageStudio.labels[index]}</h3>
              </div>
              <span className="rounded-full bg-white/14 px-4 py-2 text-[10px] font-bold uppercase tracking-[0.18em] text-white backdrop-blur-md">{content.imageStudio.scroll}</span>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
