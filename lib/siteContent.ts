// Crofton Place Apartments — central site content (English + Spanish)
// All real values come from the filled questionnaire returned 6/24/2026 by Nina.
// Whenever a number changes (price, fee, hours), update it here once and the
// entire site reflects it.

export type Language = "en" | "es";

export const languageLabels: Record<Language, { short: string; label: string; native: string }> = {
  en: { short: "EN", label: "English", native: "English" },
  es: { short: "ES", label: "Spanish", native: "Español" },
};

// =================================================================
// Shared (language-neutral) data — phone, address, prices, hours
// =================================================================

const contact = {
  phone: "713-633-8200",
  phoneHref: "tel:7136338200",
  email: "NINACROFTONPLACE@GMAIL.COM",
  emailHref: "mailto:NINACROFTONPLACE@GMAIL.COM",
  addressLine1: "9555 Crofton St",
  addressLine2: "Houston, TX 77016",
  mapHref: "https://www.google.com/maps?q=9555%20Crofton%20St,%20Houston,%20TX%2077016",
  mapEmbed: "https://maps.google.com/maps?hl=en&q=9555%20Crofton%20St%2C%20Houston%2C%20TX%2077016&t=&z=16&ie=UTF8&iwloc=B&output=embed",
  totalUnits: 268,
};

const officeHoursData = [
  // [day, open, close]   — Mon-Fri 8:30 AM – 5:30 PM, Sat 9:00 – 1:00, Sunday closed
  ["mon", "8:30 AM", "5:30 PM"],
  ["tue", "8:30 AM", "5:30 PM"],
  ["wed", "8:30 AM", "5:30 PM"],
  ["thu", "8:30 AM", "5:30 PM"],
  ["fri", "8:30 AM", "5:30 PM"],
  ["sat", "9:00 AM", "1:00 PM"],
  ["sun", "closed", "closed"],
] as const;

// Restricted dog breeds (questionnaire 10.7)
const restrictedBreeds = [
  "Akita", "Alaskan Malamute", "American Bull Dog", "American Pit Bull Terrier",
  "Bullmastiff", "Bull Terrier", "Chinese Shar-Pei", "Dalmatian",
  "Doberman Pinscher", "German Shepherd", "Pit Bull", "Rottweiler",
  "Siberian Husky", "Chow Chow",
];

// =================================================================
// Floor plans — Model 1 / 2 / 3 with the friendly names Nina gave
// =================================================================

const floorPlans = [
  {
    name: "Model 1",
    planNameEn: "The Cozy One",
    planNameEs: "La Acogedora",
    bedsEn: "1 Bedroom",
    bedsEs: "1 Recámara",
    bathsEn: "1 Bath",
    bathsEs: "1 Baño",
    sqft: "646 SF",
    leaseEn: "6-month lease",
    leaseEs: "Contrato de 6 meses",
    includedEn: "Water, trash & gas included",
    includedEs: "Agua, basura y gas incluidos",
    descriptionEn:
      "Spacious 1-bedroom, 1-bath home offering comfort, convenience, and a simple layout perfect for everyday living.",
    descriptionEs:
      "Hogar espacioso de 1 recámara y 1 baño que ofrece comodidad, conveniencia y una distribución simple perfecta para la vida diaria.",
    preview: "/crofton/models/model-1-3d.jpeg",
    detail: "/crofton/models/model-premium-1bed.jpeg",
    blueprint: "/crofton/models/model-1-plan.jpeg",
    highlightsEn: ["Bedroom", "Living room", "Kitchen", "Bath", "Closet", "Patio / Balcony"],
    highlightsEs: ["Recámara", "Sala", "Cocina", "Baño", "Clóset", "Patio / Balcón"],
  },
  {
    name: "Model 2",
    planNameEn: "The Family Space",
    planNameEs: "El Espacio Familiar",
    bedsEn: "2 Bedroom",
    bedsEs: "2 Recámaras",
    bathsEn: "1 Bath",
    bathsEs: "1 Baño",
    sqft: "875 SF",
    leaseEn: "6-month lease",
    leaseEs: "Contrato de 6 meses",
    includedEn: "Water, trash & gas included",
    includedEs: "Agua, basura y gas incluidos",
    descriptionEn:
      "Spacious 2-bedroom, 1-bath home designed for comfort, sharing, and flexible living space.",
    descriptionEs:
      "Hogar espacioso de 2 recámaras y 1 baño diseñado para comodidad, convivencia y espacio flexible.",
    preview: "/crofton/models/model-2-3d.jpeg",
    detail: "/crofton/models/model-2-3d.jpeg",
    blueprint: "/crofton/models/model-2-plan.jpeg",
    highlightsEn: ["2 bedrooms", "Living room", "Dining", "Kitchen", "Storage", "Patio / Balcony"],
    highlightsEs: ["2 recámaras", "Sala", "Comedor", "Cocina", "Almacenaje", "Patio / Balcón"],
  },
  {
    name: "Model 3",
    planNameEn: "The Spacious Home",
    planNameEs: "El Hogar Amplio",
    bedsEn: "3 Bedroom",
    bedsEs: "3 Recámaras",
    bathsEn: "2 Bath",
    bathsEs: "2 Baños",
    sqft: "1076 SF",
    leaseEn: "6-month lease",
    leaseEs: "Contrato de 6 meses",
    includedEn: "Water, trash & gas included",
    includedEs: "Agua, basura y gas incluidos",
    descriptionEn:
      "Large 3-bedroom, 2-bath home designed for comfort and flexibility, perfect for families or shared living.",
    descriptionEs:
      "Hogar amplio de 3 recámaras y 2 baños diseñado para comodidad y flexibilidad, perfecto para familias o convivencia.",
    preview: "/crofton/models/model-3-3d.jpeg",
    detail: "/crofton/models/model-3-empty.jpeg",
    blueprint: "/crofton/models/model-3-plan.jpeg",
    highlightsEn: ["3 bedrooms", "2 bathrooms", "Large hall", "Kitchen", "Dining", "Patio / Balcony"],
    highlightsEs: ["3 recámaras", "2 baños", "Sala amplia", "Cocina", "Comedor", "Patio / Balcón"],
  },
];

// =================================================================
// MAIN SITE CONTENT — English + Spanish parallel
// =================================================================

export const siteContent = {
  // ============================================================
  // ENGLISH
  // ============================================================
  en: {
    contact,
    loader: {
      eyebrow: "Crofton Place Apartments",
      title: "Choose your language",
      subtitle: "Select English or Spanish to view the full apartment website in your preferred language.",
      english: "Continue in English",
      spanish: "Continuar en Español",
    },
    nav: {
      menu: "Menu",
      close: "Close",
      brand: "Crofton Place",
      bookTour: "Book Tour",
      language: "Language",
    },
    menu: {
      links: [
        ["Home", "#home", "/crofton/slideshow-8k/crofton-slideshow-8k-1.jpg"],
        ["Floor Plans", "#floor-plans", "/crofton/models/model-3-3d.jpeg"],
        ["Fees", "#fees", "/crofton/special-move-in.png"],
        ["Amenities", "#amenities", "/crofton/cover/pool-luxury.jpg"],
        ["Gallery", "#gallery", "/crofton/gallery/gallery-2.jpeg"],
        ["Pet & Parking", "#pet-parking", "/crofton/slideshow-8k/crofton-slideshow-8k-2.jpg"],
        ["Neighborhood", "#neighborhood", "/crofton/slideshow-8k/crofton-slideshow-8k-3.jpg"],
        ["FAQs", "#faq", "/crofton/cover/clean-interior.jpg"],
        ["Office Hours", "#location", "/crofton/slideshow-8k/crofton-slideshow-8k-4.jpg"],
        ["Contact", "#contact", "/crofton/slideshow-8k/crofton-slideshow-8k-7.jpg"],
      ] as [string, string, string][],
      note: "Welcome Home to Crofton Place Apartments — affordable Houston apartment homes with clean interiors, professional bilingual leasing assistance, and a $600 first-month move-in special for qualified applicants.",
    },
    marquee: [
      "$600 First Month If You Qualify",
      "Refer a Friend: $150 (1 BR) • $200 (2 / 3 BR)",
      "No Security Deposit",
      "Water, Trash & Gas Included",
      "1, 2 & 3 Bedroom Options",
      "Walk-Ins Welcome 8:30 AM – 5:30 PM",
      "9555 Crofton St, Houston TX 77016",
    ],
    hero: {
      badge: "Now Leasing in Houston",
      tagline: "Welcome Home to Crofton Place Apartments.",
      title: ["Crofton", "Place", "Apartments"],
      subtitle:
        "Affordable garden-style apartment homes with clean interiors, friendly bilingual leasing support, and 1, 2 & 3 bedroom options at 9555 Crofton St, Houston TX 77016.",
      primary: "View Floor Plans",
      secondary: "Call 713-633-8200",
    },
    imageStudio: {
      eyebrow: "Property Preview",
      title1: "Real property",
      title2: "image showcase",
      text: "High-impact exterior, pool, and interior visuals help renters quickly understand the community before they call or schedule a viewing.",
      labels: ["Ground + One Exterior", "Gated Community", "Swimming Pool", "Clean Interior"],
      scroll: "Scroll",
    },
    cinematic: {
      label: "Virtual Tour",
      preview: "Preview",
      titleWords: ["Virtual", "Scroll", "Tour"],
      cta1: "Explore Models",
      cta2: "Book a Viewing",
      frames: [
        { eyebrow: "Lifestyle Tour", title: "See the Crofton experience before you visit.", text: "Large visuals guide visitors through the property, pool, gated entrance, interior spaces, and apartment model presentation.", tag: "Property View" },
        { eyebrow: "Ground + One Living", title: "A simple, well-kept 268-unit community.", text: "Exterior views, parking areas, walkways, and the swimming pool create a clear first impression for future residents.", tag: "Exterior" },
        { eyebrow: "Clean Interior Spaces", title: "Apartments that feel like home.", text: "Kitchen with electric stove and pantry, central A/C, tub-shower combo bathroom, bedroom, closet, and hallway — all easy to picture online.", tag: "Interior" },
        { eyebrow: "Floor Plan Focus", title: "Model views that feel like a walkthrough.", text: "3D apartment models and graphic plans support the leasing flow, helping users compare The Cozy One, The Family Space, and The Spacious Home.", tag: "3D Model" },
      ],
      sideTitle: "Crofton Place Apartments",
      sideText: "A visual leasing journey built for renters who want to compare, call, and visit quickly.",
      stripRows: [
        ["Poolside Cover", "Gated Community", "Kitchen", "3 Bed Model"],
        ["Evening Exterior", "Kitchen Concept", "Living Room", "1 Bed Model"],
      ],
    },
    about: {
      eyebrow: "Why Choose Crofton Place",
      title: "A clean, comfortable, welcoming community you'll be proud to call home.",
      text: "Welcome to Crofton Place Apartments! Located in Houston, our community offers affordable apartment homes in a convenient location close to shopping, schools, public transportation, and major roadways. We are committed to creating a clean, comfortable, and welcoming environment for all residents.",
      pillarTitle: "What makes us different",
      pillarBody:
        "Crofton Place Apartments combines affordability, convenience, and a commitment to exceptional resident service — making it a place you'll be proud to call home.",
      threeWords: ["Feel Like Home", "Comfort", "Welcome"],
      bullets: [
        "268-unit garden-style community in north Houston",
        "Bilingual leasing office — English and Spanish",
        "Water, trash and gas included with every apartment",
        "$600 first-month move-in special for qualified applicants",
        "Gated, controlled access with 24/7 emergency maintenance",
        "Walk-ins welcome during office hours, no appointment needed",
      ],
      cta: "Book Viewing",
      stat1: "268",
      stat1Label: "Apartment homes",
      stat2: "$600",
      stat2Label: "First month if qualify",
    },
    specials: {
      eyebrow: "Current Specials",
      title: "Move-in offers & referral rewards.",
      intro: "Limited-time savings for qualified applicants — confirm details with the leasing office.",
      cards: [
        { tag: "Move-In", title: "$600 first month rent", body: "Qualified applicants with clean rental history get $600 off the first month's rent." },
        { tag: "Deposit", title: "$0 security deposit", body: "No security deposit required on approved applications." },
        { tag: "Refer a friend", title: "$150 — $200 referral reward", body: "Refer a friend who signs a lease: $150 for a 1-bedroom referral, $200 for a 2 or 3-bedroom referral." },
      ],
      disclaimer: "Specials may change monthly or seasonally. Call the office for the most current offer.",
    },
    floorPlans: {
      eyebrow: "Floor Plans & Models",
      title: "Choose your apartment model.",
      intro:
        "Compare three thoughtfully named layouts — The Cozy One, The Family Space, and The Spacious Home. Every model includes water, trash & gas, and is leased on flexible 6-month terms.",
      rent: "Call for availability",
      cardText: "Garden-style ground plus one apartment layout with clean living spaces, electric kitchen, central A/C, tub-shower combo, and closets.",
      readMore: "Read More",
      modelButton: "3D Model",
      planButton: "Graphic Plan",
      modalNote:
        "Each apartment model is part of Crofton Place Apartments, a 268-unit garden-style community in Houston. Availability, rent, fees, and move-in dates can change — please call the leasing office to confirm current openings and schedule a viewing.",
      maxBed: "Max 3 Bed",
      call: "Call Leasing Office",
      book: "Book a Viewing",
      leaseLabel: "Lease term",
      includedLabel: "Utilities",
      plans: floorPlans.map((p) => ({
        ...p,
        beds: p.bedsEn,
        baths: p.bathsEn,
        planName: p.planNameEn,
        lease: p.leaseEn,
        included: p.includedEn,
        description: p.descriptionEn,
        highlights: p.highlightsEn,
      })),
    },
    fees: {
      eyebrow: "Fee Overview",
      title: "Transparent costs before you apply.",
      intro:
        "Exact dollar amounts straight from the leasing office. Water, trash and gas are included in monthly rent — meaning no separate utility billing for those services.",
      groups: [
        {
          title: "Move-In Basics",
          subtitle: "One-time, required",
          items: [
            { label: "Application fee", value: "$50", note: "Per adult applicant" },
            { label: "Administration fee", value: "$350", note: "One-time at move-in" },
            { label: "Security deposit", value: "$0", note: "No deposit required" },
            { label: "Pet fee (if applicable)", value: "$350", note: "Non-refundable, per pet" },
            { label: "Pet deposit (if applicable)", value: "$350", note: "Refundable, per pet" },
          ],
        },
        {
          title: "Monthly Essentials",
          subtitle: "Included with rent",
          items: [
            { label: "Water", value: "Included", note: "No separate billing" },
            { label: "Trash service", value: "Included", note: "No separate billing" },
            { label: "Gas", value: "Included", note: "No separate billing" },
            { label: "Pest control", value: "Included", note: "Community-wide service" },
            { label: "Electricity", value: "Resident", note: "Resident sets up own account" },
          ],
        },
        {
          title: "Personalized Add-Ons",
          subtitle: "Optional",
          items: [
            { label: "Reserved parking", value: "Not offered", note: "Open parking only" },
            { label: "Covered parking", value: "Not offered", note: "—" },
            { label: "Garage rental", value: "Not offered", note: "—" },
            { label: "Storage unit", value: "Call office", note: "Availability varies" },
            { label: "Monthly pet rent", value: "$0", note: "No monthly pet rent" },
          ],
        },
        {
          title: "Situational Fees",
          subtitle: "Only if applicable",
          items: [
            { label: "Late rent fee", value: "Call office", note: "Per lease agreement" },
            { label: "NSF / returned payment", value: "Call office", note: "Per lease agreement" },
            { label: "Lease break fee", value: "Call office", note: "Per lease agreement" },
            { label: "Lockout / lost key", value: "Call office", note: "Per lease agreement" },
          ],
        },
      ],
      disclaimer:
        "All fees subject to change. Please confirm current pricing, deposits, fees, and move-in specials with the leasing office before applying.",
    },
    amenities: {
      eyebrow: "Amenities",
      title: "Inside your apartment & across the community.",
      intro:
        "What you'll find inside each apartment home — and across the 268-unit gated community at Crofton Place.",
      apartmentTitle: "Apartment Features",
      communityTitle: "Community Features",
      apartment: [
        "Electric stove & oven",
        "Pantry storage in kitchen",
        "Refrigerator included",
        "Tub-shower combo bathroom",
        "Central air conditioning & heating",
        "Carpet in bedrooms, tile in wet areas",
        "Mini-blinds on all windows",
        "Cable & internet ready",
        "1, 2 & 3 bedroom layouts",
        "Ground-floor and first-floor options",
      ],
      community: [
        "Swimming pool",
        "Gated / controlled access community",
        "24-hour emergency maintenance",
        "Bilingual office staff (English / Spanish)",
        "On-site parking included",
        "Walk-ins welcome at leasing office",
        "Close to schools and grocery stores",
        "Easy access to I-69, Hardy Toll Road & Beltway 8",
        "METRO bus routes nearby",
        "Section 8 / housing vouchers accepted",
      ],
      note: "Some apartment features may vary by unit. Please confirm specific unit details with the leasing office before applying.",
    },
    gallery: {
      eyebrow: "Gallery",
      title: "Real Crofton Place photos.",
      intro:
        "Exterior, pool, kitchen, living room, bedroom, bathroom, hallway, and apartment model photos help renters preview the community before scheduling a tour.",
      label: "Crofton Place Photo Gallery",
    },
    features: {
      eyebrow: "Apartment Highlights",
      title: "Browse the details that matter most.",
      intro: "Quick feature cards help renters understand rooms, layout, parking, location, and move-in support without searching through the whole site.",
      cards: [
        { title: "Three Floor Plans", desc: "The Cozy One, The Family Space, and The Spacious Home — 1, 2 & 3 bedroom layouts." },
        { title: "Move-In Special", desc: "$600 off the first month for qualified applicants with clean rental history." },
        { title: "Bilingual Office", desc: "English / Spanish staff to walk you through pricing, application, and move-in." },
        { title: "Houston Location", desc: "Close to schools, restaurants, groceries, parks, I-69, Hardy Toll Road & Beltway 8." },
      ],
    },
    leasingFlow: {
      eyebrow: "Leasing Flow",
      title: "From browsing to moving in, every step is clear.",
      steps: [
        { title: "Explore", description: "Review photos, amenities, neighborhood information, and the three model layouts." },
        { title: "Call or Visit", description: "Walk in during office hours or call 713-633-8200 to confirm rent, deposits, and specials." },
        { title: "Tour the Property", description: "Walk-ins welcome — see the apartment in person and ask about unit options." },
        { title: "Apply In-Person", description: "Submit documents at the leasing office (we currently apply in person only)." },
      ],
      nearby: ["Schools", "Grocery Stores", "Restaurants", "Parks", "I-69 & Beltway 8", "Houston TX 77016"],
    },
    requirements: {
      eyebrow: "Rental Requirements",
      title: "Clear documents. Honest verification.",
      intro:
        "To help applicants prepare, here is exactly what Crofton Place Apartments looks at during screening. Final approval depends on verification and current unit availability.",
      bullets: [
        { label: "Credit score", value: "580 – 669" },
        { label: "Minimum income", value: "2.5 × monthly rent" },
        { label: "Eviction history", value: "No prior evictions" },
        { label: "Criminal background", value: "No felonies" },
        { label: "Co-signer / guarantor", value: "Not accepted" },
        { label: "Renters insurance", value: "Recommended (not required)" },
        { label: "Application channel", value: "In person at leasing office" },
      ],
      docsTitle: "Documents required at application & move-in",
      docs: [
        "Valid government-issued photo ID",
        "Social Security card or ITIN",
        "Last 2 months of pay stubs",
        "Offer letter (if new job)",
        "Last 2 months of bank statements",
        "Most recent tax return (if self-employed)",
        "Pet vaccination records (if applying with a pet)",
      ],
      specialLabel: "Move-In Special",
      specialTitle: "$600 First Month If Qualify",
      call: "Call Today",
    },
    petParking: {
      eyebrow: "Pet Policy, Cars & Parking",
      title: "Pet & vehicle policy at a glance.",
      intro:
        "Crofton Place is a dog-friendly community with clear, honest rules so you know exactly what to expect before you apply.",
      pet: {
        title: "Pet Policy",
        summary:
          "We welcome dogs only. Up to 1 dog per apartment, weight limit 5 lbs. A vet letter may be required to confirm breed, weight, and vaccinations.",
        rules: [
          { label: "Pet type", value: "Dogs only" },
          { label: "Maximum pets", value: "1 per apartment" },
          { label: "Weight limit", value: "5 lbs" },
          { label: "Pet fee", value: "$350 (one-time, non-refundable)" },
          { label: "Pet deposit", value: "$350 (refundable)" },
          { label: "Monthly pet rent", value: "$0" },
        ],
        breedsTitle: "Restricted breeds",
        breedsIntro:
          "The following dog breeds (and any mix thereof) are not accepted. A letter from a certified veterinarian may be required as proof of breed, weight, and required vaccinations.",
        breeds: restrictedBreeds,
      },
      parking: {
        title: "Cars & Parking",
        summary:
          "Open surface lot with 1–2 parking spaces per apartment. No reserved or covered parking is currently offered.",
        rules: [
          { label: "Parking type", value: "Open surface lot" },
          { label: "Spaces per apartment", value: "1 – 2" },
          { label: "Reserved parking", value: "Not offered" },
          { label: "Motorcycle parking", value: "Allowed in regular spaces" },
          { label: "EV charging stations", value: "Not currently available" },
          { label: "Guest parking", value: "Short-term, first-come, first-served" },
        ],
        guestNote:
          "Guest parking is for short-term visitors only. Unauthorized or long-term parking may result in towing at the vehicle owner's expense.",
      },
    },
    neighborhood: {
      eyebrow: "Neighborhood Perks",
      title: "Live close to everything Houston 77016 offers.",
      intro:
        "Crofton Place is surrounded by family-friendly restaurants, major shopping, schools, hospitals, parks, and easy highway access — everything you need for everyday Houston life.",
      tabs: [
        {
          id: "dining",
          label: "Dining & Restaurants",
          summary: "Family-style restaurants, soul food, Cajun seafood, and Chinese favorites within 20 minutes.",
          items: [
            { name: "Timmy Chan's", note: "American / Chinese comfort food", distance: "5 – 7 min drive" },
            { name: "Cooking Girl", note: "Chinese / Szechuan — noodles, dumplings, spicy dishes", distance: "7 – 10 min drive" },
            { name: "Helen T's Soul Food Cafe", note: "Soul food — home-style meals, fried chicken, sides", distance: "8 – 12 min drive" },
            { name: "Mama Jo's Kitchen", note: "Cajun / seafood and Southern cooking", distance: "10 – 12 min drive" },
            { name: "Pappadeaux Seafood Kitchen", note: "Cajun / seafood restaurant", distance: "12 – 18 min drive" },
          ],
        },
        {
          id: "shopping",
          label: "Shopping",
          summary: "Everyday essentials, grocery, and weekend retail destinations — including The Galleria for big-name shopping.",
          items: [
            { name: "Northline Commons", note: "Major retail center", distance: "Minutes away" },
            { name: "Walmart Supercenter", note: "Grocery & household essentials", distance: "Minutes away" },
            { name: "Fiesta Mart", note: "International grocery", distance: "Minutes away" },
            { name: "The Galleria", note: "Houston's premier shopping & dining", distance: "Short drive" },
          ],
        },
        {
          id: "schools",
          label: "Schools & Education",
          summary: "Public, charter, community college, and university options nearby — convenient for families and students.",
          items: [
            { name: "Shadydale Elementary", note: "Houston ISD public elementary", distance: "Nearby" },
            { name: "Kashmere High School", note: "Houston ISD public high school", distance: "Nearby" },
            { name: "KIPP Schools", note: "Public charter network", distance: "Multiple campuses nearby" },
            { name: "Houston Community College", note: "Community college campuses", distance: "Short drive" },
            { name: "University of Houston", note: "Major public university", distance: "Houston area" },
          ],
        },
        {
          id: "health",
          label: "Hospitals & Medical",
          summary: "Major hospital systems, urgent care, and 24-hour pharmacies all in close proximity.",
          items: [
            { name: "HCA Houston Healthcare Northeast", note: "Full-service hospital", distance: "Nearby" },
            { name: "Legacy Community Health", note: "Community health clinic", distance: "Nearby" },
            { name: "Walgreens", note: "Pharmacy", distance: "Multiple locations nearby" },
            { name: "CVS Pharmacy", note: "Pharmacy", distance: "Multiple locations nearby" },
          ],
        },
        {
          id: "parks",
          label: "Parks & Recreation",
          summary: "Walking trails, sports fields, and outdoor recreation for the whole family.",
          items: [
            { name: "Tidwell Park", note: "Local park", distance: "Nearby" },
            { name: "Gene Green Park", note: "Sports fields & walking trails", distance: "Short drive" },
            { name: "Hartman Park", note: "Neighborhood park", distance: "Nearby" },
            { name: "Sheldon Lake State Park", note: "State park & nature center", distance: "Short drive" },
          ],
        },
        {
          id: "employers",
          label: "Major Employers",
          summary: "Logistics, healthcare, education, and retail employment hubs within a reasonable commute.",
          items: [
            { name: "Amazon Fulfillment Centers", note: "Logistics / warehouse jobs", distance: "Houston area" },
            { name: "HCA Houston Healthcare Northeast", note: "Hospital system", distance: "Nearby" },
            { name: "Houston ISD", note: "Public school district employment", distance: "Houston area" },
            { name: "Northline Commons", note: "Retail employment hub", distance: "Minutes away" },
          ],
        },
        {
          id: "transit",
          label: "Transit & Highways",
          summary: "Bus, transit centers, and three major highway connections for quick Houston commuting.",
          items: [
            { name: "METRO Bus Routes", note: "Public bus service", distance: "Stops nearby" },
            { name: "I-69 / US-59", note: "Major interstate highway", distance: "Quick access" },
            { name: "Hardy Toll Road", note: "Toll road / commuter route", distance: "Quick access" },
            { name: "Beltway 8", note: "Sam Houston Tollway loop", distance: "Quick access" },
          ],
        },
      ],
    },
    officeHours: {
      eyebrow: "Visit Us",
      title: "Office hours, walk-ins & emergency support.",
      intro:
        "Stop by the leasing office during business hours — no appointment needed. Bilingual staff (English & Spanish) ready to help.",
      hours: officeHoursData.map(([day, open, close]) => ({
        day:
          day === "mon" ? "Monday" :
          day === "tue" ? "Tuesday" :
          day === "wed" ? "Wednesday" :
          day === "thu" ? "Thursday" :
          day === "fri" ? "Friday" :
          day === "sat" ? "Saturday" : "Sunday",
        open,
        close,
        closed: open === "closed",
      })),
      walkInsLabel: "Walk-ins welcome",
      walkInsBody: "No appointment needed during office hours. Bilingual office (English / Spanish).",
      emergencyLabel: "After-hours emergency maintenance",
      emergencyPhone: "713-633-8200",
      languagesLabel: "Languages spoken",
      languages: ["English", "Spanish"],
      directionsLabel: "Get directions",
    },
    faq: {
      eyebrow: "Questions",
      title: "Frequently asked rental questions.",
      items: [
        {
          q: "What floor plans do you offer?",
          a: "Three layouts: The Cozy One (1 bedroom / 1 bath / 646 SF), The Family Space (2 bedroom / 1 bath / 875 SF), and The Spacious Home (3 bedroom / 2 bath / 1076 SF).",
        },
        {
          q: "What's the starting price?",
          a: "Call 713-633-8200 today for the most up-to-date pricing and current move-in specials.",
        },
        {
          q: "What's the move-in special?",
          a: "Qualified applicants with clean rental history get $600 off the first month's rent. There is also no security deposit, plus a $150 (1 BR) or $200 (2 / 3 BR) referral reward.",
        },
        {
          q: "Are you a pet-friendly community?",
          a: "Yes — dogs only, maximum 1 per apartment, 5 lb weight limit. There is a $350 one-time pet fee and a $350 refundable pet deposit, with no monthly pet rent.",
        },
        {
          q: "Is parking included?",
          a: "Yes — 1 to 2 open parking spaces per apartment in an open surface lot. Motorcycle parking allowed in regular spaces. No reserved or EV parking at this time.",
        },
        {
          q: "What utilities are included?",
          a: "Water, trash and gas are included with every apartment home. Residents are responsible for electricity.",
        },
        {
          q: "What's the application fee and process?",
          a: "Application fee is $50 per adult. Applications are taken in person at the leasing office and screened for credit (580 – 669), income (2.5× rent), rental history, and background.",
        },
        {
          q: "What lease terms do you offer?",
          a: "Standard lease term is 6 months.",
        },
        {
          q: "Do you accept Section 8 / housing vouchers?",
          a: "Yes — Section 8 housing vouchers are accepted.",
        },
        {
          q: "Is the community gated?",
          a: "Yes — Crofton Place is a gated, controlled-access community with 24-hour emergency maintenance.",
        },
        {
          q: "Are washer & dryer included?",
          a: "No — washer and dryer are not included in apartment units.",
        },
        {
          q: "How soon can I move in once approved?",
          a: "As soon as possible — call the office to confirm current availability for your selected floor plan.",
        },
        {
          q: "Do you speak Spanish?",
          a: "Yes — our office staff is fully bilingual in English and Spanish. The entire website is also available in Spanish via the language switcher.",
        },
      ],
    },
    resident: {
      eyebrow: "Applicant & Resident Support",
      title: "Quick actions before, during, and after move-in.",
      intro:
        "Skip the runaround — use the actions below to start a leasing conversation, ask about documents, confirm pricing, or request a viewing.",
      actions: [
        "Start a leasing conversation",
        "Ask about required documents",
        "Confirm current pricing and specials",
        "Request walk-in viewing availability",
      ],
      cta1: "Call Office",
      cta2: "Send Email",
    },
    testimonials: {
      eyebrow: "What Residents Say",
      title: "Stories from our community.",
      intro:
        "We're collecting fresh testimonials from current residents. In the meantime, residents most often compliment us on improved cleanliness and visible positive changes across the property.",
      placeholder:
        "Resident testimonials coming soon — call the office to hear directly from current residents about their experience at Crofton Place.",
      cta: "Share your experience",
    },
    location: {
      eyebrow: "Location",
      title: "Find us in north Houston.",
      intro:
        "Use the embedded map to preview the address and open directions before visiting Crofton Place Apartments.",
      address: "9555 Crofton St\nHouston, TX 77016",
      text: "Convenient access to schools, grocery stores, restaurants, parks, and major highways (I-69, Hardy Toll Road, Beltway 8) for everyday living.",
      openMap: "Open Google Maps",
      call: "Call Office",
    },
    cta: {
      eyebrow: "Ready to lease?",
      title: "Book your Crofton Place viewing today.",
      intro:
        "Call today to check availability, ask about the $600 first month move-in special for qualified applicants, and book a viewing — walk-ins welcome during office hours.",
      callLabel: "Call",
      emailLabel: "Email",
      addressLabel: "Address",
      callNow: "Call Now",
      sendEmail: "Send Email",
    },
    footer: {
      text:
        "Welcome Home to Crofton Place Apartments — a 268-unit garden-style community in north Houston with affordable rents, water/trash/gas included, and bilingual leasing assistance.",
      groups: {
        Explore: [
          ["Floor Plans", "#floor-plans"],
          ["Fees", "#fees"],
          ["Amenities", "#amenities"],
          ["Gallery", "#gallery"],
        ],
        Leasing: [
          ["Requirements", "#requirements"],
          ["Pet & Parking", "#pet-parking"],
          ["Neighborhood", "#neighborhood"],
          ["FAQs", "#faq"],
        ],
        "Visit Us": [
          ["Office Hours", "#location"],
          ["9555 Crofton St", "https://www.google.com/maps?q=9555%20Crofton%20St,%20Houston,%20TX%2077016"],
          ["Call Office", "tel:7136338200"],
          ["Contact", "#contact"],
        ],
      },
      rights: "© 2026 Crofton Place Apartments. All rights reserved.",
      emailUs: "Email Us",
    },
  },

  // ============================================================
  // SPANISH
  // ============================================================
  es: {
    contact,
    loader: {
      eyebrow: "Apartamentos Crofton Place",
      title: "Elige tu idioma",
      subtitle: "Selecciona inglés o español para ver el sitio web de apartamentos en tu idioma preferido.",
      english: "Continue in English",
      spanish: "Continuar en Español",
    },
    nav: {
      menu: "Menú",
      close: "Cerrar",
      brand: "Crofton Place",
      bookTour: "Agendar Visita",
      language: "Idioma",
    },
    menu: {
      links: [
        ["Inicio", "#home", "/crofton/slideshow-8k/crofton-slideshow-8k-1.jpg"],
        ["Planos", "#floor-plans", "/crofton/models/model-3-3d.jpeg"],
        ["Costos", "#fees", "/crofton/special-move-in.png"],
        ["Amenidades", "#amenities", "/crofton/cover/pool-luxury.jpg"],
        ["Galería", "#gallery", "/crofton/gallery/gallery-2.jpeg"],
        ["Mascotas y Parqueo", "#pet-parking", "/crofton/slideshow-8k/crofton-slideshow-8k-2.jpg"],
        ["Vecindario", "#neighborhood", "/crofton/slideshow-8k/crofton-slideshow-8k-3.jpg"],
        ["Preguntas", "#faq", "/crofton/cover/clean-interior.jpg"],
        ["Horario", "#location", "/crofton/slideshow-8k/crofton-slideshow-8k-4.jpg"],
        ["Contacto", "#contact", "/crofton/slideshow-8k/crofton-slideshow-8k-7.jpg"],
      ] as [string, string, string][],
      note:
        "Tu nuevo hogar te espera en Crofton Place Apartments — hogares accesibles en Houston con interiores limpios, asistencia bilingüe profesional y oferta de $600 el primer mes para solicitantes calificados.",
    },
    marquee: [
      "$600 Primer Mes Si Calificas",
      "Refiere a un amigo: $150 (1 Rec) • $200 (2 / 3 Rec)",
      "Sin Depósito de Seguridad",
      "Agua, Basura y Gas Incluidos",
      "Opciones de 1, 2 y 3 Recámaras",
      "Sin Cita 8:30 AM – 5:30 PM",
      "9555 Crofton St, Houston TX 77016",
    ],
    hero: {
      badge: "Ahora Rentando en Houston",
      tagline: "Tu nuevo hogar te espera en Crofton Place Apartments.",
      title: ["Crofton", "Place", "Apartamentos"],
      subtitle:
        "Apartamentos accesibles tipo jardín con interiores limpios, atención bilingüe y opciones de 1, 2 y 3 recámaras en 9555 Crofton St, Houston TX 77016.",
      primary: "Ver Planos",
      secondary: "Llamar 713-633-8200",
    },
    imageStudio: {
      eyebrow: "Vista Previa",
      title1: "Imágenes reales",
      title2: "de la propiedad",
      text: "Imágenes de exterior, piscina e interiores ayudan a los inquilinos a entender rápidamente la comunidad antes de llamar o agendar una visita.",
      labels: ["Exterior Planta Baja + 1", "Comunidad Cerrada", "Piscina", "Interior Limpio"],
      scroll: "Desplazar",
    },
    cinematic: {
      label: "Recorrido Virtual",
      preview: "Vista Previa",
      titleWords: ["Recorrido", "Visual", "Virtual"],
      cta1: "Ver Modelos",
      cta2: "Agendar Visita",
      frames: [
        { eyebrow: "Estilo de Vida", title: "Conoce Crofton antes de visitar.", text: "Imágenes grandes guían a los visitantes por la propiedad, piscina, entrada cerrada, espacios interiores y modelos de apartamento.", tag: "Vista General" },
        { eyebrow: "Vida Planta Baja + Uno", title: "Una comunidad sencilla y bien cuidada de 268 unidades.", text: "Vistas exteriores, áreas de estacionamiento, andadores y la piscina crean una primera impresión clara.", tag: "Exterior" },
        { eyebrow: "Interiores Limpios", title: "Apartamentos que se sienten como hogar.", text: "Cocina con estufa eléctrica y despensa, A/C central, baño con tina-regadera, recámara, clóset y pasillo — fácil de visualizar en línea.", tag: "Interior" },
        { eyebrow: "Enfoque en Planos", title: "Vistas de modelos como recorrido.", text: "Modelos 3D y planos gráficos apoyan el proceso, ayudando a comparar La Acogedora, El Espacio Familiar y El Hogar Amplio.", tag: "Modelo 3D" },
      ],
      sideTitle: "Apartamentos Crofton Place",
      sideText: "Un recorrido visual diseñado para inquilinos que quieren comparar, llamar y visitar rápido.",
      stripRows: [
        ["Vista Piscina", "Comunidad Cerrada", "Cocina", "Modelo 3 Rec"],
        ["Exterior Tarde", "Concepto Cocina", "Sala", "Modelo 1 Rec"],
      ],
    },
    about: {
      eyebrow: "Por Qué Elegir Crofton Place",
      title: "Una comunidad limpia, cómoda y acogedora que llamarás con orgullo tu hogar.",
      text:
        "¡Bienvenido a Crofton Place Apartments! Ubicada en Houston, nuestra comunidad ofrece apartamentos accesibles en una ubicación conveniente cerca de tiendas, escuelas, transporte público y vías principales. Estamos comprometidos a crear un ambiente limpio, cómodo y acogedor para todos los residentes.",
      pillarTitle: "Lo que nos hace diferentes",
      pillarBody:
        "Crofton Place Apartments combina accesibilidad, conveniencia y compromiso con un servicio excepcional — convirtiéndolo en un lugar que llamarás con orgullo tu hogar.",
      threeWords: ["Se Siente Como Hogar", "Comodidad", "Bienvenida"],
      bullets: [
        "Comunidad tipo jardín de 268 unidades en el norte de Houston",
        "Oficina bilingüe — inglés y español",
        "Agua, basura y gas incluidos con cada apartamento",
        "Oferta de $600 el primer mes para solicitantes calificados",
        "Comunidad cerrada con acceso controlado y mantenimiento de emergencia 24/7",
        "Visitas sin cita durante horario de oficina",
      ],
      cta: "Agendar Visita",
      stat1: "268",
      stat1Label: "Apartamentos",
      stat2: "$600",
      stat2Label: "Primer mes si califica",
    },
    specials: {
      eyebrow: "Ofertas Actuales",
      title: "Ofertas de mudanza y referidos.",
      intro: "Ahorros por tiempo limitado para solicitantes calificados — confirma detalles con la oficina.",
      cards: [
        { tag: "Mudanza", title: "$600 del primer mes", body: "Solicitantes calificados con historial limpio reciben $600 de descuento en el primer mes." },
        { tag: "Depósito", title: "$0 depósito de seguridad", body: "Sin depósito de seguridad requerido en aplicaciones aprobadas." },
        { tag: "Referidos", title: "Recompensa de $150 — $200", body: "Refiere a un amigo que firme contrato: $150 por referido de 1 recámara, $200 por referido de 2 o 3 recámaras." },
      ],
      disclaimer: "Las ofertas pueden cambiar mensualmente o por temporada. Llama a la oficina para la oferta más actual.",
    },
    floorPlans: {
      eyebrow: "Planos y Modelos",
      title: "Elige tu modelo de apartamento.",
      intro:
        "Compara tres planos cuidadosamente nombrados — La Acogedora, El Espacio Familiar y El Hogar Amplio. Todos los modelos incluyen agua, basura y gas, con contratos flexibles de 6 meses.",
      rent: "Llama para disponibilidad",
      cardText: "Apartamentos tipo jardín planta baja más uno con espacios limpios, cocina eléctrica, A/C central, baño con tina-regadera y clósets.",
      readMore: "Leer Más",
      modelButton: "Modelo 3D",
      planButton: "Plano Gráfico",
      modalNote:
        "Cada modelo es parte de Crofton Place Apartments, una comunidad tipo jardín de 268 unidades en Houston. La disponibilidad, renta, cargos y fechas pueden cambiar — llama a la oficina para confirmar y agendar una visita.",
      maxBed: "Hasta 3 Rec.",
      call: "Llamar Oficina",
      book: "Agendar Visita",
      leaseLabel: "Plazo del contrato",
      includedLabel: "Servicios",
      plans: floorPlans.map((p) => ({
        ...p,
        beds: p.bedsEs,
        baths: p.bathsEs,
        planName: p.planNameEs,
        lease: p.leaseEs,
        included: p.includedEs,
        description: p.descriptionEs,
        highlights: p.highlightsEs,
      })),
    },
    fees: {
      eyebrow: "Resumen de Costos",
      title: "Costos transparentes antes de aplicar.",
      intro:
        "Montos exactos directos de la oficina. Agua, basura y gas están incluidos en la renta — sin facturación separada para esos servicios.",
      groups: [
        {
          title: "Básicos de Mudanza",
          subtitle: "Una vez, requerido",
          items: [
            { label: "Tarifa de aplicación", value: "$50", note: "Por adulto solicitante" },
            { label: "Tarifa de administración", value: "$350", note: "Una vez en la mudanza" },
            { label: "Depósito de seguridad", value: "$0", note: "Sin depósito requerido" },
            { label: "Tarifa de mascota (si aplica)", value: "$350", note: "No reembolsable, por mascota" },
            { label: "Depósito de mascota (si aplica)", value: "$350", note: "Reembolsable, por mascota" },
          ],
        },
        {
          title: "Esenciales Mensuales",
          subtitle: "Incluidos en la renta",
          items: [
            { label: "Agua", value: "Incluido", note: "Sin facturación separada" },
            { label: "Servicio de basura", value: "Incluido", note: "Sin facturación separada" },
            { label: "Gas", value: "Incluido", note: "Sin facturación separada" },
            { label: "Control de plagas", value: "Incluido", note: "Servicio comunitario" },
            { label: "Electricidad", value: "Residente", note: "El residente abre su cuenta" },
          ],
        },
        {
          title: "Complementos Opcionales",
          subtitle: "Opcionales",
          items: [
            { label: "Parqueo reservado", value: "No ofrecido", note: "Solo parqueo abierto" },
            { label: "Parqueo cubierto", value: "No ofrecido", note: "—" },
            { label: "Renta de garaje", value: "No ofrecido", note: "—" },
            { label: "Bodega", value: "Llamar oficina", note: "Disponibilidad varía" },
            { label: "Renta mensual de mascota", value: "$0", note: "Sin renta mensual de mascota" },
          ],
        },
        {
          title: "Cargos Situacionales",
          subtitle: "Solo si aplica",
          items: [
            { label: "Cargo por renta tardía", value: "Llamar oficina", note: "Según contrato" },
            { label: "NSF / pago devuelto", value: "Llamar oficina", note: "Según contrato" },
            { label: "Cargo por romper contrato", value: "Llamar oficina", note: "Según contrato" },
            { label: "Cerradura / llave perdida", value: "Llamar oficina", note: "Según contrato" },
          ],
        },
      ],
      disclaimer:
        "Todos los cargos están sujetos a cambios. Confirma precios, depósitos, tarifas y ofertas actuales con la oficina antes de aplicar.",
    },
    amenities: {
      eyebrow: "Amenidades",
      title: "Dentro de tu apartamento y en la comunidad.",
      intro:
        "Lo que encontrarás dentro de cada apartamento — y en toda la comunidad cerrada de 268 unidades en Crofton Place.",
      apartmentTitle: "Características del Apartamento",
      communityTitle: "Características de la Comunidad",
      apartment: [
        "Estufa y horno eléctricos",
        "Despensa en la cocina",
        "Refrigerador incluido",
        "Baño con tina-regadera",
        "Aire acondicionado y calefacción central",
        "Alfombra en recámaras, loseta en áreas húmedas",
        "Mini persianas en todas las ventanas",
        "Listo para cable e internet",
        "Distribuciones de 1, 2 y 3 recámaras",
        "Opciones en planta baja y primer piso",
      ],
      community: [
        "Piscina",
        "Comunidad cerrada con acceso controlado",
        "Mantenimiento de emergencia 24 horas",
        "Personal bilingüe (Inglés / Español)",
        "Estacionamiento en sitio incluido",
        "Visitas sin cita en la oficina",
        "Cerca de escuelas y supermercados",
        "Fácil acceso a I-69, Hardy Toll Road y Beltway 8",
        "Rutas de autobús METRO cercanas",
        "Se aceptan vales Sección 8",
      ],
      note: "Algunas características pueden variar por unidad. Confirma los detalles con la oficina antes de aplicar.",
    },
    gallery: { eyebrow: "Galería", title: "Fotos reales de Crofton Place.", intro: "Fotos de exterior, piscina, cocina, sala, recámara, baño, pasillo y modelos ayudan a ver la comunidad antes de agendar un tour.", label: "Galería de Crofton Place" },
    features: {
      eyebrow: "Detalles del Apartamento",
      title: "Revisa lo que más importa.",
      intro: "Tarjetas rápidas explican habitaciones, distribución, parqueo, ubicación y apoyo de mudanza sin buscar en todo el sitio.",
      cards: [
        { title: "Tres Planos", desc: "La Acogedora, El Espacio Familiar y El Hogar Amplio — distribuciones de 1, 2 y 3 recámaras." },
        { title: "Oferta de Mudanza", desc: "$600 de descuento en el primer mes para solicitantes calificados con historial limpio." },
        { title: "Oficina Bilingüe", desc: "Personal en inglés/español para guiarte en precios, aplicación y mudanza." },
        { title: "Ubicación en Houston", desc: "Cerca de escuelas, restaurantes, supermercados, parques, I-69, Hardy Toll Road y Beltway 8." },
      ],
    },
    leasingFlow: {
      eyebrow: "Proceso de Renta",
      title: "Desde explorar hasta mudarte, cada paso es claro.",
      steps: [
        { title: "Explora", description: "Revisa fotos, amenidades, vecindario y los tres planos disponibles." },
        { title: "Llama o Visita", description: "Pasa durante horario de oficina o llama al 713-633-8200 para confirmar." },
        { title: "Visita la Propiedad", description: "Visitas sin cita — ve el apartamento en persona y pregunta opciones." },
        { title: "Aplica en Persona", description: "Entrega documentos en la oficina (actualmente solo en persona)." },
      ],
      nearby: ["Escuelas", "Supermercados", "Restaurantes", "Parques", "I-69 y Beltway 8", "Houston TX 77016"],
    },
    requirements: {
      eyebrow: "Requisitos de Renta",
      title: "Documentos claros. Verificación honesta.",
      intro:
        "Para ayudarte a prepararte, aquí está exactamente lo que revisamos durante el proceso. La aprobación final depende de verificación y disponibilidad.",
      bullets: [
        { label: "Puntaje de crédito", value: "580 – 669" },
        { label: "Ingreso mínimo", value: "2.5 × renta mensual" },
        { label: "Historial de desalojos", value: "Sin desalojos previos" },
        { label: "Antecedentes penales", value: "Sin felonías" },
        { label: "Cosignatario / garante", value: "No se acepta" },
        { label: "Seguro de renta", value: "Recomendado (no requerido)" },
        { label: "Canal de aplicación", value: "En persona en la oficina" },
      ],
      docsTitle: "Documentos requeridos para aplicación y mudanza",
      docs: [
        "Identificación oficial con foto",
        "Tarjeta de Seguro Social o ITIN",
        "Últimos 2 meses de talones de pago",
        "Carta de oferta (si nuevo empleo)",
        "Últimos 2 meses de estados de cuenta",
        "Declaración de impuestos más reciente (si independiente)",
        "Registros de vacunación de mascota (si aplica con mascota)",
      ],
      specialLabel: "Oferta de Mudanza",
      specialTitle: "$600 Primer Mes Si Califica",
      call: "Llamar Hoy",
    },
    petParking: {
      eyebrow: "Mascotas, Autos y Parqueo",
      title: "Política de mascotas y vehículos.",
      intro:
        "Crofton Place es una comunidad amigable con perros con reglas claras y honestas para que sepas exactamente qué esperar antes de aplicar.",
      pet: {
        title: "Política de Mascotas",
        summary:
          "Bienvenidos solo perros. Hasta 1 perro por apartamento, límite de peso de 5 lbs. Puede requerirse carta del veterinario para confirmar raza, peso y vacunas.",
        rules: [
          { label: "Tipo de mascota", value: "Solo perros" },
          { label: "Máximo de mascotas", value: "1 por apartamento" },
          { label: "Límite de peso", value: "5 lbs" },
          { label: "Tarifa de mascota", value: "$350 (una vez, no reembolsable)" },
          { label: "Depósito de mascota", value: "$350 (reembolsable)" },
          { label: "Renta mensual de mascota", value: "$0" },
        ],
        breedsTitle: "Razas restringidas",
        breedsIntro:
          "Las siguientes razas (y cualquier mezcla) no se aceptan. Puede requerirse carta de veterinario certificado como prueba de raza, peso y vacunas.",
        breeds: restrictedBreeds,
      },
      parking: {
        title: "Autos y Parqueo",
        summary:
          "Estacionamiento abierto en superficie con 1 – 2 espacios por apartamento. No se ofrece parqueo reservado o cubierto actualmente.",
        rules: [
          { label: "Tipo de parqueo", value: "Estacionamiento abierto" },
          { label: "Espacios por apartamento", value: "1 – 2" },
          { label: "Parqueo reservado", value: "No ofrecido" },
          { label: "Parqueo de motocicleta", value: "Permitido en espacios regulares" },
          { label: "Estaciones de carga EV", value: "No disponibles actualmente" },
          { label: "Parqueo de visitantes", value: "Corto plazo, por orden de llegada" },
        ],
        guestNote:
          "El parqueo de visitantes es solo para visitas cortas. El parqueo no autorizado o de largo plazo puede resultar en remolque a costo del dueño del vehículo.",
      },
    },
    neighborhood: {
      eyebrow: "Beneficios del Vecindario",
      title: "Vive cerca de todo lo que ofrece Houston 77016.",
      intro:
        "Crofton Place está rodeado de restaurantes familiares, compras importantes, escuelas, hospitales, parques y fácil acceso a autopistas — todo lo necesario para la vida diaria en Houston.",
      tabs: [
        {
          id: "dining",
          label: "Restaurantes",
          summary: "Restaurantes familiares, soul food, mariscos Cajún y favoritos chinos a menos de 20 minutos.",
          items: [
            { name: "Timmy Chan's", note: "Comida americana / china", distance: "5 – 7 min en auto" },
            { name: "Cooking Girl", note: "Cocina china / Szechuan — fideos, dumplings, picante", distance: "7 – 10 min en auto" },
            { name: "Helen T's Soul Food Cafe", note: "Soul food — comida casera, pollo frito", distance: "8 – 12 min en auto" },
            { name: "Mama Jo's Kitchen", note: "Cocina Cajún / mariscos y sureña", distance: "10 – 12 min en auto" },
            { name: "Pappadeaux Seafood Kitchen", note: "Restaurante Cajún / mariscos", distance: "12 – 18 min en auto" },
          ],
        },
        {
          id: "shopping",
          label: "Compras",
          summary: "Esenciales diarios, supermercados y destinos de compras de fin de semana, incluyendo The Galleria.",
          items: [
            { name: "Northline Commons", note: "Centro comercial principal", distance: "A minutos" },
            { name: "Walmart Supercenter", note: "Supermercado y artículos del hogar", distance: "A minutos" },
            { name: "Fiesta Mart", note: "Supermercado internacional", distance: "A minutos" },
            { name: "The Galleria", note: "Principal centro de compras de Houston", distance: "Corta distancia en auto" },
          ],
        },
        {
          id: "schools",
          label: "Escuelas",
          summary: "Opciones públicas, charter, college comunitario y universidad cerca.",
          items: [
            { name: "Shadydale Elementary", note: "Primaria pública Houston ISD", distance: "Cercana" },
            { name: "Kashmere High School", note: "Preparatoria pública Houston ISD", distance: "Cercana" },
            { name: "Escuelas KIPP", note: "Red de escuelas charter públicas", distance: "Varios campus cercanos" },
            { name: "Houston Community College", note: "Campus de college comunitario", distance: "Corta distancia" },
            { name: "University of Houston", note: "Universidad pública principal", distance: "Área de Houston" },
          ],
        },
        {
          id: "health",
          label: "Hospitales",
          summary: "Sistemas hospitalarios, atención urgente y farmacias 24 horas en cercanía.",
          items: [
            { name: "HCA Houston Healthcare Northeast", note: "Hospital de servicio completo", distance: "Cercano" },
            { name: "Legacy Community Health", note: "Clínica comunitaria", distance: "Cercana" },
            { name: "Walgreens", note: "Farmacia", distance: "Varias ubicaciones cercanas" },
            { name: "CVS Pharmacy", note: "Farmacia", distance: "Varias ubicaciones cercanas" },
          ],
        },
        {
          id: "parks",
          label: "Parques",
          summary: "Senderos, canchas y recreación al aire libre para toda la familia.",
          items: [
            { name: "Tidwell Park", note: "Parque local", distance: "Cercano" },
            { name: "Gene Green Park", note: "Canchas y senderos", distance: "Corta distancia" },
            { name: "Hartman Park", note: "Parque vecinal", distance: "Cercano" },
            { name: "Sheldon Lake State Park", note: "Parque estatal y centro natural", distance: "Corta distancia" },
          ],
        },
        {
          id: "employers",
          label: "Empleadores",
          summary: "Logística, salud, educación y centros de empleo en retail a un trayecto razonable.",
          items: [
            { name: "Amazon Fulfillment Centers", note: "Logística / almacén", distance: "Área de Houston" },
            { name: "HCA Houston Healthcare Northeast", note: "Sistema hospitalario", distance: "Cercano" },
            { name: "Houston ISD", note: "Empleo en distrito escolar", distance: "Área de Houston" },
            { name: "Northline Commons", note: "Centro de empleo en retail", distance: "A minutos" },
          ],
        },
        {
          id: "transit",
          label: "Transporte",
          summary: "Autobús, centros de tránsito y tres conexiones principales para moverse en Houston.",
          items: [
            { name: "Rutas de Autobús METRO", note: "Servicio público de autobús", distance: "Paradas cercanas" },
            { name: "I-69 / US-59", note: "Autopista interestatal", distance: "Acceso rápido" },
            { name: "Hardy Toll Road", note: "Carretera de peaje", distance: "Acceso rápido" },
            { name: "Beltway 8", note: "Sam Houston Tollway", distance: "Acceso rápido" },
          ],
        },
      ],
    },
    officeHours: {
      eyebrow: "Visítanos",
      title: "Horario de oficina, visitas sin cita y emergencias.",
      intro:
        "Pasa por la oficina durante horario regular — no se requiere cita. Personal bilingüe (inglés y español) listo para ayudar.",
      hours: officeHoursData.map(([day, open, close]) => ({
        day:
          day === "mon" ? "Lunes" :
          day === "tue" ? "Martes" :
          day === "wed" ? "Miércoles" :
          day === "thu" ? "Jueves" :
          day === "fri" ? "Viernes" :
          day === "sat" ? "Sábado" : "Domingo",
        open,
        close,
        closed: open === "closed",
      })),
      walkInsLabel: "Sin cita previa",
      walkInsBody: "No se requiere cita durante horario de oficina. Oficina bilingüe (Inglés / Español).",
      emergencyLabel: "Mantenimiento de emergencia fuera de horario",
      emergencyPhone: "713-633-8200",
      languagesLabel: "Idiomas",
      languages: ["Inglés", "Español"],
      directionsLabel: "Obtener direcciones",
    },
    faq: {
      eyebrow: "Preguntas",
      title: "Preguntas frecuentes de renta.",
      items: [
        {
          q: "¿Qué planos ofrecen?",
          a: "Tres distribuciones: La Acogedora (1 rec / 1 baño / 646 SF), El Espacio Familiar (2 rec / 1 baño / 875 SF) y El Hogar Amplio (3 rec / 2 baños / 1076 SF).",
        },
        {
          q: "¿Cuál es el precio inicial?",
          a: "Llama hoy al 713-633-8200 para los precios más actuales y ofertas vigentes.",
        },
        {
          q: "¿Cuál es la oferta de mudanza?",
          a: "Solicitantes calificados con historial limpio reciben $600 de descuento en el primer mes. Además no hay depósito de seguridad, y hay recompensa por referidos de $150 (1 rec) o $200 (2/3 rec).",
        },
        {
          q: "¿Es una comunidad pet-friendly?",
          a: "Sí — solo perros, máximo 1 por apartamento, límite de peso 5 lbs. Tarifa única de mascota $350 y depósito reembolsable $350, sin renta mensual de mascota.",
        },
        {
          q: "¿Incluye estacionamiento?",
          a: "Sí — 1 a 2 espacios abiertos por apartamento. Motocicletas en espacios regulares. Sin parqueo reservado ni EV por ahora.",
        },
        {
          q: "¿Qué servicios están incluidos?",
          a: "Agua, basura y gas están incluidos con cada apartamento. El residente paga su electricidad.",
        },
        {
          q: "¿Cuál es la tarifa y proceso de aplicación?",
          a: "Tarifa de aplicación: $50 por adulto. Las aplicaciones se reciben en persona en la oficina y se evalúan por crédito (580 – 669), ingreso (2.5× renta), historial e antecedentes.",
        },
        {
          q: "¿Qué plazos de contrato ofrecen?",
          a: "El plazo estándar es de 6 meses.",
        },
        {
          q: "¿Aceptan Sección 8 / vales de vivienda?",
          a: "Sí — se aceptan vales Sección 8.",
        },
        {
          q: "¿La comunidad es cerrada?",
          a: "Sí — Crofton Place es una comunidad cerrada con acceso controlado y mantenimiento de emergencia 24 horas.",
        },
        {
          q: "¿Incluye lavadora y secadora?",
          a: "No — lavadora y secadora no están incluidas en las unidades.",
        },
        {
          q: "¿Qué tan pronto puedo mudarme tras aprobación?",
          a: "Lo más pronto posible — llama a la oficina para confirmar disponibilidad del plano deseado.",
        },
        {
          q: "¿Hablan español?",
          a: "Sí — nuestro personal es totalmente bilingüe en inglés y español. Todo el sitio web también está disponible en español mediante el selector de idioma.",
        },
      ],
    },
    resident: {
      eyebrow: "Soporte de Aplicantes y Residentes",
      title: "Acciones rápidas antes, durante y después de la mudanza.",
      intro:
        "Sin rodeos — usa las acciones abajo para iniciar la conversación de renta, preguntar por documentos, confirmar precios o solicitar visita.",
      actions: [
        "Iniciar conversación de renta",
        "Preguntar por documentos",
        "Confirmar precios y especiales",
        "Solicitar visita sin cita",
      ],
      cta1: "Llamar Oficina",
      cta2: "Enviar Correo",
    },
    testimonials: {
      eyebrow: "Lo Que Dicen Residentes",
      title: "Historias de nuestra comunidad.",
      intro:
        "Estamos recopilando testimonios frescos de residentes actuales. Mientras tanto, los residentes nos elogian más a menudo por la limpieza mejorada y los cambios positivos visibles en toda la propiedad.",
      placeholder:
        "Testimonios de residentes próximamente — llama a la oficina para escuchar directamente de residentes actuales sobre su experiencia en Crofton Place.",
      cta: "Comparte tu experiencia",
    },
    location: {
      eyebrow: "Ubicación",
      title: "Encuéntranos en el norte de Houston.",
      intro:
        "Usa el mapa para ver la dirección y abrir direcciones antes de visitar Crofton Place Apartments.",
      address: "9555 Crofton St\nHouston, TX 77016",
      text: "Acceso conveniente a escuelas, supermercados, restaurantes, parques y autopistas principales (I-69, Hardy Toll Road, Beltway 8) para la vida diaria.",
      openMap: "Abrir Google Maps",
      call: "Llamar Oficina",
    },
    cta: {
      eyebrow: "¿Listo para rentar?",
      title: "Agenda tu visita a Crofton Place hoy.",
      intro:
        "Llama hoy para confirmar disponibilidad, preguntar por el especial de $600 del primer mes para solicitantes calificados y agendar visita — visitas sin cita durante horario de oficina.",
      callLabel: "Llamar",
      emailLabel: "Correo",
      addressLabel: "Dirección",
      callNow: "Llamar Ahora",
      sendEmail: "Enviar Correo",
    },
    footer: {
      text:
        "Tu nuevo hogar te espera en Crofton Place Apartments — una comunidad tipo jardín de 268 unidades en el norte de Houston con rentas accesibles, agua/basura/gas incluidos y asistencia bilingüe.",
      groups: {
        Explorar: [
          ["Planos", "#floor-plans"],
          ["Costos", "#fees"],
          ["Amenidades", "#amenities"],
          ["Galería", "#gallery"],
        ],
        Renta: [
          ["Requisitos", "#requirements"],
          ["Mascotas y Parqueo", "#pet-parking"],
          ["Vecindario", "#neighborhood"],
          ["Preguntas", "#faq"],
        ],
        Visítanos: [
          ["Horario", "#location"],
          ["9555 Crofton St", "https://www.google.com/maps?q=9555%20Crofton%20St,%20Houston,%20TX%2077016"],
          ["Llamar Oficina", "tel:7136338200"],
          ["Contacto", "#contact"],
        ],
      },
      rights: "© 2026 Crofton Place Apartments. Todos los derechos reservados.",
      emailUs: "Enviar Correo",
    },
  },
} as const;

export type SiteContent = (typeof siteContent)[Language];
