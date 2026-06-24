"use client";

const slides = [
  {
    image: "/crofton/sticky-community/community-1.png",
    eyebrow: "Beautiful Surroundings",
    title: "Landscaped grounds made for everyday comfort.",
    text: "Enjoy bright open walkways, green lawns, and a calm community setting from the moment you arrive.",
  },
  {
    image: "/crofton/sticky-community/community-2.png",
    eyebrow: "Convenient Location",
    title: "Close to shopping, schools, and major routes.",
    text: "Crofton Place keeps daily errands simple with easy road access and a neighborhood feel.",
  },
  {
    image: "/crofton/sticky-community/community-3.png",
    eyebrow: "Comfortable Living",
    title: "A clean, welcoming place to call home.",
    text: "Well-kept apartment buildings and peaceful outdoor spaces create a comfortable resident experience.",
  },
  {
    image: "/crofton/sticky-community/community-4.png",
    eyebrow: "Gated Community",
    title: "Designed with care, comfort, and security in mind.",
    text: "Fenced surroundings, open parking, and tidy exterior spaces support everyday peace of mind.",
  },
  {
    image: "/crofton/sticky-community/community-5.png",
    eyebrow: "Community Lifestyle",
    title: "Where comfort, convenience, and community come together.",
    text: "A bright apartment setting with green views, practical access, and a welcoming neighborhood atmosphere.",
  },
];

export default function StickyCommunityGallery() {
  return (
    <section id="community-gallery" className="relative bg-[var(--navy)]">
      {slides.map((slide, index) => (
        <article key={slide.image} className="relative min-h-screen overflow-hidden">
          <div
            className="sticky top-0 flex min-h-screen items-center bg-cover bg-center bg-no-repeat px-6 py-24 md:bg-fixed"
            style={{ backgroundImage: `linear-gradient(90deg, rgba(4, 28, 22, 0.78), rgba(4, 28, 22, 0.38), rgba(4, 28, 22, 0.72)), url('${slide.image}')` }}
          >
            <div className={`mx-auto flex w-full max-w-7xl ${index % 2 === 0 ? "justify-start" : "justify-end"}`}>
              <div className="max-w-xl rounded-[2rem] border border-white/20 bg-black/35 p-8 text-white shadow-2xl backdrop-blur-md sm:p-10">
                <div className="mb-5 h-1 w-16 rounded-full bg-[var(--gold)]" />
                <p className="mb-4 text-xs font-bold uppercase tracking-[0.28em] text-[var(--gold)]">{slide.eyebrow}</p>
                <h2 className="font-[family-name:var(--font-display)] text-4xl font-bold leading-tight sm:text-5xl">{slide.title}</h2>
                <p className="mt-5 text-lg leading-relaxed text-white/85">{slide.text}</p>
              </div>
            </div>
          </div>
        </article>
      ))}
    </section>
  );
}
