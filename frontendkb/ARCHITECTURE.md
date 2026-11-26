# Frontend Architecture

## Overview
Roamy Vibes frontend is a Single Page Application (SPA) built with React 18 and Vite. The application bootstraps in `index.html` via `src/main.jsx`, mounting the `<App />` root component into the DOM `#root` container under `React.StrictMode`. The root component composes global providers: `BrowserRouter` for client-side routing, `ThemeProvider` for managing light/dark visual modes, and `AuthProvider` for authentication context and user session state, wrapping the core `AppRoutes` route tree.

## Entry points
- Application entry: `src/main.jsx`
- Root component: `src/App.jsx`
- Router: `src/routes/AppRoutes.jsx`
- Global styles: `src/index.css` (imports Google Fonts Inter & Poppins, `src/styles/variables.css`, `src/styles/theme.css`, `src/styles/global.css`)

## Routing
Routing is implemented using React Router DOM v6 with nested route structures and layout route wrappers:

- **Public Website Layout (`MainLayout` in `src/layouts/MainLayout.jsx`):**
  - Renders `GlobalHeader` on all subpages (hidden on `/` to preserve the floating hero nav), `<Outlet />`, and `GlobalFooter` (omitted on `/explore` to enable full-height cartographic viewing), alongside `WhatsAppButton` and floating `ChatWidget`.
  - Defines routes: `/` (Home), `/explore` (Explore 3D Map), `/packages` (Packages), `/packages/:slug` (PackageDetail), `/about` (About Us), `/contact` (Contact Concierge), `/destinations` (Destinations), `/group-tours` (GroupTours), `/wishlist` (Wishlist).
  - Contains nested `PrivateRoute` wrapping `/portal` (MyBookings) for customer access.

- **Authentication Layout (`AuthLayout` in `src/layouts/AuthLayout.jsx`):**
  - Centered card layout on `--surface-alt` background for login and registration.
  - Wrapped by `PublicRoute` (`src/routes/PublicRoute.jsx`), which redirects authenticated customers to `/portal` and authenticated staff to `/admin`.
  - Defines routes: `/login` (Login), `/register` (Register).

- **Admin / CRM Dashboard Layout (`AdminLayout` in `src/layouts/AdminLayout.jsx`):**
  - Two-column administrative shell (`.admin-shell`) containing `Sidebar` with navigation items and `admin-main` area with current user indicator, role badge, and logout action.
  - Wrapped by `PrivateRoute staffOnly` (`src/routes/PrivateRoute.jsx`), restricting access to authenticated users with non-CUSTOMER roles.
  - Defines routes: `/admin` (Dashboard), `/admin/leads` (Leads), `/admin/packages` (ManagePackages), `/admin/bookings` (Orders).
  - Nested role-gated sub-route: `/admin/users` (Users) wrapped by `PrivateRoute roles={["SUPER_ADMIN", "ADMIN"]}`.

- **Catch-All 404 Route:**
  - Route path `*` renders `NotFound` (`src/pages/NotFound/NotFound.jsx`).

## Component architecture
Components are organized into functional categories with clear separation of concerns:

- **UI Primitives (`src/components/ui/`):**
  - Low-level reusable components: `Button.jsx`, `Card.jsx`, `Input.jsx`, `Modal.jsx`.
  - Focus exclusively on presentation, accessibility attributes, and variant styling without application business logic.

- **Common Domain Components (`src/components/common/`):**
  - Shared domain-specific UI: `PackageCard.jsx` (displays tour summary, wishlist toggle, pricing), `ChatWidget.jsx` (floating AI chat interface with message stream), `WhatsAppButton.jsx` (floating click-to-chat button), `EmptyState.jsx`, `ErrorState.jsx` (alert banner with retry button), `Loader.jsx`.

- **Form Components (`src/components/forms/`):**
  - `EnquiryForm.jsx`: multi-field lead capture form handling input validation, consent, UTM tracking, and lead submission.
  - `PerfectHolidayWizard.jsx`: 6-step interactive questionnaire calculating recommendations and capturing qualified leads.

- **Feature Modules (`src/modules/`):**
  - `navigation/`: `GlobalHeader.jsx`, `GlobalFooter.jsx`, `FloatingHeroNav.jsx`, `FullScreenMenu.jsx`.
  - `home-scene/`: `CloudHeroScene.jsx` (GSAP ScrollTrigger canvas fly-through scene), `HangingSkydiver.jsx` (2D cutout with sway & velocity response).
  - `home-sections/`: `AboutTeaser.jsx`, `PopularDestinationsSection.jsx`, `WhyChooseUsSection.jsx`, `TestimonialsSection.jsx`, `FinalCtaSection.jsx`.
  - `explore/`: `ExploreMap.jsx` (MapLibre GL 3D tilted map), `ExploreBreadcrumbs.jsx`, `ExploreSearch.jsx`, `ExploreControls.jsx`, `ExploreDetailPanel.jsx`, `ExploreDataCreditsModal.jsx`, `ExploreFallbackList.jsx`.

- **Layout Components (`src/components/layout/` & `src/layouts/`):**
  - Navigation elements: `Header.jsx`, `Footer.jsx`, `Sidebar.jsx`.
  - Structural layout shells: `MainLayout.jsx`, `AuthLayout.jsx`, `AdminLayout.jsx`.

- **Page Components (`src/pages/`):**
  - Compose layouts, forms, and common components to deliver end-user screen workflows.

## Data flow
1. **Initiation:** Page or interactive component requests data on mount or user action.
2. **Hook Execution:** Components utilize the custom `useApi` hook (`src/hooks/useApi.js`) or call service functions directly within event handlers.
3. **Service Layer:** Service modules (`src/services/*.service.js`) make typed calls using the shared Axios instance (`src/services/api.js`).
4. **Interception:**
   - Request interceptor attaches `Authorization: Bearer <token>` from `useAuthStore`.
   - Response interceptor checks for 401 Unauthorized errors and invokes store logout when unauthenticated.
5. **UI State Update:** On resolution, `useApi` updates component `data` and clears `loading`. If rejected, `errorMessage` normalizes error structures and renders through `ErrorState` or inline `.alert`.
6. **Re-fetching:** Dependent queries re-execute when hook dependencies change (e.g. URL query params, search filters).

## State management
The application employs a three-tier state architecture:

1. **Global Client State (Zustand Stores):**
   - `useAuthStore` (`src/store/authStore.js`): Persisted to `localStorage` under key `"roamy-auth"` using Zustand `persist` middleware. Manages authentication `token` and current `user` profile object.
   - `useWishlistStore` (`src/store/wishlistStore.js`): Persisted to `localStorage` under key `"roamy-wishlist"` using Zustand `persist` middleware. Manages list of saved package `slugs`.
   - `useUserStore` (`src/store/userStore.js`): In-memory store managing staff/user list (`users` array) and setter `setUsers`.
   - Barrel export: `src/store/index.js` exports `useAuthStore`, `useWishlistStore`, and `useUserStore`.
2. **Context Provider Layer (React Context):**
   - `AuthContext` (`src/context/AuthContext.jsx`): Exposes `user`, `isAuthenticated`, `isStaff` (`role !== 'CUSTOMER'`), `login()`, `register()`, and `logout()` to components via `useAuth()` hook.
   - `ThemeContext` (`src/context/ThemeContext.jsx`): Manages `"light"` and `"dark"` theme state, synchronizes with `localStorage` key `"roamy-theme"`, and sets `data-theme` attribute on `document.documentElement`.
3. **Local Component State (React `useState`, `useRef`):**
   - Used for interactive UI elements: modal open/closed states, wizard step progression, form validation errors, search filter inputs, and chat message streams.

## API layer
- **Client Configuration (`src/services/api.js`):**
  - Built with Axios (`axios.create`).
  - Base URL resolved dynamically from environment variable `VITE_API_BASE_URL` via `src/config/api.js`.
  - Request timeout configured to 20,000ms.
  - Default headers set to `Content-Type: application/json`.
- **Security & Token Handling:**
  - JWT Bearer token read dynamically from Zustand store: `useAuthStore.getState().token`.
  - No secret keys, credentials, or private API keys are bundled into frontend code or exposed in environment variables.
- **Error Normalization:**
  - Centralized `errorMessage(error)` function handles varying backend error payloads:
    1. Standard backend message: `error.response.data.error.message`
    2. FastAPI validation errors: `error.response.data.detail` array (joined by comma)
    3. Native Axios/network message: `error.message`
    4. Fallback string: `"Something went wrong"`

## Styling architecture
- **Pure CSS with Custom Properties:** No CSS-in-JS, Tailwind, Sass, or CSS Modules.
- **Tokens (`src/styles/variables.css`):** Defines brand palette (`--navy: #0b3c5d`, `--teal: #1b9aaa`, `--coral: #f2674a`, `--sand: #f7f3ea`, `--gold: #e9a820`, `--grey: #5b6770`), typography (`--font-heading`, `--font-body`), border radius (`--radius: 12px`), and shadow (`--shadow`).
- **Theming (`src/styles/theme.css`):** Maps semantic tokens (`--bg`, `--surface`, `--surface-alt`, `--text`, `--muted`, `--border`, `--primary`, `--primary-contrast`) under `:root, [data-theme="light"]` and `[data-theme="dark"]`.
- **Global Utilities & Components (`src/styles/global.css`):** Global reset, typography scale, responsive grid utilities (`.container`, `.grid`, `.cols-2`, `.cols-3`), component styles (`.btn`, `.card`, `.field`, `.badge`, `.alert`, `.chips`, `.progress`, `.fab`), and layout structures (`.hero`, `.header`, `.footer`, `.admin-shell`, `.sidebar`).
- **Responsive Architecture:** Media query `@media (max-width: 800px)` adapts admin layout from sidebar grid to single column and horizontal scroll. Public layouts use CSS Grid auto-fill/auto-fit columns with `minmax()` and `min(1180px, 92%)` containers for fluid responsiveness across screen sizes.

## Key decisions
- No decisions recorded yet. See `decisions/README.md` for guidelines and templates on creating Architecture Decision Records (ADRs).
