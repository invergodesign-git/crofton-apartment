"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useSiteContent } from "./LanguageProvider";

gsap.registerPlugin(ScrollTrigger);

type Plan = (typeof import("@/lib/siteContent").siteContent.en.floorPlans.plans)[number];

export default function PricingSection() {
  const content = useSiteContent();
  const sectionRef = useRef<HTMLElement>(null);
  const cardWrapRef = useRef<HTMLDivElement>(null);
  const modalRef = useRef<HTMLDivElement>(null);
  const [activePlan, setActivePlan] = useState<Plan | null>(null);
  const [modalImage, setModalImage] = useState<"detail" | "blueprint">("detail");

  useEffect(() => {
    if (!sectionRef.current) return;
    const ctx = gsap.context(() => {
      gsap.fromTo(".pricing-heading", { y: 80, opacity: 0 }, { y: 0, opacity: 1, duration: 1.1, ease: "power3.out", scrollTrigger: { trigger: ".pricing-heading", start: "top 85%", once: true } });
      if (cardWrapRef.current) {
        gsap.fromTo(cardWrapRef.current.children, { y: 80, opacity: 0, rotateX: -20 }, { y: 0, opacity: 1, rotateX: 0, duration: 0.9, stagger: 0.12, ease: "power3.out", scrollTrigger: { trigger: cardWrapRef.current, start: "top 80%", once: true } });
      }
    }, sectionRef);
    return () => ctx.revert();
  }, []);

  useEffect(() => {
    if (activePlan) {
      document.body.style.overflow = "hidden";
      requestAnimationFrame(() => {
        if (modalRef.current) {
          gsap.fromTo(modalRef.current, { opacity: 0 }, { opacity: 1, duration: 0.28, ease: "power2.out" });
          gsap.fromTo(modalRef.current.querySelector(".modal-panel"), { y: 80, scale: 0.92, rotateX: -10, opacity: 0 }, { y: 0, scale: 1, rotateX: 0, opacity: 1, duration: 0.65, ease: "power4.out" });
        }
      });
    } else {
      document.body.style.overflow = "";
    }
    return () => { document.body.style.overflow = ""; };
  }, [activePlan]);

  const openPlan = (plan: Plan) => { setModalImage("detail"); setActivePlan(plan); };
  const closeModal = () => {
    if (modalRef.current) {
      gsap.to(modalRef.current.querySelector(".modal-panel"), { y: 50, scale: 0.96, opacity: 0, duration: 0.22, ease: "power2.in" });
      gsap.to(modalRef.current, { opacity: 0, duration: 0.22, ease: "power2.in", onComplete: () => setActivePlan(null) });
    } else {
      setActivePlan(null);
    }
  };

  return (
    <section id="floor-plans" ref={sectionRef} className="px-6 py-28 sm:py-32">
      <div className="mx-auto max-w-7xl">
        <div className="pricing-heading mb-16 text-center">
          <p className="mb-5 text-xs font-bold uppercase tracking-[0.24em] text-[var(--gold)]">{content.floorPlans.eyebrow}</p>
          <h2 className="font-[family-name:var(--font-display)] text-4xl font-bold leading-tight tracking-tight sm:text-7xl">{content.floorPlans.title}</h2>
          <p className="mx-auto mt-5 max-w-3xl text-lg text-[var(--muted)]">{content.floorPlans.intro}</p>
        </div>

        <div ref={cardWrapRef} className="grid grid-cols-1 gap-6 [perspective:1200px] lg:grid-cols-3">
          {content.floorPlans.plans.map((plan) => (
            <article key={plan.name} className="card-hover group flex flex-col overflow-hidden rounded-[2rem] border border-[var(--navy)]/10 bg-white/70 shadow-xl shadow-[var(--navy)]/5 backdrop-blur">
              <div className="relative aspect-[4/3] overflow-hidden bg-[var(--cream)]">
                <Image src={plan.preview} alt={`${plan.name} ${plan.beds}`} fill sizes="(max-width: 1024px) 100vw, 33vw" className="object-contain p-2 transition-transform duration-700 group-hover:scale-105" />
                <div className="absolute left-5 top-5 rounded-full bg-[var(--navy)] px-4 py-2 text-xs font-bold uppercase tracking-[0.16em] text-white">{plan.name}</div>
                <div className="absolute right-5 top-5 rounded-full bg-[var(--gold)] px-4 py-2 text-xs font-bold text-[var(--navy)]">{plan.sqft}</div>
              </div>
              <div className="flex flex-1 flex-col p-7">
                {/* Plan friendly name (e.g. "The Cozy One") */}
                <p className="text-xs uppercase tracking-[0.22em] text-[var(--gold)] font-bold mb-1">{plan.planName}</p>
                <div className="mb-3 flex items-center justify-between gap-4">
                  <h3 className="font-[family-name:var(--font-display)] text-3xl font-bold text-[var(--navy)]">{plan.beds}</h3>
                  <span className="text-sm font-semibold text-[var(--muted)]">{plan.baths}</span>
                </div>

                {/* Description from the questionnaire */}
                <p className="mb-4 text-sm leading-relaxed text-[var(--muted)]">{plan.description}</p>

                {/* Lease & utilities included strip */}
                <div className="mb-5 grid grid-cols-1 gap-2">
                  <div className="flex items-center gap-2 rounded-xl bg-[var(--navy)]/[0.04] border border-[var(--navy)]/10 px-3 py-2">
                    <span className="inline-flex h-5 w-5 items-center justify-center rounded-full bg-[var(--gold)]/15 text-[var(--gold)] shrink-0">
                      <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.6"><path d="M12 8v4l3 2M20 12a8 8 0 1 1-16 0 8 8 0 0 1 16 0Z" /></svg>
                    </span>
                    <span className="text-xs text-[var(--navy)]"><strong>{content.floorPlans.leaseLabel}:</strong> {plan.lease}</span>
                  </div>
                  <div className="flex items-center gap-2 rounded-xl bg-[var(--gold)]/10 border border-[var(--gold)]/30 px-3 py-2">
                    <span className="inline-flex h-5 w-5 items-center justify-center rounded-full bg-[var(--gold)]/25 text-[var(--gold)] shrink-0">
                      <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3"><path d="M20 6L9 17l-5-5" /></svg>
                    </span>
                    <span className="text-xs text-[var(--navy)] font-semibold">{plan.included}</span>
                  </div>
                </div>

                {/* Highlight chips */}
                <div className="mb-6 flex flex-wrap gap-2">
                  {plan.highlights.slice(0, 4).map((item) => (
                    <span key={item} className="rounded-full bg-[var(--navy)]/5 px-3 py-1 text-[11px] font-semibold text-[var(--navy)]">{item}</span>
                  ))}
                </div>

                <div className="mt-auto flex items-center justify-between gap-4">
                  <span className="text-sm text-[var(--muted)] italic">{content.floorPlans.rent}</span>
                  <button onClick={() => openPlan(plan)} className="rounded-full bg-[var(--navy)] px-5 py-3 text-sm font-bold text-white transition-colors hover:bg-[var(--gold)] hover:text-[var(--navy)] whitespace-nowrap">
                    {content.floorPlans.readMore}
                  </button>
                </div>
              </div>
              <div className="h-1 origin-left scale-x-0 bg-gradient-to-r from-[var(--navy)] via-[var(--gold)] to-[var(--navy)] transition-transform duration-700 group-hover:scale-x-100" />
            </article>
          ))}
        </div>
      </div>

      {activePlan && (
        <div ref={modalRef} className="fixed inset-0 z-[250] flex items-center justify-center bg-[var(--navy)]/80 p-4 backdrop-blur-xl sm:p-8" onClick={closeModal}>
          <div className="modal-panel max-h-[92vh] w-full max-w-6xl overflow-y-auto rounded-[2rem] border border-[var(--gold)]/40 bg-[var(--cream)] shadow-2xl" onClick={(e) => e.stopPropagation()}>
            <div className="grid min-h-[620px] grid-cols-1 lg:grid-cols-2">
              <div className="flex flex-col bg-white p-4 sm:p-6">
                <div className="relative min-h-[420px] flex-1 overflow-hidden rounded-2xl border border-[var(--navy)]/10 bg-white">
                  <Image src={modalImage === "detail" ? activePlan.detail : activePlan.blueprint} alt={`${activePlan.name} full floor plan`} fill sizes="(max-width: 1024px) 100vw, 50vw" className="object-contain p-3" />
                </div>
                <div className="mt-4 grid grid-cols-2 gap-3">
                  <button onClick={() => setModalImage("detail")} className={`rounded-full px-4 py-3 text-sm font-bold transition-colors ${modalImage === "detail" ? "bg-[var(--navy)] text-white" : "bg-[var(--navy)]/5 text-[var(--navy)]"}`}>{content.floorPlans.modelButton}</button>
                  <button onClick={() => setModalImage("blueprint")} className={`rounded-full px-4 py-3 text-sm font-bold transition-colors ${modalImage === "blueprint" ? "bg-[var(--navy)] text-white" : "bg-[var(--navy)]/5 text-[var(--navy)]"}`}>{content.floorPlans.planButton}</button>
                </div>
              </div>

              <div className="flex flex-col justify-between p-8 sm:p-10">
                <div>
                  <div className="mb-8 flex items-start justify-between gap-4">
                    <div>
                      <p className="mb-2 text-xs font-bold uppercase tracking-[0.22em] text-[var(--gold)]">{activePlan.name} • {activePlan.planName}</p>
                      <h3 className="font-[family-name:var(--font-display)] text-4xl font-bold leading-none text-[var(--navy)] sm:text-6xl">{activePlan.beds}</h3>
                    </div>
                    <button onClick={closeModal} className="flex h-11 w-11 items-center justify-center rounded-full border border-[var(--navy)]/15 transition-colors hover:bg-[var(--navy)] hover:text-white" aria-label="Close floor plan">
                      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M18 6L6 18M6 6l12 12" /></svg>
                    </button>
                  </div>

                  <div className="mb-6 grid grid-cols-3 gap-3">
                    {[activePlan.baths, activePlan.sqft, content.floorPlans.maxBed].map((stat) => (
                      <div key={stat} className="rounded-2xl border border-[var(--navy)]/10 bg-white/70 p-4 text-center">
                        <p className="font-[family-name:var(--font-display)] text-xl sm:text-2xl font-bold text-[var(--navy)]">{stat}</p>
                      </div>
                    ))}
                  </div>

                  {/* Lease + utilities */}
                  <div className="mb-6 grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <div className="rounded-2xl bg-[var(--navy)]/[0.04] border border-[var(--navy)]/10 p-4">
                      <p className="text-[10px] uppercase tracking-[0.18em] text-[var(--muted)] font-bold mb-1">{content.floorPlans.leaseLabel}</p>
                      <p className="text-sm font-bold text-[var(--navy)]">{activePlan.lease}</p>
                    </div>
                    <div className="rounded-2xl bg-[var(--gold)]/10 border border-[var(--gold)]/30 p-4">
                      <p className="text-[10px] uppercase tracking-[0.18em] text-[var(--muted)] font-bold mb-1">{content.floorPlans.includedLabel}</p>
                      <p className="text-sm font-bold text-[var(--navy)]">{activePlan.included}</p>
                    </div>
                  </div>

                  <p className="mb-6 leading-relaxed text-[var(--muted)] text-sm">{activePlan.description}</p>
                  <p className="mb-6 leading-relaxed text-[var(--muted)] text-xs italic">{content.floorPlans.modalNote}</p>

                  <div className="mb-6 grid grid-cols-2 gap-3">
                    {activePlan.highlights.map((item) => (
                      <div key={item} className="rounded-2xl border border-[var(--navy)]/10 bg-white/65 p-3 text-sm font-semibold text-[var(--navy)] flex items-center gap-2">
                        <span className="w-2 h-2 rounded-full bg-[var(--gold)]" /> {item}
                      </div>
                    ))}
                  </div>
                </div>

                <div className="flex flex-col gap-3 sm:flex-row">
                  <a href={content.contact.phoneHref} className="flex-1 rounded-full bg-[var(--navy)] px-6 py-4 text-center text-sm font-bold text-white transition-colors hover:bg-[var(--gold)] hover:text-[var(--navy)]">{content.floorPlans.call}</a>
                  <a href="#contact" onClick={closeModal} className="flex-1 rounded-full border border-[var(--navy)]/15 px-6 py-4 text-center text-sm font-bold text-[var(--navy)] transition-colors hover:border-[var(--gold)]">{content.floorPlans.book}</a>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
