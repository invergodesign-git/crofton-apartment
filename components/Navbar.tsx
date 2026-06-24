"use client";

import { useEffect, useRef, useState, useCallback } from "react";
import type { MouseEvent } from "react";
import Image from "next/image";
import gsap from "gsap";
import OffCanvasMenu from "./OffCanvasMenu";
import { useLanguage } from "./LanguageProvider";
import type { Language } from "@/lib/siteContent";

export default function Navbar() {
  const navRef = useRef<HTMLElement>(null);
  const line1Ref = useRef<HTMLSpanElement>(null);
  const line2Ref = useRef<HTMLSpanElement>(null);
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const { language, requestLanguage, chooseLanguage, hasChosenLanguage, content } = useLanguage();

  const quickLinks = content.menu.links.filter(([, href]) =>
    ["#floor-plans", "#amenities", "#gallery", "#contact"].includes(href)
  );

  const scrollToAnchor = useCallback((href: string) => {
    if (!href.startsWith("#")) return;
    const target = document.querySelector<HTMLElement>(href);
    if (!target) return;

    const navHeight = navRef.current?.offsetHeight ?? 74;
    const y = target.getBoundingClientRect().top + window.scrollY - navHeight - 18;
    window.scrollTo({ top: Math.max(0, y), behavior: "smooth" });

    window.history.replaceState(null, "", href);
    setMenuOpen(false);
  }, []);

  const handleAnchorClick = useCallback(
    (event: MouseEvent<HTMLAnchorElement>, href: string) => {
      if (!href.startsWith("#")) return;
      event.preventDefault();
      scrollToAnchor(href);
    },
    [scrollToAnchor]
  );

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 40);
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    if (!navRef.current) return;
    gsap.fromTo(
      navRef.current,
      { y: -90, opacity: 0 },
      { y: 0, opacity: 1, duration: 1, ease: "power3.out", delay: 0.25 }
    );
  }, []);

  useEffect(() => {
    if (!line1Ref.current || !line2Ref.current) return;
    if (menuOpen) {
      gsap.to(line1Ref.current, { rotation: 45, y: 2.25, duration: 0.3, ease: "back.out(1.7)" });
      gsap.to(line2Ref.current, { rotation: -45, y: -2.25, duration: 0.3, ease: "back.out(1.7)" });
    } else {
      gsap.to(line1Ref.current, { rotation: 0, y: 0, duration: 0.3, ease: "power3.out" });
      gsap.to(line2Ref.current, { rotation: 0, y: 0, duration: 0.3, ease: "power3.out" });
    }
  }, [menuOpen]);

  const toggleMenu = useCallback(() => setMenuOpen((prev) => !prev), []);
  const closeMenu = useCallback(() => setMenuOpen(false), []);
  const handleLangSwitch = useCallback(
    (lang: Language) => {
      if (lang === language && hasChosenLanguage) return;
      if (!hasChosenLanguage) {
        chooseLanguage(lang);
      } else {
        requestLanguage(lang);
      }
    },
    [language, hasChosenLanguage, chooseLanguage, requestLanguage]
  );

  return (
    <>
      <nav
        ref={navRef}
        className={`fixed inset-x-0 top-3 z-[150] mx-auto flex w-[min(96vw,1120px)] items-center justify-between gap-3 rounded-full px-2 py-1.5 transition-all duration-500 sm:top-4 sm:px-3 sm:py-2 ${
          scrolled ? "navbar-glass navbar-glass--scrolled" : "navbar-glass"
        }`}
      >
        <div className="flex flex-1 items-center justify-start gap-3 min-w-0">
          <button
            onClick={toggleMenu}
            aria-expanded={menuOpen}
            aria-label={menuOpen ? content.nav.close : content.nav.menu}
            className="group flex shrink-0 items-center gap-2 rounded-full px-2 py-2 text-sm text-white/85 transition-colors hover:text-white sm:px-3"
          >
            <span className="flex h-4 w-4 flex-col items-center justify-center gap-[3px]">
              <span ref={line1Ref} className="block h-[1.5px] w-4 origin-center bg-current" />
              <span ref={line2Ref} className="block h-[1.5px] w-4 origin-center bg-current" />
            </span>
            <span className="hidden sm:inline text-xs font-semibold uppercase tracking-[0.18em]">
              {menuOpen ? content.nav.close : content.nav.menu}
            </span>
          </button>

          <a
            href="#home"
            onClick={(e) => handleAnchorClick(e, "#home")}
            aria-label={content.nav.brand}
            className="absolute left-1/2 flex -translate-x-1/2 items-center justify-center text-white transition-opacity hover:opacity-95 lg:static lg:translate-x-0"
          >
            <span className="logo-pill relative flex h-12 w-32 items-center justify-center overflow-hidden rounded-2xl bg-white sm:h-14 sm:w-40">
              <Image
                src="/crofton/logo-nav-pill.png"
                alt="Crofton Place Apartments"
                fill
                sizes="180px"
                className="object-cover object-center"
                priority
              />
            </span>
            <span className="ml-2 hidden font-[family-name:var(--font-display)] text-[13px] font-semibold uppercase tracking-[0.18em] text-white drop-shadow-[0_1px_8px_rgba(0,0,0,0.45)] md:inline-block">
              {content.nav.brand}
            </span>
          </a>

          <div className="hidden items-center gap-1 rounded-full border border-white/10 bg-white/5 px-1.5 py-1 backdrop-blur-md lg:flex">
            {quickLinks.map(([label, href]) => (
              <a
                key={href}
                href={href}
                onClick={(e) => handleAnchorClick(e, href)}
                className="rounded-full px-3 py-2 text-[11px] font-bold uppercase tracking-[0.13em] text-white/76 transition-all hover:bg-white/12 hover:text-white xl:px-4"
              >
                {label}
              </a>
            ))}
          </div>
        </div>

        <div className="flex shrink-0 items-center justify-end gap-1.5 sm:gap-2">
          <div
            className="flex items-center rounded-full border border-white/20 bg-white/10 p-[2px] backdrop-blur-md"
            aria-label={content.nav.language}
          >
            {(["en", "es"] as const).map((lang) => (
              <button
                key={lang}
                onClick={() => handleLangSwitch(lang)}
                aria-pressed={language === lang}
                className={`rounded-full px-2 py-1 text-[10px] font-black tracking-[0.14em] transition-all duration-300 sm:px-2.5 sm:py-1.5 sm:text-[11px] ${
                  language === lang
                    ? "bg-[var(--gold)] text-[var(--navy)] shadow-[0_4px_18px_rgba(200,164,93,0.45)]"
                    : "text-white/70 hover:text-white"
                }`}
              >
                {lang.toUpperCase()}
              </button>
            ))}
          </div>
          <a
            href="#contact"
            onClick={(e) => handleAnchorClick(e, "#contact")}
            className="rounded-full bg-[var(--gold)] px-3 py-1.5 text-[11px] font-bold text-[var(--navy)] shadow-[0_6px_24px_rgba(200,164,93,0.35)] transition-all hover:bg-[#ddbf7a] hover:shadow-[0_8px_28px_rgba(200,164,93,0.5)] sm:px-4 sm:py-2 sm:text-xs"
          >
            {content.nav.bookTour}
          </a>
        </div>
      </nav>
      <OffCanvasMenu isOpen={menuOpen} onClose={closeMenu} />
    </>
  );
}
