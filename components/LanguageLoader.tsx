"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import gsap from "gsap";
import { useLanguage } from "./LanguageProvider";
import type { Language } from "@/lib/siteContent";

const SWITCH_MESSAGES: Record<Language, string> = {
  en: "Preparing your English experience",
  es: "Preparando tu experiencia en español",
};

const FIRST_VISIT_PREPARE_DURATION = 2800; // keeps the popup visible a little longer after selection

// 4 hero images that loop continuously behind the language popup
const LOADER_SLIDES = [
  "/crofton/slideshow-8k/crofton-slideshow-8k-1.jpg",
  "/crofton/slideshow-8k/crofton-slideshow-8k-2.jpg",
  "/crofton/slideshow-8k/crofton-slideshow-8k-4.jpg",
  "/crofton/slideshow-8k/crofton-slideshow-8k-6.jpg",
];

export default function LanguageLoader() {
  const { content, chooseLanguage, switching, language } = useLanguage();

  const overlayRef = useRef<HTMLDivElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);
  const progressRef = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(true);
  const [preparing, setPreparing] = useState<Language | null>(null);

  // Entrance animation for the popup card
  useEffect(() => {
    if (!overlayRef.current || !panelRef.current) return;
    gsap.fromTo(
      panelRef.current,
      { y: 40, opacity: 0, scale: 0.94 },
      { y: 0, opacity: 1, scale: 1, duration: 0.9, ease: "power4.out", delay: 0.15 }
    );
  }, []);

  // The popup intentionally stays open until the visitor manually selects a language.
  // This also applies to returning visitors with a saved language preference.

  // Lock page scroll while popup is up
  useEffect(() => {
    if (!visible) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = prev;
    };
  }, [visible]);

  const handleSelect = (lang: Language) => {
    if (preparing) return;
    setPreparing(lang);
    if (progressRef.current) {
      gsap.fromTo(
        progressRef.current,
        { width: "0%" },
        { width: "100%", duration: FIRST_VISIT_PREPARE_DURATION / 1000 - 0.45, ease: "power2.inOut" }
      );
    }
    window.setTimeout(() => chooseLanguage(lang), 1050);
    window.setTimeout(() => {
      if (!overlayRef.current) return;
      gsap.to(overlayRef.current, {
        autoAlpha: 0,
        duration: 0.6,
        ease: "power3.inOut",
        onComplete: () => setVisible(false),
      });
    }, FIRST_VISIT_PREPARE_DURATION);
  };

  return (
    <>
      {/* First-visit blocking popup with looping slideshow background */}
      {visible && (
        <div
          ref={overlayRef}
          className="fixed inset-0 z-[9500] flex items-center justify-center px-4 text-white sm:px-5"
          aria-modal="true"
          role="dialog"
        >
          {/* Full-height 4-image looping slideshow */}
          <div className="absolute inset-0 overflow-hidden bg-[var(--navy)]">
            {LOADER_SLIDES.map((src, i) => (
              <Image
                key={src}
                src={src}
                alt=""
                aria-hidden="true"
                fill
                priority={i === 0}
                sizes="100vw"
                className="loader-bg-slide object-cover object-center"
                style={{ animationDelay: `${i * 6}s` }}
              />
            ))}
            {/* Tint + vignette so the popup stays readable */}
            <div className="absolute inset-0 bg-[linear-gradient(135deg,rgba(11,29,57,0.78)_0%,rgba(11,29,57,0.62)_50%,rgba(11,29,57,0.82)_100%)]" />
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_18%,rgba(200,164,93,0.20),transparent_34%),radial-gradient(circle_at_80%_82%,rgba(143,160,128,0.18),transparent_30%)]" />
            <div className="absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-black/40 to-transparent" />
          </div>

          {/* Popup card */}
          <div
            ref={panelRef}
            className="relative w-full max-w-xl rounded-[2rem] border border-[var(--gold)]/40 bg-white/10 p-5 text-center shadow-[0_40px_140px_rgba(0,0,0,0.55)] backdrop-blur-2xl sm:rounded-[2.2rem] sm:p-9"
          >
            {/* Logo fitted full-width inside the loader card */}
            <div className="mx-auto mb-5 flex h-32 w-64 items-center justify-center sm:mb-6 sm:h-40 sm:w-80">
              <div className="relative h-full w-full overflow-hidden rounded-[2rem] border-[3px] border-[var(--gold)]/60 bg-white shadow-[0_18px_60px_rgba(0,0,0,0.45)]">
                <Image
                  src="/crofton/logo-nav-pill.png"
                  alt="Crofton Place Apartments"
                  fill
                  sizes="360px"
                  className="object-cover object-center"
                  priority
                />
              </div>
            </div>

            <p className="mb-2 text-[10px] font-bold uppercase tracking-[0.28em] text-[var(--gold)] sm:mb-3 sm:text-xs">
              {content.loader.eyebrow}
            </p>
            <h1 className="font-[family-name:var(--font-display)] text-3xl font-bold leading-tight sm:text-5xl">
              {preparing ? SWITCH_MESSAGES[preparing] : content.loader.title}
            </h1>
            <p className="mx-auto mt-3 max-w-md text-xs leading-relaxed text-white/80 sm:mt-4 sm:text-sm">
              {preparing
                ? preparing === "es"
                  ? "Un momento mientras cargamos el sitio…"
                  : "One moment while we load the site…"
                : content.loader.subtitle}
            </p>

            {preparing ? (
              <div className="mx-auto mt-7 w-full max-w-xs">
                <div className="relative h-1.5 w-full overflow-hidden rounded-full bg-white/15">
                  <div
                    ref={progressRef}
                    className="absolute inset-y-0 left-0 rounded-full bg-gradient-to-r from-[var(--gold)] via-[#e0c47e] to-[var(--gold)] shadow-[0_0_18px_rgba(200,164,93,0.55)]"
                    style={{ width: "0%" }}
                  />
                </div>
                <div className="mt-3 flex items-center justify-center gap-1.5">
                  <span className="loader-dot block h-1.5 w-1.5 rounded-full bg-[var(--gold)]" />
                  <span
                    className="loader-dot block h-1.5 w-1.5 rounded-full bg-[var(--gold)]"
                    style={{ animationDelay: "0.18s" }}
                  />
                  <span
                    className="loader-dot block h-1.5 w-1.5 rounded-full bg-[var(--gold)]"
                    style={{ animationDelay: "0.36s" }}
                  />
                </div>
              </div>
            ) : (
              <div className="mt-6 grid grid-cols-1 gap-3 sm:mt-8 sm:grid-cols-2">
                <button
                  onClick={() => handleSelect("en")}
                  className="rounded-full bg-[var(--gold)] px-5 py-3.5 text-xs font-black uppercase tracking-[0.14em] text-[var(--navy)] shadow-[0_10px_30px_rgba(200,164,93,0.45)] transition-all hover:-translate-y-1 hover:bg-[#ddbf7a] sm:px-6 sm:py-4 sm:text-sm"
                >
                  {content.loader.english}
                </button>
                <button
                  onClick={() => handleSelect("es")}
                  className="rounded-full border border-white/30 bg-white/10 px-5 py-3.5 text-xs font-black uppercase tracking-[0.14em] text-white transition-all hover:-translate-y-1 hover:border-[var(--gold)] hover:bg-white/15 sm:px-6 sm:py-4 sm:text-sm"
                >
                  {content.loader.spanish}
                </button>
              </div>
            )}
          </div>
        </div>
      )}

      {/* Mid-session navbar EN/ES switch loader */}
      {switching && (
        <div className="lang-switch-overlay fixed inset-0 z-[9000] flex items-center justify-center bg-[var(--navy)]/80 px-5 text-white backdrop-blur-xl">
          <div className="flex flex-col items-center gap-5 rounded-3xl border border-[var(--gold)]/35 bg-white/10 px-8 py-7 shadow-[0_35px_100px_rgba(0,0,0,0.45)] backdrop-blur-2xl sm:px-10 sm:py-8">
            <div className="relative h-16 w-16 sm:h-20 sm:w-20">
              <div className="absolute inset-0 rounded-full border-[3px] border-white/15" />
              <div className="loader-spinner absolute inset-0 rounded-full border-[3px] border-transparent border-t-[var(--gold)] border-r-[var(--gold)]" />
              <div className="absolute inset-2 overflow-hidden rounded-full bg-white">
                <Image
                  src="/crofton/logo-nav-pill.png"
                  alt="Crofton Place"
                  fill
                  sizes="80px"
                  className="object-cover object-center"
                />
              </div>
            </div>
            <div className="text-center">
              <p className="text-[10px] font-bold uppercase tracking-[0.28em] text-[var(--gold)]">
                Crofton Place
              </p>
              <p className="mt-1.5 font-[family-name:var(--font-display)] text-lg font-bold sm:text-xl">
                {SWITCH_MESSAGES[language === "en" ? "es" : "en"]}
              </p>
              <div className="mt-3 flex items-center justify-center gap-1.5">
                <span className="loader-dot block h-1.5 w-1.5 rounded-full bg-[var(--gold)]" />
                <span
                  className="loader-dot block h-1.5 w-1.5 rounded-full bg-[var(--gold)]"
                  style={{ animationDelay: "0.18s" }}
                />
                <span
                  className="loader-dot block h-1.5 w-1.5 rounded-full bg-[var(--gold)]"
                  style={{ animationDelay: "0.36s" }}
                />
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
