"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useSiteContent } from "./LanguageProvider";

gsap.registerPlugin(ScrollTrigger);

const framesImages = [
  "/crofton/cover/pool-luxury.jpg",
  "/crofton/cover/ground-plus-one.jpg",
  "/crofton/cover/clean-interior.jpg",
  "/crofton/cover/floor-experience.jpg",
];

const stripImages = [
  [
    "/crofton/cover/modern-pool.jpg",
    "/crofton/cover/glass-community.jpg",
    "/crofton/gallery/gallery-2.jpeg",
    "/crofton/models/model-3-3d.jpeg",
  ],
  [
    "/crofton/cover/community-sunset.jpg",
    "/crofton/cover/kitchen-3d.jpg",
    "/crofton/gallery/gallery-5.jpeg",
    "/crofton/models/model-1-3d.jpeg",
  ],
];

export default function CinematicScrollExperience() {
  const content = useSiteContent();
  const frames = content.cinematic.frames.map((frame, index) => ({ ...frame, image: framesImages[index] }));
  const strips = content.cinematic.stripRows.map((row, rowIndex) =>
    row.map((label, index) => ({ label, src: stripImages[rowIndex][index] }))
  );
  const pinRef = useRef<HTMLElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const parallaxRef = useRef<HTMLElement>(null);

  useEffect(() => {
    if (!pinRef.current || !stageRef.current) return;

    const ctx = gsap.context(() => {
      const slides = gsap.utils.toArray<HTMLElement>(".cinematic-slide");
      const imageLayers = gsap.utils.toArray<HTMLElement>(".cinematic-image-layer");
      const words = gsap.utils.toArray<HTMLElement>(".cinematic-word");

      gsap.set(slides, { autoAlpha: 0, y: 44, filter: "blur(10px)", pointerEvents: "none", zIndex: 0 });
      gsap.set(imageLayers, { autoAlpha: 0, scale: 1.08, clipPath: "inset(10% 10% 10% 10% round 38px)", zIndex: 0 });
      gsap.set(slides[0], { autoAlpha: 1, y: 0, filter: "blur(0px)", pointerEvents: "auto", zIndex: 2 });
      gsap.set(imageLayers[0], { autoAlpha: 1, scale: 1, clipPath: "inset(0% 0% 0% 0% round 38px)", zIndex: 2 });

      const timeline = gsap.timeline({
        scrollTrigger: {
          trigger: pinRef.current,
          start: "top top",
          end: `+=${frames.length * 950}`,
          scrub: 1.2,
          pin: true,
          anticipatePin: 1,
          invalidateOnRefresh: true,
        },
      });

      frames.forEach((_, index) => {
        if (index === 0) return;
        timeline
          .to(imageLayers[index - 1], { autoAlpha: 0, scale: 0.96, clipPath: "inset(8% 8% 8% 8% round 42px)", zIndex: 0, duration: 0.55, ease: "power2.inOut" }, index)
          .fromTo(imageLayers[index], { autoAlpha: 0, scale: 1.08, clipPath: "inset(14% 14% 14% 14% round 48px)", zIndex: 1 }, { autoAlpha: 1, scale: 1, clipPath: "inset(0% 0% 0% 0% round 38px)", zIndex: 2, duration: 0.85, ease: "power3.out" }, index + 0.05)
          .to(slides[index - 1], { autoAlpha: 0, y: -42, filter: "blur(10px)", pointerEvents: "none", zIndex: 0, duration: 0.42, ease: "power2.inOut" }, index)
          .fromTo(slides[index], { autoAlpha: 0, y: 48, filter: "blur(12px)", pointerEvents: "none", zIndex: 1 }, { autoAlpha: 1, y: 0, filter: "blur(0px)", pointerEvents: "auto", zIndex: 2, duration: 0.75, ease: "power3.out" }, index + 0.08);
      });

      gsap.to(".cinematic-progress", {
        scaleX: 1,
        ease: "none",
        scrollTrigger: {
          trigger: pinRef.current,
          start: "top top",
          end: `+=${frames.length * 950}`,
          scrub: 1.2,
          invalidateOnRefresh: true,
        },
      });

      gsap.to(".cinematic-orbit", {
        rotate: 360,
        duration: 24,
        ease: "none",
        repeat: -1,
      });

      words.forEach((word, i) => {
        gsap.fromTo(word, { yPercent: 110, rotateX: -70, opacity: 0 }, { yPercent: 0, rotateX: 0, opacity: 1, duration: 0.9, delay: i * 0.05, ease: "power4.out", scrollTrigger: { trigger: pinRef.current, start: "top 55%", once: true } });
      });
    }, pinRef);

    return () => ctx.revert();
  }, []);

  useEffect(() => {
    if (!parallaxRef.current) return;
    const ctx = gsap.context(() => {
      gsap.utils.toArray<HTMLElement>(".parallax-strip-row").forEach((row, index) => {
        const direction = index % 2 === 0 ? -1 : 1;
        gsap.to(row, {
          xPercent: direction * 18,
          ease: "none",
          scrollTrigger: {
            trigger: parallaxRef.current,
            start: "top bottom",
            end: "bottom top",
            scrub: 1.1,
          },
        });
      });

      gsap.fromTo(".parallax-title-reveal", { y: 90, opacity: 0 }, { y: 0, opacity: 1, duration: 1.1, ease: "power3.out", scrollTrigger: { trigger: parallaxRef.current, start: "top 78%", once: true } });
    }, parallaxRef);
    return () => ctx.revert();
  }, []);

  const titleWords = content.cinematic.titleWords;

  return (
    <>
      <section ref={pinRef} id="cinematic-tour" className="relative min-h-screen overflow-hidden bg-[var(--navy)] text-white">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_15%_15%,rgba(200,164,93,0.26),transparent_32%),radial-gradient(circle_at_85%_15%,rgba(255,255,255,0.13),transparent_28%)]" />
        <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[var(--gold)]/80 to-transparent" />
        <div className="absolute left-0 top-0 h-1 w-full origin-left scale-x-0 bg-gradient-to-r from-[var(--gold)] via-white to-[var(--gold)] cinematic-progress" />
        <div className="cinematic-orbit absolute -right-28 top-16 h-72 w-72 rounded-full border border-[var(--gold)]/20">
          <span className="absolute left-1/2 top-0 h-4 w-4 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[var(--gold)] shadow-[0_0_30px_rgba(200,164,93,0.8)]" />
        </div>

        <div ref={stageRef} className="relative z-10 mx-auto grid min-h-screen max-w-7xl grid-cols-1 items-center gap-10 px-6 py-20 sm:py-24 lg:grid-cols-[0.9fr_1.1fr]">
          <div className="relative order-2 lg:order-1">
            <p className="mb-5 text-xs font-bold uppercase tracking-[0.28em] text-[var(--gold)]">{content.cinematic.label}</p>
            <h2 className="mb-8 overflow-hidden font-[family-name:var(--font-display)] text-4xl font-bold leading-[0.95] tracking-tight sm:text-6xl lg:text-7xl xl:text-8xl">
              {titleWords.map((word) => (
                <span key={word} className="cinematic-word mr-3 inline-block sm:mr-4">{word}</span>
              ))}
            </h2>

            <div className="relative min-h-[390px] sm:min-h-[330px] lg:min-h-[300px]">
              {frames.map((frame, index) => (
                <article
                  key={frame.title}
                  className="cinematic-slide absolute inset-0 flex flex-col justify-center"
                  style={{ opacity: index === 0 ? 1 : 0, visibility: index === 0 ? "visible" : "hidden" }}
                >
                  <div className="mb-5 flex items-center gap-4">
                    <span className="rounded-full border border-[var(--gold)]/40 px-4 py-2 text-[10px] font-bold uppercase tracking-[0.22em] text-[var(--gold)]">0{index + 1}</span>
                    <span className="h-px w-16 bg-[var(--gold)]/50" />
                    <span className="text-xs uppercase tracking-[0.22em] text-white/55">{frame.eyebrow}</span>
                  </div>
                  <h3 className="max-w-xl font-[family-name:var(--font-display)] text-3xl font-bold leading-tight sm:text-5xl">{frame.title}</h3>
                  <p className="mt-5 max-w-xl text-base leading-relaxed text-white/68 sm:text-lg">{frame.text}</p>
                  <div className="mt-8 flex flex-wrap gap-3">
                    <a href="#floor-plans" className="rounded-full bg-[var(--gold)] px-6 py-3 text-sm font-bold text-[var(--navy)] transition-transform hover:-translate-y-1">{content.cinematic.cta1}</a>
                    <a href="#contact" className="rounded-full border border-white/20 px-6 py-3 text-sm font-bold text-white/80 transition-all hover:border-[var(--gold)] hover:text-white">{content.cinematic.cta2}</a>
                  </div>
                </article>
              ))}
            </div>
          </div>

          <div className="relative order-1 h-[58vh] min-h-[420px] overflow-hidden rounded-[38px] border border-[var(--gold)]/25 bg-white/10 shadow-[0_35px_140px_rgba(0,0,0,0.38)] lg:order-2 lg:h-[72vh]">
            {frames.map((frame, index) => (
              <div
                key={frame.title}
                className="cinematic-image-layer absolute inset-0 overflow-hidden"
                style={{ opacity: index === 0 ? 1 : 0, visibility: index === 0 ? "visible" : "hidden" }}
              >
                <Image src={frame.image} alt={frame.title} fill sizes="(max-width: 1024px) 100vw, 55vw" className="object-cover" />
                <div className="absolute inset-0 bg-gradient-to-t from-[var(--navy)]/80 via-transparent to-black/15" />
                <div className="absolute bottom-6 left-6 right-6 flex items-end justify-between gap-4">
                  <div>
                    <p className="text-xs uppercase tracking-[0.22em] text-[var(--gold)]">{frame.tag}</p>
                    <p className="mt-2 font-[family-name:var(--font-display)] text-2xl font-bold">{content.cinematic.sideTitle}</p>
                  </div>
                  <span className="rounded-full bg-white/15 px-4 py-2 text-[10px] font-bold uppercase tracking-[0.18em] backdrop-blur">{content.cinematic.preview}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section ref={parallaxRef} className="relative overflow-hidden py-28 sm:py-36">
        <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(180deg,rgba(11,29,57,0.04),transparent_45%,rgba(200,164,93,0.08))]" />
        <div className="relative mx-auto mb-16 max-w-7xl px-6">
          <p className="text-xs font-bold uppercase tracking-[0.26em] text-[var(--gold)]">{content.imageStudio.eyebrow}</p>
          <h2 className="parallax-title-reveal mt-5 max-w-5xl font-[family-name:var(--font-display)] text-5xl font-bold leading-tight tracking-tight text-[var(--navy)] sm:text-7xl">
            {content.cinematic.sideText}
          </h2>
        </div>

        <div className="space-y-6">
          {strips.map((row, rowIndex) => (
            <div key={rowIndex} className="parallax-strip-row flex w-[145vw] gap-6 px-6" style={{ marginLeft: rowIndex % 2 ? "-28vw" : "-6vw" }}>
              {[...row, ...row].map((item, i) => (
                <div key={`${item.label}-${i}`} className="group relative h-[320px] w-[410px] shrink-0 overflow-hidden rounded-[32px] border border-[var(--gold)]/20 bg-[var(--navy)] shadow-[0_24px_80px_rgba(11,29,57,0.13)] sm:h-[410px] sm:w-[560px]">
                  <Image src={item.src} alt={item.label} fill sizes="560px" className="object-cover transition-transform duration-700 group-hover:scale-110" />
                  <div className="absolute inset-0 bg-gradient-to-t from-[var(--navy)]/82 via-transparent to-transparent" />
                  <div className="absolute bottom-6 left-6 right-6 flex items-center justify-between gap-4">
                    <h3 className="font-[family-name:var(--font-display)] text-2xl font-bold text-white sm:text-3xl">{item.label}</h3>
                    <span className="rounded-full bg-[var(--gold)] px-3 py-2 text-[10px] font-black uppercase tracking-[0.16em] text-[var(--navy)]">{content.imageStudio.scroll}</span>
                  </div>
                </div>
              ))}
            </div>
          ))}
        </div>
      </section>
    </>
  );
}
