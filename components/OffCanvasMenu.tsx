"use client";

import { useEffect, useRef, useState, useCallback } from "react";
import Image from "next/image";
import gsap from "gsap";
import { useSiteContent } from "./LanguageProvider";

interface OffCanvasMenuProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function OffCanvasMenu({ isOpen, onClose }: OffCanvasMenuProps) {
  const content = useSiteContent();
  const menuLinks = content.menu.links.map(([label, href, img]) => ({ label, href, img }));
  const socials = [
    { label: content.nav.bookTour, href: "#contact" },
    { label: "Call", href: content.contact.phoneHref },
    { label: "Email", href: content.contact.emailHref },
    { label: "Map", href: content.contact.mapHref },
  ];

  const overlayRef = useRef<HTMLDivElement>(null);
  const navListRef = useRef<HTMLDivElement>(null);
  const linksRef = useRef<(HTMLAnchorElement | null)[]>([]);
  const imageRef = useRef<HTMLDivElement>(null);
  const bottomRef = useRef<HTMLDivElement>(null);
  const tlRef = useRef<gsap.core.Timeline | null>(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const isFirstRender = useRef(true);

  // Open / close animation
  useEffect(() => {
    if (isFirstRender.current) {
      isFirstRender.current = false;
      return;
    }
    const overlay = overlayRef.current;
    if (!overlay) return;

    if (isOpen) {
      document.body.style.overflow = "hidden";
      if (tlRef.current) tlRef.current.kill();
      const tl = gsap.timeline({ defaults: { ease: "power4.out" } });
      tlRef.current = tl;
      gsap.set(overlay, { visibility: "visible" });
      tl.fromTo(
        overlay,
        { clipPath: "circle(0% at 50% 3%)" },
        { clipPath: "circle(150% at 50% 50%)", duration: 0.9, ease: "power4.inOut" }
      )
        .fromTo(
          linksRef.current.filter(Boolean),
          { y: 80, rotateX: -60, opacity: 0 },
          { y: 0, rotateX: 0, opacity: 1, duration: 0.8, stagger: 0.07 },
          "-=0.3"
        )
        .fromTo(
          imageRef.current,
          { scale: 0.82, opacity: 0, y: 40 },
          { scale: 1, opacity: 1, y: 0, duration: 0.8, ease: "power3.out" },
          "-=0.6"
        )
        .fromTo(
          bottomRef.current,
          { y: 30, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.5 },
          "-=0.4"
        );

      // Reset menu scroll + active item each time the menu opens
      requestAnimationFrame(() => {
        if (navListRef.current) navListRef.current.scrollTop = 0;
        setActiveIndex(0);
      });
    } else {
      if (tlRef.current) tlRef.current.kill();
      const tl = gsap.timeline({
        onComplete: () => {
          gsap.set(overlay, { visibility: "hidden" });
          document.body.style.overflow = "";
        },
      });
      tlRef.current = tl;
      tl.to([...linksRef.current.filter(Boolean)].reverse(), {
        y: -40,
        opacity: 0,
        duration: 0.3,
        stagger: 0.03,
        ease: "power3.in",
      })
        .to(imageRef.current, { scale: 0.9, opacity: 0, duration: 0.3 }, "-=0.2")
        .to(bottomRef.current, { opacity: 0, duration: 0.2 }, "-=0.2")
        .to(overlay, {
          clipPath: "circle(0% at 50% 3%)",
          duration: 0.6,
          ease: "power4.inOut",
        });
    }
  }, [isOpen]);

  // Scroll-based active item tracking — as the user scrolls the left list,
  // the right-side image updates to whichever link is closest to the
  // viewport-vertical center of the scroll container.
  useEffect(() => {
    if (!isOpen) return;
    const container = navListRef.current;
    if (!container) return;

    let raf = 0;
    const updateActive = () => {
      if (!container) return;
      const containerRect = container.getBoundingClientRect();
      const centerY = containerRect.top + containerRect.height / 2;
      let nearestIdx = 0;
      let nearestDist = Infinity;
      linksRef.current.forEach((link, i) => {
        if (!link) return;
        const rect = link.getBoundingClientRect();
        const linkCenter = rect.top + rect.height / 2;
        const dist = Math.abs(linkCenter - centerY);
        if (dist < nearestDist) {
          nearestDist = dist;
          nearestIdx = i;
        }
      });
      setActiveIndex(nearestIdx);
    };

    const onScroll = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(updateActive);
    };

    container.addEventListener("scroll", onScroll, { passive: true });
    // Initial check
    requestAnimationFrame(updateActive);

    return () => {
      container.removeEventListener("scroll", onScroll);
      cancelAnimationFrame(raf);
    };
  }, [isOpen, menuLinks.length]);

  // Animate right image swap on activeIndex change
  useEffect(() => {
    if (!imageRef.current || !isOpen) return;
    gsap.fromTo(
      imageRef.current,
      { scale: 0.97 },
      { scale: 1, duration: 0.5, ease: "power3.out" }
    );
  }, [activeIndex, isOpen]);

  const handleLinkHover = useCallback((index: number, el: HTMLAnchorElement) => {
    setActiveIndex(index);
    gsap.to(el, { x: 18, duration: 0.4, ease: "power3.out", overwrite: "auto" });
  }, []);

  const handleLinkLeave = useCallback((el: HTMLAnchorElement) => {
    gsap.to(el, { x: 0, duration: 0.4, ease: "power3.out", overwrite: "auto" });
  }, []);

  return (
    <div
      ref={overlayRef}
      className="fixed inset-0 z-[100] bg-[var(--navy)]"
      style={{ visibility: "hidden", clipPath: "circle(0% at 50% 3%)" }}
    >
      <div className="relative flex h-full w-full flex-col">
        <div className="shrink-0 pt-20" />

        {/* Middle area: grid keeps RIGHT image fixed; only LEFT list scrolls */}
        <div className="grid min-h-0 flex-1 grid-cols-1 gap-6 overflow-hidden px-6 sm:px-10 lg:grid-cols-[1fr_44%] lg:gap-14 lg:px-16">
          {/* LEFT: scrollable menu list */}
          <div
            ref={navListRef}
            className="scrollbar-hide min-h-0 overflow-y-auto [perspective:600px]"
            style={{ overscrollBehavior: "contain" }}
          >
            <nav className="flex flex-col py-6 lg:py-12">
              {menuLinks.map((link, i) => (
                <a
                  key={link.label}
                  ref={(el) => {
                    linksRef.current[i] = el;
                  }}
                  href={link.href}
                  onClick={onClose}
                  onMouseEnter={(e) => handleLinkHover(i, e.currentTarget)}
                  onMouseLeave={(e) => handleLinkLeave(e.currentTarget)}
                  className="group flex items-baseline gap-4 py-2 sm:gap-6 sm:py-3 [transform-style:preserve-3d] origin-left"
                  style={{ opacity: 0 }}
                >
                  <span
                    className={`font-[family-name:var(--font-display)] text-sm font-medium tracking-wider transition-opacity sm:text-base ${
                      activeIndex === i ? "text-[var(--gold)] opacity-100" : "text-[var(--gold)] opacity-50"
                    }`}
                  >
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <span
                    className={`font-[family-name:var(--font-display)] text-4xl font-bold tracking-tight transition-colors duration-300 sm:text-5xl lg:text-7xl ${
                      activeIndex === i ? "text-[var(--gold)]" : "text-white"
                    }`}
                  >
                    {link.label}
                  </span>
                  <span
                    className={`hidden h-[2px] flex-1 transition-all duration-500 sm:block ${
                      activeIndex === i ? "max-w-[120px] bg-[var(--gold)]" : "max-w-[80px] bg-white/0"
                    }`}
                  />
                </a>
              ))}
            </nav>
          </div>

          {/* RIGHT: fixed image that updates with active item */}
          <div className="hidden flex-col items-start justify-center gap-7 self-center lg:flex">
            <div
              ref={imageRef}
              className="relative aspect-[16/11] w-full overflow-hidden rounded-2xl border border-[var(--gold)]/30 bg-white/5 shadow-2xl"
              style={{ opacity: 0 }}
            >
              {menuLinks.map((link, i) => (
                <Image
                  key={link.label}
                  src={link.img}
                  alt={link.label}
                  fill
                  sizes="45vw"
                  className="object-cover object-center transition-opacity duration-500"
                  style={{ opacity: activeIndex === i ? 1 : 0 }}
                  priority={i === 0}
                />
              ))}
              <div className="absolute inset-0 bg-gradient-to-t from-[var(--navy)]/75 via-transparent to-transparent" />
              <div className="absolute bottom-5 left-5 right-5">
                <p className="mb-1 text-xs uppercase tracking-[0.2em] text-[var(--gold)]">
                  Crofton Place
                </p>
                <p className="font-[family-name:var(--font-display)] text-lg font-bold text-white">
                  {menuLinks[activeIndex]?.label}
                </p>
              </div>
            </div>
            <div className="space-y-3">
              <p className="max-w-sm text-sm leading-relaxed text-white/55">
                {content.menu.note}
              </p>
              <a
                href={content.contact.emailHref}
                className="text-sm font-medium text-[var(--gold)] hover:underline"
              >
                {content.contact.email}
              </a>
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div
          ref={bottomRef}
          className="flex shrink-0 flex-col items-start justify-between gap-4 px-6 pb-8 sm:flex-row sm:items-center sm:px-10 lg:px-16"
          style={{ opacity: 0 }}
        >
          <p className="text-xs text-white/30">
            &copy; 2026 Crofton Place Apartments. All rights reserved.
          </p>
          <div className="flex items-center gap-6">
            {socials.map((s) => (
              <a
                key={s.label}
                href={s.href}
                className="group relative text-xs text-white/45 transition-colors hover:text-[var(--gold)]"
              >
                <span className="absolute -left-3 top-1/2 inline-block h-1.5 w-1.5 -translate-y-1/2 rounded-full bg-[var(--gold)] opacity-0 transition-opacity group-hover:opacity-100" />
                {s.label}
              </a>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
