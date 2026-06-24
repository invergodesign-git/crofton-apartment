"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useSiteContent } from "./LanguageProvider";

gsap.registerPlugin(ScrollTrigger);

const heroSlides = [
  { src: "/crofton/slideshow-8k/crofton-slideshow-8k-1.jpg", alt: "Crofton Place Apartments sunny exterior building view" },
  { src: "/crofton/slideshow-8k/crofton-slideshow-8k-2.jpg", alt: "Crofton Place Apartments front community view" },
  { src: "/crofton/slideshow-8k/crofton-slideshow-8k-4.jpg", alt: "Crofton Place Apartments sidewalk and street view" },
  { src: "/crofton/slideshow-8k/crofton-slideshow-8k-6.jpg", alt: "Crofton Place Apartments landscaped courtyard view" },
];

export default function Hero() {
  const content = useSiteContent();
  const containerRef = useRef<HTMLElement>(null);
  const headingRef = useRef<HTMLHeadingElement>(null);
  const subtitleRef = useRef<HTMLParagraphElement>(null);
  const badgeRef = useRef<HTMLDivElement>(null);
  const bgRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ delay: 0.2 });

      tl.fromTo(
        bgRef.current,
        { scale: 1.08, opacity: 0, filter: "brightness(0.7) contrast(1.05)" },
        { scale: 1, opacity: 1, filter: "brightness(1) contrast(1.15)", duration: 1.2, ease: "power4.out" },
        0
      );

      if (badgeRef.current) {
        tl.fromTo(
          badgeRef.current,
          { y: -24, opacity: 0, scale: 0.96 },
          { y: 0, opacity: 1, scale: 1, duration: 0.75, ease: "power3.out" },
          0.15
        );
      }

      if (headingRef.current) {
        const words = headingRef.current.querySelectorAll(".word");
        tl.fromTo(
          words,
          { y: 135, rotateX: -88, opacity: 0, transformOrigin: "50% 100%" },
          { y: 0, rotateX: 0, opacity: 1, duration: 1.25, stagger: 0.08, ease: "power4.out" },
          0.26
        );
      }

      if (subtitleRef.current) {
        tl.fromTo(
          subtitleRef.current,
          { y: 38, opacity: 0, filter: "blur(8px)" },
          { y: 0, opacity: 1, filter: "blur(0px)", duration: 0.9, ease: "power3.out" },
          0.82
        );
      }

      gsap.to(bgRef.current, {
        yPercent: -10,
        scale: 1.08,
        ease: "none",
        scrollTrigger: {
          trigger: containerRef.current,
          start: "top top",
          end: "bottom top",
          scrub: 1.15,
        },
      });

      gsap.to(".hero-cta", {
        y: -8,
        duration: 2.6,
        repeat: -1,
        yoyo: true,
        ease: "sine.inOut",
        stagger: 0.25,
      });
    }, containerRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="home"
      ref={containerRef}
      className="relative flex min-h-screen items-center overflow-hidden px-6 pb-24 pt-32"
    >
      <div ref={bgRef} className="absolute inset-0 pointer-events-none bg-[var(--navy)]">
        {heroSlides.map((slide, index) => (
          <Image
            key={slide.src}
            src={slide.src}
            alt={slide.alt}
            fill
            sizes="100vw"
            className="hero-bg-slide object-cover object-center"
            priority={index === 0}
            style={{ animationDelay: `${index * 6}s` }}
          />
        ))}
        <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(255,250,240,0.08)_0%,rgba(255,250,240,0.12)_34%,rgba(11,29,57,0.34)_100%)]" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_72%_15%,rgba(200,164,93,0.14),transparent_27%),radial-gradient(circle_at_18%_22%,rgba(255,255,255,0.10),transparent_24%)]" />
      </div>

      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <div className="absolute -top-24 -right-24 h-[430px] w-[430px] rounded-full bg-[var(--gold)]/14 blur-3xl" />
        <div className="absolute top-32 -left-32 h-[360px] w-[360px] rounded-full bg-[var(--navy)]/10 blur-3xl" />
        <div className="absolute inset-x-0 bottom-0 h-56 bg-gradient-to-t from-[var(--navy)]/60 via-transparent to-transparent" />
      </div>

      <div className="relative mx-auto flex max-w-7xl flex-col items-center text-center">
        <div
          ref={badgeRef}
          className="mb-6 flex items-center gap-3 rounded-full border border-[var(--gold)]/55 bg-white/74 px-4 py-2 shadow-[0_10px_40px_rgba(11,29,57,0.16)] backdrop-blur-sm"
        >
          <span className="relative flex h-2.5 w-2.5">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[var(--gold)] opacity-75" />
            <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-[var(--gold)]" />
          </span>
          <span className="text-xs font-bold uppercase tracking-[0.22em] text-[var(--navy)]">
            {content.hero.badge}
          </span>
        </div>

        <div className="mb-6 w-full perspective-[1000px]">
          <h1
            ref={headingRef}
            className="font-[family-name:var(--font-display)] font-bold leading-[0.98] tracking-[-0.05em] text-white drop-shadow-[0_20px_54px_rgba(11,29,57,0.65)]"
            style={{ fontSize: "clamp(3rem, 8.5vw, 8.4rem)" }}
          >
            <span className="word inline-block">{content.hero.title[0]}</span>{" "}
            <span className="word inline-block text-[var(--gold)]">{content.hero.title[1]}</span>{" "}
            <span className="word inline-block">{content.hero.title[2]}</span>
          </h1>
        </div>

        <p
          ref={subtitleRef}
          className="mb-4 max-w-3xl rounded-[28px] border border-white/45 bg-white/72 px-5 py-4 text-base leading-relaxed text-[var(--muted)] shadow-[0_20px_80px_rgba(11,29,57,0.18)] backdrop-blur-sm sm:text-xl"
        >
          {content.hero.subtitle}
        </p>

        <p className="mb-10 italic text-[var(--gold)] text-sm sm:text-base font-medium tracking-wide drop-shadow-[0_2px_12px_rgba(11,29,57,0.5)]">
          {content.hero.tagline}
        </p>

        <div className="flex flex-col items-center gap-4 sm:flex-row">
          <a
            href="#floor-plans"
            className="hero-cta shine relative overflow-hidden rounded-full bg-[var(--navy)] px-8 py-4 text-sm font-semibold text-white shadow-xl shadow-[var(--navy)]/15 transition-transform hover:scale-105"
          >
            {content.hero.primary}
          </a>
          <a
            href={content.contact.phoneHref}
            className="hero-cta rounded-full border border-white/45 bg-white/76 px-8 py-4 text-sm font-semibold text-[var(--navy)] shadow-[0_12px_50px_rgba(11,29,57,0.16)] backdrop-blur-sm transition-all hover:border-[var(--gold)] hover:bg-white/90"
          >
            {content.hero.secondary}
          </a>
        </div>
      </div>
    </section>
  );
}
