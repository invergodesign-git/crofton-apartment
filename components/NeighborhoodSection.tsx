"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useSiteContent } from "./LanguageProvider";

gsap.registerPlugin(ScrollTrigger);

const tabIcons: Record<string, string> = {
  dining: "M7 2v20M4 7h6M17 2v20M14 14c0-3.3 3-12 3-12v12h-3z",
  shopping: "M6 2L3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4zM3 6h18M16 10a4 4 0 0 1-8 0",
  schools: "M22 10v6M2 10l10-5 10 5-10 5z M6 12v5c3 3 9 3 12 0v-5",
  health: "M19 14a7 7 0 1 0-14 0c0 4 7 8 7 8s7-4 7-8zM12 7v6M9 10h6",
  parks: "M12 22V12M5 12c0-3 2-7 7-7s7 4 7 7c0 2-1 4-3 5-1 .5-1 1-1 2v3H9v-3c0-1 0-1.5-1-2-2-1-3-3-3-5z",
  employers: "M3 21V8l9-5 9 5v13M3 21h18M9 21V12h6v9M11 7h2",
  transit: "M5 17V7a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2v10M5 17a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2M5 17h14M8 9h8M8 12h8M7 19l-2 3M17 19l2 3 M8 17v.01M16 17v.01",
};

export default function NeighborhoodSection() {
  const content = useSiteContent();
  const sectionRef = useRef<HTMLElement>(null);
  const listRef = useRef<HTMLDivElement>(null);
  const tabs = content.neighborhood.tabs;
  const [activeTabId, setActiveTabId] = useState<string>(tabs[0].id);

  useEffect(() => {
    if (!sectionRef.current) return;
    const ctx = gsap.context(() => {
      gsap.fromTo(".neighborhood-animate", { y: 75, opacity: 0 }, { y: 0, opacity: 1, duration: 0.9, stagger: 0.12, ease: "power3.out", scrollTrigger: { trigger: sectionRef.current, start: "top 78%", once: true } });
    }, sectionRef);
    return () => ctx.revert();
  }, []);

  useEffect(() => {
    if (!listRef.current) return;
    gsap.fromTo(
      listRef.current.querySelectorAll(".n-item"),
      { y: 18, opacity: 0 },
      { y: 0, opacity: 1, duration: 0.45, stagger: 0.04, ease: "power3.out", overwrite: "auto" }
    );
  }, [activeTabId]);

  const activeTab = tabs.find((t) => t.id === activeTabId) ?? tabs[0];

  return (
    <section id="neighborhood" ref={sectionRef} className="bg-[var(--cream)] px-6 py-28 sm:py-32">
      <div className="mx-auto max-w-7xl">
        <div className="neighborhood-animate mb-12 text-center">
          <p className="mb-5 text-xs font-bold uppercase tracking-[0.24em] text-[var(--gold)]">{content.neighborhood.eyebrow}</p>
          <h2 className="font-[family-name:var(--font-display)] text-4xl font-bold leading-tight tracking-tight sm:text-7xl">{content.neighborhood.title}</h2>
          <p className="mx-auto mt-5 max-w-3xl text-lg leading-relaxed text-[var(--muted)]">{content.neighborhood.intro}</p>
        </div>

        {/* Tabs */}
        <div className="neighborhood-animate flex justify-center mb-10 overflow-x-auto scrollbar-hide">
          <div className="inline-flex rounded-full bg-white/70 border border-[var(--navy)]/10 p-1.5 shadow-sm gap-1">
            {tabs.map((tab) => {
              const active = tab.id === activeTabId;
              return (
                <button
                  key={tab.id}
                  onClick={() => setActiveTabId(tab.id)}
                  className={`flex items-center gap-2 px-4 sm:px-5 py-2.5 rounded-full text-[11px] sm:text-xs font-bold uppercase tracking-[0.12em] transition-all whitespace-nowrap ${
                    active ? "bg-[var(--navy)] text-white shadow-lg" : "text-[var(--navy)]/65 hover:text-[var(--navy)]"
                  }`}
                >
                  <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
                    <path d={tabIcons[tab.id] ?? tabIcons.dining} />
                  </svg>
                  {tab.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Content panel */}
        <div ref={listRef} className="neighborhood-animate rounded-[2rem] bg-white/75 backdrop-blur border border-[var(--gold)]/25 shadow-xl shadow-[var(--navy)]/5 p-8 sm:p-10 relative overflow-hidden">
          <div className="absolute -right-20 -top-20 h-72 w-72 rounded-full bg-[var(--gold)]/10 blur-3xl" />

          <div className="relative">
            <p className="text-[var(--muted)] text-base sm:text-lg leading-relaxed mb-8 max-w-3xl">{activeTab.summary}</p>

            <ul className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {activeTab.items.map((item) => (
                <li key={item.name} className="n-item flex items-start gap-4 p-4 rounded-2xl bg-[var(--cream)] border border-[var(--navy)]/8 hover:border-[var(--gold)]/40 transition-colors">
                  <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[var(--gold)]/15 text-[var(--gold)]">
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
                      <path d={tabIcons[activeTab.id] ?? tabIcons.dining} />
                    </svg>
                  </span>
                  <div className="flex-1 min-w-0">
                    <p className="font-[family-name:var(--font-display)] text-lg font-bold text-[var(--navy)] leading-tight">{item.name}</p>
                    <p className="text-sm text-[var(--muted)] mt-0.5">{item.note}</p>
                    <p className="text-xs text-[var(--gold)] font-bold uppercase tracking-[0.14em] mt-1.5">{item.distance}</p>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
