# Popup Loader + Slideshow Background + Scroll-Only Menu

This update covers what you asked for in the two screenshots:

## 1. Loader is now a blocking popup with a slideshow background

`LanguageLoader.tsx` + `globals.css`

- The loader is fixed at `z-[140]` and `aria-modal`, so the site
  underneath stays locked until the user picks a language.
- The body's `overflow` is set to `hidden` while the popup is visible,
  so users can't scroll the page through it.
- The background is a **4-image looping slideshow** filling the full
  viewport — `crofton-slideshow-8k-1.jpg`, `-3.jpg`, `-5.jpg`, `-7.jpg`,
  staggered with `animationDelay` of 0s / 6s / 12s / 18s on a 24-second
  loop, so all four cycle smoothly and repeat forever.
- New `.loader-bg-slide` keyframes in `globals.css` handle the fade +
  subtle zoom for each slide. Reduced-motion users get just the first
  frame statically.
- Over the slideshow there's a navy tint + radial gold accent + bottom
  vignette so the popup card stays perfectly readable.

## 2. Logo is properly fitted in a circle

- The popup logo container is now a true `aspect-square` `rounded-full`
  with a 3px gold border and `overflow-hidden`. The `<Image>` uses
  `object-cover` with `scale-110` so the circular design fills the
  circular frame edge-to-edge — no whitespace, no clipping.
- Same fix applied to the navbar logo pill and the small spinner-logo
  in the mid-session switch overlay.

## 3. Navbar sits above the popup

- Navbar stays at `z-[150]`, loader at `z-[140]`, so the glass navbar
  floats on top of the slideshow during language selection.
- Clicking EN / ES in the navbar on first visit now calls
  `chooseLanguage()` (commits + dismisses the popup directly). Mid-
  session clicks still go through `requestLanguage()` and trigger the
  smooth switch overlay.

## 4. Off-canvas menu — only the menu list scrolls

`OffCanvasMenu.tsx`

This was the biggest layout change. Before, the entire middle section
had `overflow-y-auto`, so the whole screen scrolled and the right-side
image scrolled away with it (which is what you saw in the second
screenshot).

Now:

- The middle area is a CSS Grid: `grid-cols-[1fr_44%]` on `lg:` and up,
  with `overflow-hidden` and `min-h-0` on the grid container.
- The **left column** is the only scrollable element — a single
  `overflow-y-auto` div with `overscroll-behavior: contain`,
  `scrollbar-hide`, and `[perspective:600px]` for the 3D entry
  animation.
- The **right column** is `self-center` inside the grid, so the image
  stays vertically centered and does **not** move when the user scrolls
  the menu.
- A scroll listener on the left list uses `getBoundingClientRect()` on
  each link to find whichever menu item is closest to the vertical
  center of the visible scroll area. That item's index becomes the
  `activeIndex`, which drives:
  - the right-side image (cross-fade between the 10 menu images),
  - the gold highlight on the active link and its number,
  - the gold underline that extends to ~120px.
- Hovering a link still updates the right image instantly (mouse
  takes priority over scroll position).
- A short scale animation runs on the right image whenever
  `activeIndex` changes, so the swap feels intentional.
- The scroll position resets to the top each time the menu opens.

## 5. Mobile polish carries over

- Navbar EN/ES pill still visible on mobile (`sm:` was removed earlier).
- Marquee uses `.safe-bottom` for iOS notch.
- Loader's typography and paddings scale down cleanly on small screens.

## Files changed
- `components/LanguageLoader.tsx`   (full slideshow + popup + locked scroll)
- `components/OffCanvasMenu.tsx`    (grid layout, scroll-only-left, scroll-tracked active item)
- `components/Navbar.tsx`           (first-visit vs mid-session language API + logo scale tweak)
- `app/globals.css`                 (`loader-bg-slide` keyframes + reduced-motion guard)

Verified clean with `npx tsc --noEmit` and `npx next build` (5/5 pages
generated, zero errors).

## Run
```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # production
```
