# Crofton Place Apartments — Questionnaire Integration

Delivered **June 24, 2026** by InverGo Design.
Built on Next.js 15 + React 19 + GSAP + Tailwind, fully bilingual EN / ES.

This document maps every answer from Nina's filled-out questionnaire to where it
now lives on the live site. **Single source of truth:** `lib/siteContent.ts`.
Change any number, name, or phrase in that one file and the entire site updates.

---

## Section 1 — Property Basics ✅

| Question | Answer | Lives in |
|---|---|---|
| Property name | Crofton Place Apartments | Footer, Navbar brand, Hero, Page title |
| Tagline EN | Welcome Home to Crofton Place Apartments. | Hero (gold italic line), menu note |
| Tagline ES | Tu nuevo hogar te espera en Crofton Place Apartments. | Hero ES, menu note ES, footer ES |
| Address | 9555 Crofton St, Houston TX 77016 | Footer, CTA cards, ShowcaseSection, OfficeHoursSection map |
| Phone | 713-633-8200 | Marquee, Hero CTA, every Call button, emergency strip |
| Email | NINACROFTONPLACE@GMAIL.COM | Footer, CTA, Resident portal |
| Property type | Garden-style / ground + 1 | About section, cinematic copy |
| Total units | 268 | About stat, Amenities intro, Footer copy |

## Section 2 — About / Your Story ✅

Pulled verbatim into `content.about.text`:
> "Welcome to Crofton Place Apartments! Located in Houston, our community
> offers affordable apartment homes in a convenient location close to shopping,
> schools, public transportation, and major roadways. We are committed to
> creating a clean, comfortable, and welcoming environment for all residents."

USP rendered as the "Why we're different" pillar:
> "Crofton Place Apartments combines affordability, convenience, and a
> commitment to exceptional resident service — making it a place you'll be
> proud to call home."

- Ideal resident: Families → reflected in tone of copy across all sections
- 3 brand words: **Feel Like Home · Comfort · Welcome** → exposed in
  `content.about.threeWords`
- Compliments (cleanliness, positive changes) → surfaced in
  `content.testimonials.intro`

## Section 4 — Specials ✅

`content.specials` block + Marquee banner:

- **$600 first month if you qualify** (clean rental history required)
- **$0 security deposit**
- **Referral: $150 (1 BR) / $200 (2 or 3 BR)**
- Banner is monthly/seasonal — single edit in `siteContent.ts` updates all 7
  marquee strings.

## Section 5 — Floor Plans ✅

Three plans live in the `floorPlans` array with friendly names from Nina:

| Code | Friendly EN | Friendly ES | Beds/Baths | SF | Lease | Included |
|---|---|---|---|---|---|---|
| Model 1 | **The Cozy One** | La Acogedora | 1 BR / 1 BA | 646 SF | 6-month | Water, trash & gas |
| Model 2 | **The Family Space** | El Espacio Familiar | 2 BR / 1 BA | 875 SF | 6-month | Water, trash & gas |
| Model 3 | **The Spacious Home** | El Hogar Amplio | 3 BR / 2 BA | 1076 SF | 6-month | Water, trash & gas |

Each card now shows: friendly name, beds/baths, description, lease chip,
utilities-included chip, highlights, and "Call for availability" (per Nina's
5.4 preference — call-only display).

3D models and graphic plans unchanged (Nina chose "keep current" in 5.3).

## Section 6 — Interior Features ✅

Apartment Features in `content.amenities.apartment` — checked items from 6.1:
- Electric stove & oven
- Pantry storage in kitchen
- Tub-shower combo bathroom
- Central air conditioning & heating
- Refrigerator, mini-blinds, cable/internet ready, 1/2/3 BR layouts

## Section 7 — Community Amenities ✅

Community Features in `content.amenities.community` — checked items from 7.1:
- Swimming pool
- Gated / controlled access community
- 24-hour emergency maintenance
- Bilingual office staff (English / Spanish)
- Plus: on-site parking, walk-ins, Section 8 accepted, I-69 / Hardy / Beltway 8

## Section 10 — Pet Policy ✅

`content.petParking.pet` card — dark navy with gold accent. All numbers exact:

- **Pet type:** Dogs only
- **Maximum pets:** 1 per apartment
- **Weight limit:** 5 lbs
- **Pet fee:** $350 (one-time, non-refundable)
- **Pet deposit:** $350 (refundable)
- **Monthly pet rent:** $0

**Restricted breeds (collapsible chip list — 14 breeds):**
Akita · Alaskan Malamute · American Bull Dog · American Pit Bull Terrier ·
Bullmastiff · Bull Terrier · Chinese Shar-Pei · Dalmatian · Doberman Pinscher ·
German Shepherd · Pit Bull · Rottweiler · Siberian Husky · Chow Chow

Includes the "any mix thereof / vet letter may be required" caveat.

## Section 11 — Cars & Parking ✅

`content.petParking.parking` card — light cream with rules:

- **Parking type:** Open surface lot
- **Spaces per apartment:** 1 – 2
- **Reserved parking:** Not offered
- **Motorcycle parking:** Allowed in regular spaces
- **EV charging:** Not currently available
- **Guest parking:** Short-term, first-come, first-served

Guest parking tow notice included verbatim from 11.7.

## Section 12 — Neighborhood (7 tabbed categories) ✅

`content.neighborhood.tabs` — tabbed UI showing all 7 categories from 12.1–12.7:

### 🍴 Dining (5 restaurants with cuisine + drive time)
- Timmy Chan's — American/Chinese — 5–7 min
- Cooking Girl — Chinese/Szechuan — 7–10 min
- Helen T's Soul Food Cafe — Soul food — 8–12 min
- Mama Jo's Kitchen — Cajun/seafood — 10–12 min
- Pappadeaux Seafood Kitchen — Cajun/seafood — 12–18 min

### 🛍️ Shopping
Northline Commons · Walmart Supercenter · Fiesta Mart · The Galleria

### 🎓 Schools
Shadydale Elementary · Kashmere High School · KIPP Schools · Houston Community College · University of Houston

### 🏥 Hospitals & Medical
HCA Houston Healthcare Northeast · Legacy Community Health · Walgreens · CVS Pharmacy

### 🌳 Parks
Tidwell Park · Gene Green Park · Hartman Park · Sheldon Lake State Park

### 💼 Major Employers
Amazon Fulfillment Centers · HCA Houston Healthcare NE · Houston ISD · Northline Commons

### 🚌 Transit & Highways
METRO Bus Routes · I-69 / US-59 · Hardy Toll Road · Beltway 8

## Section 13 — Fees (4 groups, real dollar amounts) ✅

`content.fees.groups` — 4 cards on dark navy panel with color-coded values:

**Move-In Basics** (one-time)
- Application fee — **$50** (per adult)
- Administration fee — **$350**
- Security deposit — **$0**
- Pet fee — **$350** (non-refundable)
- Pet deposit — **$350** (refundable)

**Monthly Essentials** (included with rent — green styling)
- Water — Included
- Trash service — Included
- Gas — Included
- Pest control — Included
- Electricity — Resident

**Personalized Add-Ons** (optional)
- Reserved / Covered / Garage — Not offered
- Storage — Call office
- Monthly pet rent — $0

**Situational Fees** (only if applicable)
- Late rent / NSF / Lease break / Lockout — Call office (per lease agreement)

## Section 14 — Application Requirements ✅

`content.requirements.bullets` — 7 label/value cards:

- Credit score: **580 – 669**
- Minimum income: **2.5 × monthly rent**
- Eviction history: No prior evictions
- Criminal background: No felonies
- Co-signer / guarantor: Not accepted
- Renters insurance: Recommended (not required)
- Application channel: In person at leasing office

`content.requirements.docs` — full doc list:

1. Valid government-issued photo ID
2. Social Security card or ITIN
3. Last 2 months of pay stubs
4. Offer letter (if new job)
5. Last 2 months of bank statements
6. Most recent tax return (if self-employed)
7. Pet vaccination records (if applying with a pet)

## Section 15 — Office Hours ✅

New **OfficeHoursSection.tsx** (id=`location`) — replaces old generic showcase.
Renders:

| Day | Hours |
|---|---|
| Monday – Friday | 8:30 AM – 5:30 PM |
| Saturday | 9:00 AM – 1:00 PM |
| Sunday | Closed |

- **Walk-ins welcome** card (no appointment needed)
- **After-hours emergency:** 713-633-8200
- **Languages:** English · Spanish (chips)
- Embedded Google Maps with property address

## Section 16 — Team ✅ skipped

Nina chose "No — skip this section" so no Team section rendered.

## Section 17 — FAQ (13 Q&A) ✅

All 13 questions from 18.1 – 18.13 answered using Nina's exact answers:
- Floor plans (named: The Cozy One / Family Space / Spacious Home)
- Pricing — call for current pricing
- Move-in special — $600 + referrals + $0 deposit
- Pet policy — dogs only, 1 max, 5 lb, $350/$350/$0
- Parking included
- Utilities — water/trash/gas included, electricity is resident
- App process — $50 per adult, in-person
- Lease term — 6 months
- **Section 8 housing vouchers accepted: YES**
- Gated community: YES
- Washer/dryer included: NO
- Move-in timing: ASAP
- Spanish spoken: YES

## Section 18 — Testimonials ✅

`content.testimonials` — placeholder section ready (per "Not yet — I'll collect
some this month"). When Nina sends testimonials, just edit the array. Compliment
about cleanliness/positive changes is surfaced in intro copy.

## Section 21 — Spanish ✅

- Language loader splash with EN / ES choice (pre-existing)
- Full parallel Spanish translation across **every** section
- Pricing in USD only (per 21.3)
- Spanish tagline rendered in Hero: "Tu nuevo hogar te espera en Crofton Place Apartments."

## Section 22 — Logo ✅

- Large logo size confirmed in Navbar (h-14 / h-16 with gold ring + ivory plate)
- Palette unchanged (navy / gold / ivory / cream / sage)
- Logo redesign — note: original SVG/AI not provided, currently uses cleaned PNG

---

## File Map for future edits

| Want to update | Edit |
|---|---|
| Any text, phone, price, breed | `lib/siteContent.ts` (single file) |
| Hours | `siteContent.ts` → `officeHoursData` constant at top |
| Floor plans | `siteContent.ts` → `floorPlans` constant at top |
| Restricted breeds | `siteContent.ts` → `restrictedBreeds` constant |
| Add testimonials | `siteContent.ts` → `testimonials` block (add `items: [{...}]`) |
| Marquee banner copy | `siteContent.ts` → `en.marquee` and `es.marquee` arrays |

## Build status

- ✅ `npx tsc --noEmit` — 0 errors
- ✅ `npx next build` — clean production build
- ✅ Route `/` — 125 kB, First Load JS 228 kB
- ✅ All 5 static pages generated in 18.7s

## Deploy notes

```bash
npm install
npm run build
npm run start    # or: deploy `.next` + `public` to your host
```

Static export option also available (everything is client-side).
