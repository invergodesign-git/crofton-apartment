"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useSiteContent } from "./LanguageProvider";

gsap.registerPlugin(ScrollTrigger);

export default function Footer() {
  const content = useSiteContent();
  const footerRef = useRef<HTMLElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!footerRef.current || !contentRef.current) return;
    const ctx = gsap.context(() => {
      gsap.fromTo(contentRef.current, { y: 80, opacity: 0 }, { y: 0, opacity: 1, duration: 1, ease: "power3.out", scrollTrigger: { trigger: footerRef.current, start: "top 85%", once: true } });
    }, footerRef);
    return () => ctx.revert();
  }, []);

  const groups = Object.entries(content.footer.groups) as [string, readonly (readonly [string, string])[]][];

  return (
    <footer ref={footerRef} className="px-6 pb-16 pt-24">
      <div ref={contentRef} className="mx-auto max-w-7xl rounded-[2rem] border border-[var(--navy)]/10 bg-white/60 p-8 backdrop-blur sm:p-10">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-[1.2fr_1fr]">
          <div>
            <div className="relative mb-6 h-32 w-72 overflow-hidden rounded-3xl border border-[var(--gold)]/35 bg-white p-2 shadow-lg">
              <Image src="/crofton/logo-fixed.png" alt="Crofton Place Apartments logo" fill sizes="320px" className="object-contain" />
            </div>
            <h4 className="mb-4 font-[family-name:var(--font-display)] text-3xl font-bold text-[var(--navy)]">Crofton Place Apartments</h4>
            <p className="mb-6 max-w-lg leading-relaxed text-[var(--muted)]">{content.footer.text}</p>
            <div className="flex flex-col gap-3 sm:flex-row">
              <a href={content.contact.phoneHref} className="rounded-full bg-[var(--navy)] px-5 py-3 text-center text-sm font-bold text-white transition-colors hover:bg-[var(--gold)] hover:text-[var(--navy)]">{content.contact.phone}</a>
              <a href={content.contact.emailHref} className="rounded-full border border-[var(--navy)]/15 px-5 py-3 text-center text-sm font-bold transition-colors hover:border-[var(--gold)]">{content.footer.emailUs}</a>
            </div>
          </div>

          <div className="grid grid-cols-1 gap-6 sm:grid-cols-3">
            {groups.map(([group, links]) => (
              <div key={group}>
                <h5 className="mb-4 text-xs font-bold uppercase tracking-[0.2em] text-[var(--gold)]">{group}</h5>
                <ul className="space-y-3">
                  {links.map(([label, href]) => (
                    <li key={label}>
                      <a href={href} className="link-hover text-sm text-[var(--muted)] transition-colors hover:text-[var(--navy)]" target={href.startsWith("http") ? "_blank" : undefined} rel={href.startsWith("http") ? "noreferrer" : undefined}>
                        {label}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-10 flex flex-col items-center justify-between gap-4 border-t border-[var(--navy)]/10 pt-6 sm:flex-row">
          <div className="font-[family-name:var(--font-display)] text-xl font-bold text-[var(--navy)]">Crofton Place <span className="text-[var(--gold)]">Apartments</span></div>
          <span className="text-center text-xs text-[var(--muted)]">{content.footer.rights}</span>
          <div className="flex gap-3">
            {[{ label: "Phone", icon: "ph", href: content.contact.phoneHref }, { label: "Email", icon: "em", href: content.contact.emailHref }, { label: "Map", icon: "map", href: "#location" }].map((social) => (
              <a key={social.label} href={social.href} aria-label={social.label} className="flex h-9 w-9 items-center justify-center rounded-full border border-[var(--navy)]/10 text-[10px] font-bold text-[var(--muted)] transition-colors hover:border-[var(--gold)] hover:text-[var(--navy)]">
                {social.icon}
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
