# Frontend Knowledge Base

## Project overview
- Product: Roamy Vibes (AI-guided holiday planning platform with travel experts, customer website, customer portal, and admin/CRM dashboard)
- Package name: `roamy-vibes-frontend`
- Version: `0.1.0`
- Frontend framework: React 18.3.1
- Build tool: Vite 5.4.0 (`@vitejs/plugin-react` 4.3.1)
- Language: JavaScript (ES modules, JSX)
- Styling approach: Plain CSS with CSS Custom Properties (CSS variables), light/dark theme switching via `data-theme` attribute, shared utility and component classes in `global.css`
- Key dependencies: `gsap` (^3.15.1), `maplibre-gl` (^6.19.0), `lucide-react` (^1.77.0), `react-router-dom` (^6.26.1), `zustand` (^4.5.5), `axios` (^1.7.5)
- Package manager: npm (verified via `package-lock.json` and `frontend/README.md`)
- Main entry point: `src/main.jsx` (mounts React root onto `#root` in `index.html`)

## Run and build
- Install command: `npm install`
- Development command: `npm run dev` (runs `vite`)
- Build command: `npm run build` (runs `vite build`)
- Preview command: `npm run preview` (runs `vite preview`)
- Lint command: Not verified (no lint script in package.json)
- Test command: Not verified (no test script in package.json)

## Application structure
- Main source directory: `src/`
- Pages: `src/pages/` (`About/`, `Company/`, `Contact/`, `Dashboard/`, `Destinations/`, `Explore/`, `GroupTours/`, `Home/`, `Leads/`, `Login/`, `ManagePackages/`, `NotFound/`, `Orders/`, `Packages/`, `Portal/`, `Users/`, `Wishlist/`)
- Shared components: `src/components/common/` (`ChatWidget.jsx`, `EmptyState.jsx`, `ErrorState.jsx`, `Loader.jsx`, `PackageCard.jsx`, `WhatsAppButton.jsx`), `src/components/ui/` (`Button.jsx`, `Card.jsx`, `Input.jsx`, `Modal.jsx`), `src/components/forms/` (`EnquiryForm.jsx`, `PerfectHolidayWizard.jsx`)
- Layout components: `src/components/layout/` (`Header.jsx`, `Footer.jsx`, `Sidebar.jsx`) and `src/layouts/` (`MainLayout.jsx`, `AuthLayout.jsx`, `AdminLayout.jsx`)
- Routes: `src/routes/` (`AppRoutes.jsx`, `PrivateRoute.jsx`, `PublicRoute.jsx`)
- Services/API layer: `src/services/` (`api.js`, `ai.service.js`, `auth.service.js`, `booking.service.js`, `lead.service.js`, `package.service.js`, `user.service.js`) and `src/config/api.js`
- State management: `src/store/` (Zustand: `authStore.js`, `wishlistStore.js`, `userStore.js`, `index.js`) and `src/context/` (React Context: `AuthContext.jsx`, `ThemeContext.jsx`)
- Assets: `src/assets/` (`fonts/`, `icons/`, `images/`) and `public/` (`favicon.ico`, `logo.png`, `images/`)

## Routes and pages
| Route | Page/component | Purpose | Authentication |
|---|---|---|---|
| `/` | `Home` (`src/pages/Home/Home.jsx`) | Pinned 500vh GSAP ScrollTrigger canvas fly-through hero, hanging skydiver with velocity sway, floating circular nav, full-screen menu, about teaser with parallax imagery, 9 destination cards, 5 why-choose-us pillars, dynamic testimonials, and final CTA | Public |
| `/explore` | `Explore` (`src/pages/Explore/Explore.jsx`) | Realistic 3D tilted aerial world map (MapLibre GL JS) with multi-level zoom (World -> Country -> Region -> City -> Spot), search, breadcrumbs, detail drawer, and fallback list | Public |
| `/destinations` | `Destinations` (`src/pages/Destinations/Destinations.jsx`) | Destination directory filtering domestic (India) and international destinations | Public |
| `/packages` | `Packages` (`src/pages/Packages/Packages.jsx`) | Package catalog with 12 category filter pills, search, sort (price/duration), and curated sample journey cards with transparent pricing | Public |
| `/packages/:slug` | `PackageDetail` (`src/pages/Packages/PackageDetail.jsx`) | Day-by-day itinerary breakdown, handpicked accommodations, inclusions/exclusions, departure dates, and modal custom tour enquiry forms | Public |
| `/group-tours` | `GroupTours` (`src/pages/GroupTours/GroupTours.jsx`) | Fixed departure group tours catalog displaying departure dates, cities, and available seats | Public |
| `/wishlist` | `Wishlist` (`src/pages/Wishlist/Wishlist.jsx`) | Saved packages list loaded from persisted wishlist store | Public |
| `/about` | `About` (`src/pages/About/About.jsx`) | "WE MAKE THE WORLD FEEL CLOSER." narrative hero, 4 core foundation pillars, stats band, leadership team biographies with attributions, and guest review placeholder notice | Public |
| `/contact` | `Contact` (`src/pages/Contact/Contact.jsx`) | "LET'S PLAN YOUR NEXT ADVENTURE." concierge desk channels, accessible lead form with inline validation, bot honeypot, URL query pre-fill, and `/leads` integration | Public |
| `/portal` | `MyBookings` (`src/pages/Portal/MyBookings.jsx`) | Customer self-service portal displaying active and past bookings, payment statuses, and mock payment trigger | Private (Authenticated customer or staff) |
| `/login` | `Login` (`src/pages/Login/Login.jsx`) | Email/password sign-in. Redirects customers to `/portal` and staff to `/admin` (or previous protected route) | Public only (`PublicRoute` redirects logged-in users) |
| `/register` | `Register` (`src/pages/Login/Register.jsx`) | Customer account registration | Public only (`PublicRoute` redirects logged-in users) |
| `/admin` | `Dashboard` (`src/pages/Dashboard/Dashboard.jsx`) | Staff CRM dashboard displaying business metrics, lead counts, conversion rate, and revenue | Private (Staff only) |
| `/admin/leads` | `Leads` (`src/pages/Leads/Leads.jsx`) | CRM lead tracking: keyword search, status filter, lead scoring badge, and inline status modification | Private (Staff only) |
| `/admin/packages` | `ManagePackages` (`src/pages/ManagePackages/ManagePackages.jsx`) | Package administration: view package list, publish and unpublish packages | Private (Staff only) |
| `/admin/bookings` | `Orders` (`src/pages/Orders/Orders.jsx`) | Admin booking orders overview showing reference, package, dates, amounts, and statuses | Private (Staff only) |
| `/admin/users` | `Users` (`src/pages/Users/Users.jsx`) | Employee management: staff member listing, role assignment, modal creation, and active status toggle | Private (Roles: `SUPER_ADMIN`, `ADMIN`) |
| `*` | `NotFound` (`src/pages/NotFound/NotFound.jsx`) | Catch-all 404 error page | Public |

## Shared components
| Component | File path | Responsibility | Used by |
|---|---|---|---|
| `Button` | `src/components/ui/Button.jsx` | Reusable button supporting variants (`primary`, `secondary`, `coral`, `ghost`, `danger`), sizes (`sm`), loading indicators, and disabled state | Global application UI |
| `Card` | `src/components/ui/Card.jsx` | Styled container element with border, radius, shadow, and optional custom classes | `PackageCard`, `Modal`, `AuthLayout`, page layouts |
| `Input` | `src/components/ui/Input.jsx` | Form input wrapper with label, required asterisk, customizable tag (`input`, `select`, `textarea`), and validation error display | `EnquiryForm`, `Login`, `Register`, `Users`, forms |
| `Modal` | `src/components/ui/Modal.jsx` | Dialog modal overlay with backdrop click-to-close, title bar, close button, and child content container | `PackageDetail`, `Users` |
| `PackageCard` | `src/components/common/PackageCard.jsx` | Card rendering package cover image, title, wishlist toggle heart, duration, price per person, recommendation reasons, and link | `Home`, `Packages`, `GroupTours`, `Wishlist`, `PerfectHolidayWizard` |
| `ChatWidget` | `src/components/common/ChatWidget.jsx` | Collapsible floating AI chat widget with message history, package recommendations, human travel planner handoff, and input form | `MainLayout` |
| `WhatsAppButton` | `src/components/common/WhatsAppButton.jsx` | Floating action button linking to WhatsApp with pre-filled enquiry message including current pathname | `MainLayout` |
| `EmptyState` | `src/components/common/EmptyState.jsx` | Centered empty state card with informational title and optional action button | `Packages`, `Destinations`, `GroupTours`, `Wishlist`, `MyBookings`, `Leads`, `Orders`, `ManagePackages` |
| `ErrorState` | `src/components/common/ErrorState.jsx` | Styled alert box displaying error message with optional retry button | `Home`, `Packages`, `PackageDetail`, `Destinations`, `GroupTours`, `MyBookings`, `Dashboard`, `Leads`, `Users`, `ManagePackages`, `Orders`, `PerfectHolidayWizard` |
| `Loader` | `src/components/common/Loader.jsx` | Muted loading text indicator displayed during asynchronous operations | Global pages and async sections |
| `EnquiryForm` | `src/components/forms/EnquiryForm.jsx` | Lead generation form with client validation, WhatsApp sync checkbox, GDPR/contact consent, UTM parameters, and lead service submission | `Home`, `Contact`, `PackageDetail` modal |
| `PerfectHolidayWizard` | `src/components/forms/PerfectHolidayWizard.jsx` | 6-step interactive questionnaire (destination, domestic/international, traveller type, budget, duration, themes) returning matching packages and capturing leads | `Home` |
| `Header` | `src/components/layout/Header.jsx` | Top navigation bar with branding, navigation links, wishlist item count, theme switcher, and auth login/logout controls | `MainLayout` |
| `Footer` | `src/components/layout/Footer.jsx` | Bottom page footer with brand statement, quick links, and dynamic copyright year | `MainLayout` |
| `Sidebar` | `src/components/layout/Sidebar.jsx` | CRM dashboard navigation sidebar with role-filtered links and return link to main website | `AdminLayout` |
| `GlobalHeader` | `src/modules/navigation/GlobalHeader.jsx` | Premium top bar with brand wordmark, 5 nav links with active indicator, Book Your Trip CTA, and mobile hamburger | `MainLayout` (all non-home pages) |
| `GlobalFooter` | `src/modules/navigation/GlobalFooter.jsx` | Luxury brand footer with tagline, quick links, inspirations, concierge channels, copyright, and cartography credits | `MainLayout` (all non-explore pages) |
| `FullScreenMenu` | `src/modules/navigation/FullScreenMenu.jsx` | Full-screen animated overlay menu with backdrop blur and animated route links | `Home`, `GlobalHeader` |
| `CloudHeroScene` | `src/modules/home-scene/CloudHeroScene.jsx` | Pinned 500vh GSAP ScrollTrigger canvas fly-through scene with procedural cloud atmosphere and wordmark fade | `Home` |
| `HangingSkydiver` | `src/modules/home-scene/HangingSkydiver.jsx` | 2D cutout skydiver with continuous sway and velocity drag response | `CloudHeroScene` |
| `ExploreMap` | `src/modules/explore/ExploreMap.jsx` | MapLibre GL JS 3D tilted aerial world map with progressive zooming and country/region/city markers | `Explore` |
| `ExploreBreadcrumbs` | `src/modules/explore/ExploreBreadcrumbs.jsx` | Hierarchical trail allowing instant navigation between World, Country, Region, City, and Spot | `Explore` |
| `ExploreSearch` | `src/modules/explore/ExploreSearch.jsx` | Debounced worldwide location search matching across all geopolitical levels | `Explore` |
| `ExploreDetailPanel` | `src/modules/explore/ExploreDetailPanel.jsx` | Drawer panel displaying photography, coordinates, tags, description, and child exploration chips | `Explore` |
| `ExploreFallbackList` | `src/modules/explore/ExploreFallbackList.jsx` | Accessible destination directory fallback when WebGL is unavailable | `Explore` |

## API integration
| Feature | Endpoint/service | Method | Data/notes |
|---|---|---|---|
| AI Chat Assistant | `/ai/chat` (`src/services/ai.service.js`) | POST | Request: `{ message }`. Response: `{ reply, packages, handoff }` |
| User Login | `/auth/login` (`src/services/auth.service.js`) | POST | Request: `{ email, password }`. Response: `{ access_token, user }` |
| Customer Registration | `/auth/register` (`src/services/auth.service.js`) | POST | Request: `{ name, email, password, mobile }`. Response: `{ access_token, user }` |
| Current User Profile | `/auth/me` (`src/services/auth.service.js`) | GET | Authenticated request. Response: current user profile object |
| Create Lead | `/leads` (`src/services/lead.service.js`) | POST | Request: lead payload (name, mobile, email, destination, UTM params, consent). Response: created lead |
| List Leads | `/leads` (`src/services/lead.service.js`) | GET | Params: `{ status, q }`. Response: array of leads with status, source, score |
| Update Lead | `/leads/:id` (`src/services/lead.service.js`) | PATCH | Request: `{ status }`. Response: updated lead |
| Dashboard Stats | `/dashboard/stats` (`src/services/lead.service.js`) | GET | Response: `{ total_enquiries, new_leads, converted_leads, pending_followups, total_bookings, revenue, conversion_rate }` |
| Search Packages | `/packages` (`src/services/package.service.js`) | GET | Params: `{ q, category, theme, max_price, days, sort, trending, group_only, status, page_size }`. Response: `{ items, total }` |
| Package Details | `/packages/:slug` (`src/services/package.service.js`) | GET | Response: package object with itinerary, destination, highlights, inclusions, exclusions |
| Package Counts | `/packages/counts` (`src/services/package.service.js`) | GET | Response: key-value map of category package counts |
| Package Departures | `/packages/:id/departures` (`src/services/package.service.js`) | GET | Response: array of group departure dates, departure cities, and seat counts |
| Dynamic Price Quote | `/packages/:id/quote` (`src/services/package.service.js`) | POST | Request: `{ adults, children, departure_id }`. Response: `{ subtotal, gst, gst_percent, tcs, tcs_percent, total, advance, advance_percent }` |
| Holiday Wizard Recommender | `/packages/wizard` (`src/services/package.service.js`) | POST | Request: `{ destination, kind, traveller_type, budget_per_person, days, experiences }`. Response: array of packages with match reasons |
| Publish Package | `/packages/:id/publish` (`src/services/package.service.js`) | POST | Admin endpoint to set package status to `PUBLISHED` |
| Unpublish Package | `/packages/:id/unpublish` (`src/services/package.service.js`) | POST | Admin endpoint to set package status to `DRAFT` |
| List Destinations | `/destinations` (`src/services/package.service.js`) | GET | Params: `{ kind }` ('domestic' or 'international'). Response: array of destination objects |
| List Staff / Users | `/users` (`src/services/user.service.js`) | GET | Response: array of user accounts |
| Create Staff User | `/users` (`src/services/user.service.js`) | POST | Request: `{ name, email, password, role }`. Response: created user |
| Update User Status | `/users/:id` (`src/services/user.service.js`) | PATCH | Request: `{ is_active }`. Response: updated user |
| Create Booking | `/bookings` (`src/services/booking.service.js`) | POST | Request: `{ package_id, adults, children, departure_id }`. Response: created booking |
| Customer My Bookings | `/bookings/me` (`src/services/booking.service.js`) | GET | Response: array of bookings belonging to authenticated customer |
| List All Bookings | `/bookings` (`src/services/booking.service.js`) | GET | Admin endpoint returning all booking records |
| Pay Booking | `/bookings/:id/pay` (`src/services/booking.service.js`) | POST | Mock payment endpoint updating booking payment status |

Never document secret values, access tokens, or private credentials.

## State and data flow
- Global state:
  - `useAuthStore` (`src/store/authStore.js`): Zustand store with `persist` middleware stored in `localStorage` under key `"roamy-auth"`. Holds `token` and `user` object. Actions: `setAuth(token, user)`, `logout()`.
  - `useWishlistStore` (`src/store/wishlistStore.js`): Zustand store with `persist` middleware stored in `localStorage` under key `"roamy-wishlist"`. Holds `slugs` string array. Actions: `toggle(slug)`, `has(slug)`.
  - `useUserStore` (`src/store/userStore.js`): In-memory Zustand store holding `users` array.
  - `AuthContext` (`src/context/AuthContext.jsx`): React Context layer wrapping `useAuthStore`. Provides memoized `user`, `isAuthenticated`, `isStaff` (`user.role !== 'CUSTOMER'`), `login()`, `register()`, and `logout()`.
  - `ThemeContext` (`src/context/ThemeContext.jsx`): React Context controlling `"light"` vs `"dark"` theme. Sets `data-theme` attribute on `document.documentElement` and persists in `localStorage` under `"roamy-theme"`.
- Local state conventions:
  - Form state managed with React `useState` and controlled inputs.
  - Multi-step wizards maintain step counter and cumulative answer objects.
  - Modals and floating widgets use local boolean open/close state.
- Data fetching approach:
  - Custom `useApi` hook (`src/hooks/useApi.js`) wraps asynchronous service calls. Returns `{ data, loading, error, run, setData }` and supports dependency re-fetching.
  - Asynchronous event handlers (submit, delete, pay) call service functions directly with local `busy` and `error` state.
  - Multi-resource parallel fetching uses `Promise.allSettled` (e.g. `Wishlist.jsx`).
- Error handling approach:
  - Centralized `errorMessage(error)` helper in `src/services/api.js` parses Axios response errors, checking `error.response.data.error.message`, FastAPI validation `detail` arrays, and native error messages.
  - Axios response interceptor intercepts HTTP 401 Unauthorized responses and calls `logout()` when a token is present.
  - UI displays errors via `ErrorState` component (with retry callback) or inline `.alert` elements.

## Design implementation
- Design tokens location:
  - Base tokens: `src/styles/variables.css`
  - Semantic theme tokens: `src/styles/theme.css`
  - Component and layout utility styles: `src/styles/global.css`
- Font:
  - Headings: `--font-heading: "Poppins", system-ui, sans-serif`
  - Body: `--font-body: "Inter", system-ui, sans-serif`
  - Loaded via Google Fonts `@import` in `src/index.css`
- Color tokens:
  - Primary: `--teal: #1b9aaa` (light theme primary), `#31b7c7` (dark theme primary)
  - Secondary / Accent: `--coral: #f2674a`
  - Dark brand surface: `--navy: #0b3c5d`
  - Light warm surface: `--sand: #f7f3ea`
  - Gold accent: `--gold: #e9a820`
  - Muted text: `--grey: #5b6770`
  - Semantic theme variables: `--bg`, `--surface`, `--surface-alt`, `--text`, `--muted`, `--border`, `--primary`, `--primary-contrast`
- Breakpoints:
  - `@media (max-width: 800px)` in `src/styles/global.css` (collapses admin sidebar and shell grid to single column)
  - Other breakpoint tokens: Not verified (fluid layouts rely on `width: min(1180px, 92%)`, `minmax()`, and auto-fill CSS grid)
- Shared UI patterns:
  - `.container` (fluid max 1180px, 92% width)
  - `.section` (48px vertical padding)
  - `.grid`, `.grid.cols-2`, `.grid.cols-3`
  - `.card`, `.card-body`
  - `.btn` (`primary`, `secondary`, `coral`, `ghost`, `danger`, `sm`)
  - `.field` (accessible label, input/select/textarea, error message)
  - `.badge` (`hot`, `warm`, `cold`)
  - `.alert` (`success`)
  - `.chips`, `.chip.active`
  - `.fab` (`wa`, `chat`)
  - `.hero` (linear gradient from `--navy` to `--teal`)

## Important business rules
- Pricing convention: All package prices, dynamic quotes, booking amounts, and revenue figures are stored as integer paise on the backend. The frontend converts paise to Indian Rupees (`paise / 100`) via `formatINR()` in `src/utils/formatter.js` using `Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR', maximumFractionDigits: 0 })`.
- Role hierarchy: Roles defined in `src/utils/constants.js`: `SUPER_ADMIN`, `ADMIN`, `SALES_EXECUTIVE`, `TRAVEL_PLANNER`, `FINANCE`, `SUPPORT`, `CONTENT_EDITOR`, `CUSTOMER`. Any role other than `CUSTOMER` is treated as `isStaff`.
- Route security and role gating:
  - `PrivateRoute`: requires authentication. If `staffOnly` is set and user is `CUSTOMER`, user is redirected to `/portal`. If `roles` whitelist is specified (e.g. `['SUPER_ADMIN', 'ADMIN']` for `/admin/users`) and user role is not included, user is redirected to `/`.
  - `PublicRoute`: prevents logged-in users from accessing `/login` and `/register`, redirecting staff to `/admin` and customers to `/portal`.
- Dynamic package quoting: Calculates subtotal, GST (percentage-based), TCS (for international tours), total amount, and required advance payment percentage based on adult/child passenger counts and selected departure date.
- Lead capture: Captures lead attribution sources (`HOME_FORM`, `WIZARD`, `PACKAGE_PAGE`, `CONTACT_PAGE`), current URL UTM query parameters, same-as-phone WhatsApp checkbox, and mandatory user contact consent before submitting.
- AI Chatbot handoff: AI responses from `/ai/chat` return text message, related tour package cards, and an optional `handoff: true` flag that renders a direct link to human travel planners (`/contact`).

## Known limitations / technical debt
| Item | Impact | Related file | Status |
|---|---|---|---|
| No package editor UI | Admin package management only supports publish/unpublish; creating new packages requires manual API calls (`POST /api/v1/packages`) | `src/pages/ManagePackages/ManagePackages.jsx` | Pending Phase 2 |
| Mock booking payments | Payment action in customer portal and booking flow is a mock endpoint without third-party payment gateway integration | `src/pages/Portal/MyBookings.jsx`, `src/services/booking.service.js` | Mock implementation |
| Static company subpage lists | Company section tabs (history, awards, careers, media, blog) render placeholder bullet lists | `src/pages/Company/Company.jsx` | Planned for later admin CMS phase |
| No linting script | No `lint` script or ESLint configuration configured in `package.json` | `package.json` | Not configured |
| No automated test suite | No `test` script or testing framework (Jest, Vitest) configured in `package.json` | `package.json` | Not configured |
| Placeholder WhatsApp number | Fallback WhatsApp number in `.env.example` and `.env` is placeholder (`919999999999`) | `frontend/.env`, `src/config/api.js` | Needs production business number |

## Last verified
- Date: 2026-11-21
- Areas checked: `package.json`, `vite.config.js`, `index.html`, `src/main.jsx`, `src/App.jsx`, `src/styles/` (all 3 CSS stylesheets), `src/routes/` (all route definitions & guards), `src/store/` (all 3 Zustand stores), `src/context/` (Auth & Theme contexts), `src/hooks/` (all custom hooks), `src/services/` (all 7 service modules), `src/components/` (all ui, common, form, layout components), `src/layouts/` (all 3 layouts), `src/pages/` (all 16 page components), `src/utils/` (all 4 utility modules), `frontend/.env`, `frontend/.env.example`, `frontend/README.md`, `docker-compose.yml`.
- Verified by: Antigravity AI Engineering Agent

------------------------------------------------------------------------

### Knowledge-base maintenance rules

-   Update the knowledge base in the same task when a change affects
    documented facts.
-   Record new or changed routes, components, APIs, dependencies, state
    patterns, design tokens, and important business rules.
-   Update file paths when files are moved or renamed.
-   Remove outdated information instead of keeping contradictory
    instructions.
-   Do not document assumptions as facts.
-   If something is unknown, write `Not verified`.
-   Keep the knowledge base concise, structured, and useful for the next
    developer or AI agent.
-   Do not copy the entire source code into documentation.
-   Do not update unrelated sections just to create activity.
