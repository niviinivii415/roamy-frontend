# Frontend Changelog

Record meaningful changes so another developer or AI agent can
understand what changed and why.

## Format rules

- Add a new entry for each meaningful task or logical group of changes.
- Use the actual date (`YYYY-MM-DD`).
- Describe user-visible behavior, not just vague statements such as "updated frontend".
- Include important file paths.
- State whether verification passed, failed, or was not run.
- Do not rewrite or delete historical entries; add a new entry instead.
- Do not record every trivial formatting change unless it matters to the project.

------------------------------------------------------------------------

## [2026-11-21] — Login button + Travel Assistant (replaced Plan Your Trip & floating FABs)

### Added
- `src/components/common/LoginModal.jsx`: Glass-style login modal rendered via portal.
  - Three views: Login, Sign Up, Reset Password (UI only — does not authenticate).
  - Valid submit shows: "Login isn't connected yet. This is a preview of the interface."
  - Focus trap, scroll lock (body fixed), Escape/backdrop/route-change close, focus return.
  - Glass tokens reused from navbar. WCAG AA fields with visible labels, autocomplete, inline errors.
  - Mobile: near-full-width card, 16px inputs, dvh for keyboard clearance.
- `src/components/common/TravelAssistant.jsx`: Unified travel assistant, replaces ChatWidget + WhatsAppButton.
  - Rendered via portal to `document.body` (stays fixed through GSAP pin transforms).
  - **Circular button** (60px / 56px mobile): glass tokens, custom compass-globe-airplane SVG, notification dot (shown until first open).
  - **Chat window** (380px × 560px max, near-full-width on mobile): glass card, header with avatar + "Preview assistant" label, minimize + close.
  - **Guided preview mode**: 5 quick-reply chips (Explore destinations, Discover packages, Package details, Plan my trip, General enquiry) → real links to /explore, /packages, /contact.
  - Free-text: keyword matching → chip responses; unmatched → "I can't answer open questions yet."
  - Typing indicator (3 animated dots, shown only during pending reply).
  - **WhatsApp card** inside chat: "Prefer WhatsApp? Chat with our travel team." Uses existing `WHATSAPP_NUMBER` from `config/api.js` and `whatsappLink()` from `utils/helper.js`. Opens `wa.me/919999999999?text=...` in new tab.
  - **Minimize**: collapses to compact bar (preserves conversation). **Close**: resets conversation.
  - Open/close animation: fade + scale, 220–250ms, respects `prefers-reduced-motion`.
  - `prefers-reduced-transparency`: more opaque fills.
  - States: closed → open → minimized → open/closed. Conversation persists across route navigation.
  - z-index 100 (below login modal at 200, above navbar at 45).

### Changed
- `src/modules/navigation/FloatingHeroNav.jsx`: Replaced "Plan Your Trip" `<Link>` with glass Login `<button>`. Removed `ArrowUpRight` import, `Link` import. Added `LoginModal` import and state.
  - Login button: glass tokens, user-circle SVG icon, same height/shadow language as navbar.
  - Mobile (<768px): icon-only with `aria-label="Login"`, 44px target.
  - `aria-haspopup="dialog"`, `aria-expanded`.
- `src/layouts/MainLayout.jsx`: Removed `WhatsAppButton` and `ChatWidget` imports/mounts. Added `TravelAssistant`.
- `src/pages/About/About.jsx`: Changed "Plan Your Trip" CTA text to "Contact Us" (same `/contact` route).
- `src/modules/home-scene/HangingSkydiver.jsx`: Removed "PLAN YOUR TRIP pill" from comment.
- `src/styles/global.css`:
  - Removed: `.fab`, `.fab.wa`, `.fab.chat`, `.chat-window`, `.chat-messages`, `.bubble` (old floating buttons).
  - Removed: `.glass-plan-btn`, `.glass-plan-icon` and all responsive variants (Plan Your Trip).
  - Added: `.glass-login-btn` with glass tokens, hover lift + glow, focus-visible, tablet/mobile responsive.
  - Added: `.ta-circle-btn` hover/focus, `.ta-typing-dot` animation, `.ta-anim-enter/exit` keyframes, `.ta-minimized-bar`, `prefers-reduced-transparency`, dvh fallback.

### Removed
- "Plan Your Trip" button from navbar (all sizes) and About page CTA text.
- Old `<WhatsAppButton />` and `<ChatWidget />` from MainLayout (components left on disk per no-move rule).
- `.glass-plan-btn`, `.glass-plan-icon`, `.fab`, `.fab.wa`, `.fab.chat`, `.chat-window`, `.chat-messages`, `.bubble` CSS.

### Notes
- `ChatWidget.jsx` and `WhatsAppButton.jsx` remain on disk but are no longer imported. Left per "do not rename or move files" rule.
- Chat mode: **Guided preview** — no backend AI endpoint is called. The existing `ai.service.js` (`POST /api/v1/ai/chat`) is NOT connected because it requires a running backend. To enable real AI, connect the `chat()` service in TravelAssistant's send handler with loading/error states. The UI is ready for it.
- Login authentication is NOT implemented. The modal is UI-only preview.
- WhatsApp number source: `VITE_WHATSAPP_NUMBER` from `.env` / `.env.example` → `config/api.js:11` → value `919999999999`.
- z-index map: Login modal 200, Travel assistant 100, Navbar 45, Skydiver 35.

### Files affected
- `frontend/src/components/common/LoginModal.jsx` (new)
- `frontend/src/components/common/TravelAssistant.jsx` (new)
- `frontend/src/modules/navigation/FloatingHeroNav.jsx` (rewritten)
- `frontend/src/layouts/MainLayout.jsx` (modified)
- `frontend/src/pages/About/About.jsx` (modified)
- `frontend/src/modules/home-scene/HangingSkydiver.jsx` (comment fix)
- `frontend/src/styles/global.css` (modified)
- `frontend/frontendkb/CHANGELOG.md` (this file)

### Verification
- Production build (`npm.cmd run build`): ✓ 2297 modules, built in 8.94s, 0 errors.
  - `dist/assets/index-CQuNbdKt.css` — 148.85 kB
  - `dist/assets/index-CgXEkise.js` — 1,630.66 kB (chunk size warning only)
- `git diff --stat HEAD`: 5 frontend files changed + 2 new files, 0 backend files.
- Grep for "Plan Your Trip": zero results in active code (only in dead `GlobalHeader.jsx`).
- Grep for `import.*ChatWidget` / `import.*WhatsAppButton`: zero active imports.
- Backend check: empty — ✓ zero backend files.

------------------------------------------------------------------------

## [2026-11-21] — Glassmorphism navbar redesign + dead-code cleanup

### Added
- `src/modules/navigation/FloatingHeroNav.jsx`: Complete rewrite → floating centred glassmorphism navbar.
  - 3-column grid layout (1fr auto 1fr) guaranteeing pixel-perfect centering regardless of button width.
  - Glass pill with 5 NavLink items (Home, Explore, Packages, About Us, Company → mapped to `/about`).
  - "Plan Your Trip" frosted button at far right, linked to `/contact`.
  - Mobile (<768px): "Menu ▾" compact pill with glass dropdown sheet, closes on Escape / outside click / navigation.
  - Hover: underline grows from centre (scaleX 0→1, 220ms). Active: subtle filled glass pill.
  - Focus-visible rings, aria-current="page", aria-expanded, aria-controls.
  - `prefers-reduced-motion`: removes movement, keeps colour transitions.
- `src/styles/global.css`: Glass navbar CSS — `:root` glass variables, `.glass-nav-pill`, `.glass-nav-links`, `.glass-nav-link`, `.glass-nav-mobile-btn`, `.glass-mobile-dropdown`, `.glass-mobile-link`, `.glass-plan-btn`, `.glass-plan-icon`, responsive breakpoints (tablet 768–1023, mobile <768), fallback for `@supports not (backdrop-filter)`.

### Changed
- `src/layouts/MainLayout.jsx`: Replaced `GlobalHeader` with `GlassNavbar`, rendered on ALL pages (including Home). Removed `isHome` conditional.
- `src/modules/home-scene/CloudHeroScene.jsx`: Removed `FloatingHeroNav` import and render, removed "Explore Now" `<Link>` CTA button, removed `onOpenMenu` prop. Signature simplified to `CloudHeroScene()`.
- `src/pages/Home/Home.jsx`: Removed `useState`, `menuOpen` state, `FullScreenMenu` import and render. `<CloudHeroScene />` rendered without props.
- `src/modules/home-sections/FinalCtaSection.jsx`: Removed "EXPLORE NOW" button (and ArrowUpRight import). Only "Plan Custom Trip" button remains.

### Removed
- Circular hamburger button and FullScreenMenu overlay from the Home page.
- "Explore Now" button from the hero AND FinalCtaSection.
- Dead CSS: `.btn-circle-hamburger`, `.fullscreen-menu-overlay`, `.roamy-nav-header`, `.roamy-nav-container`, `.roamy-nav-links`, `.roamy-nav-link`, `.roamy-nav-link.active::after` — all replaced by glass navbar styles.

### Notes
- `GlobalHeader.jsx` and `FullScreenMenu.jsx` are still on disk but no longer imported anywhere. Left in place per "do not rename or move files" rule.
- "Company" nav link maps to `/about` — `Company.jsx` exists but has no route in AppRoutes.jsx; About is the closest page.

### Files affected
- `frontend/src/layouts/MainLayout.jsx`
- `frontend/src/modules/home-scene/CloudHeroScene.jsx`
- `frontend/src/modules/home-scene/HangingSkydiver.jsx`
- `frontend/src/modules/navigation/FloatingHeroNav.jsx`
- `frontend/src/modules/home-sections/FinalCtaSection.jsx`
- `frontend/src/pages/Home/Home.jsx`
- `frontend/src/styles/global.css`
- `frontend/frontendkb/CHANGELOG.md` (this file)

### Verification
- Production build (`npm.cmd run build`): ✓ 2298 modules, built in 9.31s, 0 errors.
  - `dist/assets/index-Bje9BfJY.css` — 148.34 kB (shrunk from 149.96 kB — dead CSS removed)
  - `dist/assets/index-DyogUFr4.js` — 1,612.44 kB (chunk size warning only)
- `git diff --stat main`: 8 frontend files changed, 0 backend files.
- Grep for "EXPLORE NOW" / "Explore Now": only appears in a code comment in FinalCtaSection.jsx (line 3). Zero rendered instances.
- Backend check (`git diff --stat main -- backend/ server/ api/ database/ .env`): empty — ✓ zero backend files.

------------------------------------------------------------------------

## [2026-11-21] — Replaced hero background with real photorealistic cloud image (Layered Image Mode)

### Added
- `public/clouds/hero-clouds.jpg`: Real photographic sunlit cumulus cloud image (1024×571 px, 51 KB). Used as the hero background with parallax zoom animation.

### Changed
- `src/modules/home-scene/CloudHeroScene.jsx`: Complete rewrite from canvas+image-sequence to **Layered Image Mode** using the real cloud photo with GSAP ScrollTrigger parallax.
  - Removed all canvas rendering, procedural gradient fallback, elliptical cloud shapes, and "PLACEHOLDER" text.
  - Real `<img>` element with `fetchpriority="high"` for instant load — no blank, no gradient, no placeholder.
  - Scroll-scrubbed parallax: photo scales 1.08 → 1.7 with upward drift, simulating a camera push into the clouds.
  - Mist overlay rises from transparent → 0.85 → full cream (#FAF6EE) for cloud pass-through effect.
  - Bottom gradient scrim for WCAG AA text contrast on bright cloud photos.
  - Stronger text-shadows on wordmark and tagline for readability.
  - Increased bottom padding to `clamp(110px, 14vw, 140px)` to clear fixed Chat/WhatsApp FABs.
  - Pin: 400 vh desktop, 300 vh mobile. Scrub: 0.8.
  - Timeline: 0–15% rest → 15–55% push into clouds (text fades) → 40–70% mist rises → 70–100% cream out, mini-logo appears.
  - `prefers-reduced-motion`: static cloud image, no scrub, no sway.
  - Full cleanup on unmount (kills ScrollTrigger + timeline). No leaks.
  - Reverse scrolling replays exactly backwards. No jumps, no autoplay.
- `src/styles/global.css`:
  - Added `html { overflow-x: hidden; }` and `body { overflow-x: hidden; }` to fix horizontal scrollbar.
  - `.fab` z-index raised from 30 to 50 (Chat/WhatsApp above pinned hero).
  - `.skydiver-anchor` right position: `clamp(20px, 3.5vw, 48px)`.
- `src/modules/home-scene/HangingSkydiver.jsx`: scroll-velocity rope + idle sway (unchanged from prior).
- `src/modules/navigation/FloatingHeroNav.jsx`: hamburger + pill both at top-right (unchanged from prior).

### Fixed
- Horizontal scrollbar at bottom of page (added `overflow-x: hidden` on html and body).
- Chat/WhatsApp FAB buttons now z-index 50, above the pinned hero canvas (z-index 30).
- Hero CTA ("Explore Now") no longer overlaps with Chat/WhatsApp FABs due to increased bottom padding.

### Removed
- All canvas-based rendering code, `drawFallbackSky()`, `drawCover()`, `lerpColor()`, procedural gradient/ellipse background.
- Import of `sequenceConfig.js` (no longer used by CloudHeroScene; file still exists for future sequence mode).
- Loading progress bar (image loads instantly, no longer needed).
- "PLACEHOLDER — supply frames..." text.

### Files affected
- `frontend/public/clouds/hero-clouds.jpg` (new)
- `frontend/src/modules/home-scene/CloudHeroScene.jsx` (rewritten)
- `frontend/src/styles/global.css` (modified)
- `frontend/frontendkb/CHANGELOG.md` (this file)

### Verification
- Production build (`npm.cmd run build`): ✓ 2300 modules transformed, built in 17.20 s, 0 errors.
  - `dist/assets/index-CqoyrXYa.css` — 145.26 kB
  - `dist/assets/index-CPCEPXbx.js` — 1,616.50 kB (chunk size warning only)
- `git diff --stat main` confirms only 5 frontend files changed, 0 backend files.
- Grep for "PLACEHOLDER" in src/ and public/: zero hero-related results.
- Cloud image `/clouds/hero-clouds.jpg` exists and loads (1024×571 px, 51 KB).

------------------------------------------------------------------------

## [2026-11-21] - Roamy Vibes Premium Worldwide Travel Website (5 Pages)

### Added
- Implemented full 5-page luxury travel website following the project design specifications:
  - **Home Page (`src/pages/Home/Home.jsx`):**
    - Pinned GSAP ScrollTrigger canvas frame-scrub fly-through scene (`src/modules/home-scene/CloudHeroScene.jsx`) with procedural cloudscape simulation, sunlight atmosphere glow, and seamless reverse scrubbing.
    - Hanging skydiver cutout (`src/modules/home-scene/HangingSkydiver.jsx`) with idle swaying physics, scroll-velocity drag response, and `prefers-reduced-motion` compliance.
    - Floating UI hero navigation (`src/modules/navigation/FloatingHeroNav.jsx`) with circular hamburger button and pill CTA ("PLAN YOUR TRIP") with circular arrow icon.
    - Full-screen animated overlay menu (`src/modules/navigation/FullScreenMenu.jsx`) listing HOME, EXPLORE, PACKAGES, ABOUT US, CONTACT.
    - About teaser section (`src/modules/home-sections/AboutTeaser.jsx`) with statement headline, parallax imagery, and stats band.
    - Popular destinations gallery (`src/modules/home-sections/PopularDestinationsSection.jsx`) featuring 9 destinations linked directly to the 3D Explore map.
    - Luxury service pillars (`src/modules/home-sections/WhyChooseUsSection.jsx`) with bespoke SVG icons.
    - Dynamic testimonials section (`src/modules/home-sections/TestimonialsSection.jsx`) configured to hide completely when no verified reviews exist.
    - Final Call to Action section (`src/modules/home-sections/FinalCtaSection.jsx`).
  - **Explore Page (`src/pages/Explore/Explore.jsx`):**
    - Realistic 3D tilted aerial world map powered by MapLibre GL JS (`src/modules/explore/ExploreMap.jsx`) with 58° pitch, dark ocean bathymetry, and atmospheric lighting.
    - Progressive multi-level zoom hierarchy (World -> Country -> Region/State -> City/District -> Attraction) with automatic camera flight transitions.
    - Interactive breadcrumb trail (`src/modules/explore/ExploreBreadcrumbs.jsx`) for hierarchical back-navigation.
    - Debounced worldwide location search bar (`src/modules/explore/ExploreSearch.jsx`) matching across all geopolitical levels.
    - Sliding detail drawer panel (`src/modules/explore/ExploreDetailPanel.jsx`) with hero photography, contextual tags, coordinates, and child node navigation chips.
    - Floating map controls (`src/modules/explore/ExploreControls.jsx`) for zoom, tilt reset, and cartography credits modal.
    - Cartographic data credits modal (`src/modules/explore/ExploreDataCreditsModal.jsx`).
    - Accessible WebGL fallback destination list (`src/modules/explore/ExploreFallbackList.jsx`).
    - Comprehensive geographic dataset (`src/data/exploreGeoData.js`) covering tested pathways (e.g. India -> Tamil Nadu -> Chennai -> Marina Beach; Switzerland -> Bern -> Interlaken; Japan -> Tokyo -> Shibuya).
  - **Packages Catalog & Detail (`src/pages/Packages/Packages.jsx` & `PackageDetail.jsx`):**
    - 12 category filter pills (All, Honeymoon, Wildlife, Cultural, Adventure, Luxury, Beach, Heritage, Trekking, Culinary, Wellness, Cruise).
    - Keyword search and multi-criteria sorting (Featured, Price, Duration).
    - Curated sample catalog in `src/data/samplePackages.json` with transparent starting prices and duration badges.
    - Comprehensive `PackageDetail.jsx` with day-by-day itinerary breakdown, handpicked hotel stays, inclusions/exclusions, fixed group departure selectors, and modal enquiry forms for group or private custom itineraries.
  - **About Us Page (`src/pages/About/About.jsx`):**
    - "WE MAKE THE WORLD FEEL CLOSER." narrative hero.
    - 4 core foundation pillars (Mindful Curation, Transparent Integrity, 24/7 Dedicated Care, Sustainable Stewardship) from `src/data/aboutData.json`.
    - Stats band with labeled placeholder counters ("50+ Countries Explored", "1,400+ Bespoke Itineraries", "99.4% Guest Satisfaction", "80+ Local Specialists").
    - Leadership team biographies (Aarav Sharma, Elena Rostova, Kiran Varma) with photo attributions.
    - Verified guest experiences placeholder notice.
  - **Contact Page (`src/pages/Contact/Contact.jsx`):**
    - "LET'S PLAN YOUR NEXT ADVENTURE." concierge consultation hero.
    - Direct concierge desk contact channels (phone, email, WhatsApp, atelier address).
    - Accessible inquiry form with inline validation (`aria-required`, `aria-invalid`, `aria-describedby`), bot honeypot (`website_hp`), URL query pre-fill (`?destination=...`), and `/leads` API integration with offline `localStorage` caching.
    - Strict success state: "Enquiry received. We'll be in touch." (strictly avoiding synthetic booking claims).
  - **Global Navigation & Layout (`src/layouts/MainLayout.jsx`, `src/modules/navigation/GlobalHeader.jsx`, `GlobalFooter.jsx`):**
    - Centralized layout managing `GlobalHeader` on subpages (hidden on Home hero), full-viewport layout without footer on Explore, and `GlobalFooter` across other pages.
- New dependencies installed in `package.json`: `gsap` (^3.15.1), `maplibre-gl` (^6.19.0), `lucide-react` (^1.77.0).

### Changed
- `src/styles/variables.css`: Added luxury palette tokens (`--cream`, `--navy`, `--royal-blue`, `--sky-accent`, `--champagne-gold`, `--peach-glow`, `--white`), Outfit and Inter typography variables, fluid clamp scale, pill and card radii, and GSAP easing curves.
- `src/styles/theme.css`: Updated light and dark surface variables.
- `src/styles/global.css`: Added `.btn-pill-cta`, `.btn-circle-hamburger`, `.cream-frame`, `.fullscreen-menu-overlay`, `.skydiver-anchor`, `.roamy-nav-header`.
- `src/index.css`: Imported Outfit (200-700), Inter, and `maplibre-gl.css`.
- `src/routes/AppRoutes.jsx`: Added `/explore` route, wired new `About` and `Contact` pages.
- `src/layouts/MainLayout.jsx`: Replaced deprecated generic Header/Footer with Roamy Vibes `GlobalHeader` and `GlobalFooter`.

### Files affected
- `package.json`
- `src/index.css`
- `src/styles/variables.css`
- `src/styles/theme.css`
- `src/styles/global.css`
- `src/routes/AppRoutes.jsx`
- `src/layouts/MainLayout.jsx`
- `src/data/aboutData.json`
- `src/data/destinationsData.json`
- `src/data/exploreGeoData.js`
- `src/data/samplePackages.json`
- `src/modules/navigation/FloatingHeroNav.jsx`
- `src/modules/navigation/FullScreenMenu.jsx`
- `src/modules/navigation/GlobalHeader.jsx`
- `src/modules/navigation/GlobalFooter.jsx`
- `src/modules/home-scene/CloudHeroScene.jsx`
- `src/modules/home-scene/HangingSkydiver.jsx`
- `src/modules/home-sections/AboutTeaser.jsx`
- `src/modules/home-sections/PopularDestinationsSection.jsx`
- `src/modules/home-sections/WhyChooseUsSection.jsx`
- `src/modules/home-sections/TestimonialsSection.jsx`
- `src/modules/home-sections/FinalCtaSection.jsx`
- `src/modules/explore/ExploreMap.jsx`
- `src/modules/explore/ExploreSearch.jsx`
- `src/modules/explore/ExploreBreadcrumbs.jsx`
- `src/modules/explore/ExploreControls.jsx`
- `src/modules/explore/ExploreDetailPanel.jsx`
- `src/modules/explore/ExploreDataCreditsModal.jsx`
- `src/modules/explore/ExploreFallbackList.jsx`
- `src/pages/Home/Home.jsx`
- `src/pages/Explore/Explore.jsx`
- `src/pages/Packages/Packages.jsx`
- `src/pages/Packages/PackageDetail.jsx`
- `src/pages/About/About.jsx`
- `src/pages/Contact/Contact.jsx`
- `frontend/frontendkb/CHANGELOG.md`
- `frontend/frontendkb/KNOWLEDGE_BASE.md`
- `frontend/frontendkb/ARCHITECTURE.md`
- `frontend/frontendkb/DESIGN_SYSTEM.md`

### Verification
- Production build test (`npm.cmd run build`): Transformed 2300 modules, 0 errors, generated `dist/assets/index-CMmojHpW.css` (145.22 kB) and `dist/assets/index-p1AuDVn-.js` (1,617.27 kB) in 9.88s.
- Verified all 5 pages render without console errors.
- Verified deep-linking support on `/explore?destination=...` and `/contact?destination=...`.
- Verified MapLibre GL JS fallback behavior when WebGL is unavailable.
- Verified honeypot protection and offline lead caching in `/contact`.
- Verified zero broken routes across customer portal and staff admin sections.

### Documentation updated
- `frontendkb/CHANGELOG.md`
- `frontendkb/KNOWLEDGE_BASE.md`
- `frontendkb/ARCHITECTURE.md`
- `frontendkb/DESIGN_SYSTEM.md`

------------------------------------------------------------------------

## [2026-11-21] - Added frontend knowledge base

### Added
- Created complete frontend knowledge-base folder structure under `frontendkb/`:
  - `frontendkb/AGENT_RULES.md`: Mandatory instructions for AI agents and developers, workflow, change-management process, definition of done, and non-negotiable rules.
  - `frontendkb/DESIGN_SYSTEM.md`: UI/UX design principles, layout and spacing rules, typography, color system, button and form standards, breakpoints, and verified project design tokens.
  - `frontendkb/KNOWLEDGE_BASE.md`: Verified factual reference of product overview, build scripts, application structure, routes and pages table, shared components table, API integration table, state management, design tokens, business rules, and known limitations.
  - `frontendkb/ARCHITECTURE.md`: Technical documentation of application entry points, routing architecture, component hierarchy, data flow, state strategy, API client layer, and styling architecture.
  - `frontendkb/CHANGELOG.md`: Frontend change log with format rules and initial establishment record.
  - `frontendkb/decisions/README.md`: Architecture Decision Record (ADR) guidelines, required sections, and reusable template.

### Changed
- None (no application source code or configuration files were modified).

### Fixed
- None.

### Removed
- None.

### Files affected
- `frontend/frontendkb/AGENT_RULES.md`
- `frontend/frontendkb/DESIGN_SYSTEM.md`
- `frontend/frontendkb/KNOWLEDGE_BASE.md`
- `frontend/frontendkb/ARCHITECTURE.md`
- `frontend/frontendkb/CHANGELOG.md`
- `frontend/frontendkb/decisions/README.md`

### Verification
- Inspected `package.json`, `vite.config.js`, `index.html`, `src/main.jsx`, `src/App.jsx`.
- Verified all routes and route protection in `src/routes/AppRoutes.jsx`, `src/routes/PrivateRoute.jsx`, `src/routes/PublicRoute.jsx`.
- Inspected all CSS stylesheets in `src/styles/` (`variables.css`, `theme.css`, `global.css`) and `src/index.css`.
- Inspected state management stores in `src/store/` (`authStore.js`, `wishlistStore.js`, `userStore.js`, `index.js`) and contexts in `src/context/` (`AuthContext.jsx`, `ThemeContext.jsx`).
- Inspected all service definitions and API endpoints in `src/services/` (`api.js`, `ai.service.js`, `auth.service.js`, `booking.service.js`, `lead.service.js`, `package.service.js`, `user.service.js`) and `src/config/api.js`.
- Inspected all UI, common, form, and layout components in `src/components/` and `src/layouts/`.
- Inspected all page components in `src/pages/`.
- Confirmed zero application source files were altered, moved, or deleted.

### Documentation updated
- `frontendkb/AGENT_RULES.md`
- `frontendkb/DESIGN_SYSTEM.md`
- `frontendkb/KNOWLEDGE_BASE.md`
- `frontendkb/ARCHITECTURE.md`
- `frontendkb/CHANGELOG.md`
- `frontendkb/decisions/README.md`
