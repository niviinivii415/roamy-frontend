# Frontend Design System & UI/UX Standards

> **Purpose:** This document defines the visual design standards, UI/UX principles,
> layout conventions, and verified design tokens for Roamy Vibes frontend.
> Sections 3.1 through 3.12 define standard design guidelines, while Section 3.13
> documents the actual tokens implemented in code.

## 3.1 Design principles

Every screen must feel:

-   **Clear:** Users should understand the page purpose and next action
    quickly.
-   **Consistent:** Shared elements should look and behave the same
    across pages.
-   **Useful:** Visual styling must support the task, not distract from
    it.
-   **Responsive:** The experience must work across supported screen
    sizes.
-   **Accessible:** Readability, keyboard access, contrast, and focus
    states matter.
-   **Polished:** Alignment, spacing, typography, states, and
    transitions must feel intentional.

Do not add visual effects just because they look impressive. Design for
the product's audience and actual use cases.

## 3.2 Design discovery before creating a page

Before designing or rebuilding a page:

1.  Inspect the current website and existing screens.
2.  Identify the product's audience, primary user journey, and main
    conversion/action.
3.  Review existing brand assets, logo, colors, fonts, and components.
4.  Check whether a design system already exists.
5.  If a reference website is supplied, study its layout, hierarchy,
    interactions, and motion. Use it as inspiration, not as permission
    to copy its brand or assets.
6.  Define the page sections and content hierarchy before writing
    components.

Do not invent a new visual identity for an existing product unless
requested.

## 3.3 Layout and spacing

-   Use a consistent spacing scale rather than arbitrary values.
-   Align content to a clear grid.
-   Use consistent page gutters and section spacing.
-   Set readable content widths for text-heavy sections.
-   Use whitespace to establish hierarchy and separate content groups.
-   Avoid unnecessary borders, cards, shadows, and nested containers.
-   Keep repeated elements aligned and consistently sized.
-   Prevent content from touching viewport edges on mobile.

Suggested spacing tokens (adapt to the existing design):

| Token | Value |
|---|---|
| `space-1` | 4px |
| `space-2` | 8px |
| `space-3` | 12px |
| `space-4` | 16px |
| `space-6` | 24px |
| `space-8` | 32px |
| `space-12` | 48px |
| `space-16` | 64px |
| `space-20` | 80px |

## 3.4 Typography

-   Use a clear type scale with a limited number of font sizes and
    weights.
-   Keep headings visually distinct from body content.
-   Use comfortable line-height and readable line lengths.
-   Avoid too many font families or decorative fonts.
-   Use the brand's existing fonts when available.
-   Do not use large headings everywhere; preserve hierarchy.
-   Ensure text remains readable on mobile.

## 3.5 Color system

Define and reuse semantic color tokens:

-   Primary: main brand action and emphasis.
-   Secondary: supporting brand elements.
-   Background: page and surface backgrounds.
-   Surface: cards, panels, menus, and dialogs.
-   Text primary: main readable content.
-   Text secondary: supporting information.
-   Border: dividers and outlines.
-   Success: completed or successful states.
-   Warning: caution states.
-   Error: invalid or failed states.
-   Info: neutral informational states.

Rules:

-   Reuse tokens; do not scatter arbitrary hex values through
    components.
-   Maintain accessible contrast.
-   Use status colors consistently.
-   Do not use color alone to communicate meaning.
-   Avoid excessive gradients and saturated colors unless they are part
    of the brand.

## 3.6 Buttons and actions

Define consistent primary, secondary, tertiary, and destructive button
styles.

Every interactive control must have:

-   Default state.
-   Hover state where applicable.
-   Keyboard focus state.
-   Active/pressed state.
-   Disabled state.
-   Loading state when an operation takes time.

Rules:

-   Button text must clearly describe the action.
-   Use one visually dominant primary action per section where possible.
-   Do not make decorative elements look clickable.
-   Do not use a button when the action is actually navigation; use a
    link.
-   Prevent repeated submissions while a request is pending.

## 3.7 Forms and input fields

-   Use visible labels; placeholders are not a replacement for labels.
-   Group related fields logically.
-   Show required and optional fields clearly.
-   Put validation feedback near the relevant field.
-   Preserve entered values when submission fails.
-   Use the correct input type and autocomplete attributes.
-   Make error messages specific and actionable.
-   Ensure form controls are usable by keyboard and on touch screens.

## 3.8 Cards, tables, navigation, and dialogs

-   Use cards only when they help group related information.
-   Keep card padding, radius, and elevation consistent.
-   Tables must remain readable on narrow screens; use a deliberate
    responsive strategy.
-   Navigation should clearly indicate the current location.
-   Menus and dialogs must support keyboard interaction and sensible
    focus behavior.
-   Dialogs should have a clear title, purpose, close action, and
    appropriate dismissal behavior.
-   Do not place critical information only inside hover interactions.

## 3.9 Images, icons, and assets

-   Use assets that fit the product's visual identity.
-   Prefer real product imagery or approved assets over unrelated stock
    visuals.
-   Maintain consistent icon style and sizing.
-   Do not mix filled and outline icon styles without a reason.
-   Avoid emoji as a replacement for production UI icons.
-   Prevent image stretching and unexpected cropping.
-   Provide appropriate alt text.

## 3.10 Motion and animation

-   Motion should explain state changes, guide attention, or improve
    spatial understanding.
-   Keep transitions purposeful and consistent.
-   Avoid excessive parallax, bouncing, looping, or distracting effects.
-   Do not delay important actions with animation.
-   Respect `prefers-reduced-motion`.
-   Ensure animation does not cause layout shifts or block interaction.
-   For scroll-based effects, verify touch devices, performance, and
    fallback behavior.

## 3.11 Responsive breakpoints

Use the project's existing breakpoints when available. If none exist,
establish a small, consistent set and document it. Example starting
points:

| Viewport | Intended layout |
|---|---|
| Small mobile: below 480px | Single column, compact navigation |
| Large mobile: 480–767px | Flexible single column |
| Tablet: 768–1023px | Adapted grid and navigation |
| Desktop: 1024–1439px | Full layout |
| Wide desktop: 1440px and above | Constrained content width |

These are guidance values, not hard requirements. Test the actual layout
between breakpoints, not only at the exact widths shown.

## 3.12 Required UI states

For each data-driven screen, consider and implement the relevant states:

-   Initial state.
-   Loading state.
-   Loaded state.
-   Empty state.
-   Error state.
-   Disabled state.
-   Success/confirmation state.
-   Permission or unauthenticated state, where relevant.

A page is not complete if it only looks correct with ideal sample data.

------------------------------------------------------------------------

## 3.13 Project-specific design tokens (implemented in code vs brief)

### Brand tokens (verified in `src/styles/variables.css`)
- **Cream:** `--cream: #FAF6EE` (Warm luxury backdrop and frame)
- **Deep Navy:** `--navy: #0A1A3A` (Primary text, luxury cards, dark contrast)
- **Royal Blue:** `--royal-blue: #1F4FD8` (Primary brand interactive color, accents)
- **Sky Accent:** `--sky-accent: #4FA8D8` (Atmospheric highlight, hover accents)
- **Champagne Gold:** `--champagne-gold: #D9B76E` (Luxury accent, arrow fills, borders)
- **Peach Glow:** `--peach-glow: #F5C9A8` (Warm sunset glow and atmospheric gradient)
- **Pure White:** `--white: #FFFFFF` (Card surfaces, clean pill buttons)

### Typography tokens (verified in `src/styles/variables.css` & `src/index.css`)
- **Display Sans:** `--font-display: "Outfit", system-ui, -apple-system, sans-serif` (Thin geometric display sans for wordmarks, headlines, and luxury branding)
- **Interface Sans:** `--font-sans: "Inter", system-ui, -apple-system, sans-serif` (Clean sans for body text, UI controls, and data tables)
- **Fluid clamp type scale:**
  - `--text-display-hero: clamp(2.8rem, 8vw, 7.5rem)`
  - `--text-h1: clamp(2.2rem, 5vw, 3.8rem)`
  - `--text-h2: clamp(1.8rem, 3.5vw, 2.6rem)`
  - `--text-h3: clamp(1.25rem, 2vw, 1.6rem)`
  - `--text-body: clamp(0.9rem, 1.2vw, 1.05rem)`

### Shape, Elevation, and Motion Tokens (`src/styles/variables.css`)
- **Radii:** `--radius-pill: 999px`, `--radius-card: 20px`, `--radius-sm: 8px`
- **Shadows:**
  - `--shadow-sm: 0 2px 10px rgba(10, 26, 58, 0.06)`
  - `--shadow-md: 0 8px 30px rgba(10, 26, 58, 0.12)`
  - `--shadow-lg: 0 20px 50px rgba(10, 26, 58, 0.18)`
- **GSAP Easing curves:**
  - `--ease-power3-out: cubic-bezier(0.215, 0.61, 0.355, 1)`
  - `--ease-power2-in-out: cubic-bezier(0.455, 0.03, 0.515, 0.955)`

### Legacy/fallback palette tokens (verified in `src/styles/variables.css`)
- `--teal`: `#1b9aaa` (Legacy light theme interactive primary)
- `--coral`: `#f2674a` (Legacy AI chat FAB and danger accents)
- `--sand`: `#f7f3ea` (Legacy alternate surface)
- `--gold`: `#e9a820` (Legacy gold accent)
- `--grey`: `#5b6770` (Legacy muted subtitle color)

### Implemented tokens verified in code

#### 1. Color Palette Tokens (`src/styles/variables.css`)
- `--navy`: `#0b3c5d` (Primary header, footer, brand surfaces)
- `--teal`: `#1b9aaa` (Primary interactive color in light theme)
- `--coral`: `#f2674a` (Accent action color, AI chat FAB, progress fill)
- `--sand`: `#f7f3ea` (Alternate surface / warm light background)
- `--gold`: `#e9a820` (Accent gold)
- `--grey`: `#5b6770` (Muted text / subtitle color)

#### 2. Theme Tokens (`src/styles/theme.css`)
- **Light Theme (`:root, [data-theme="light"]`):**
  - `--bg`: `#ffffff`
  - `--surface`: `#ffffff`
  - `--surface-alt`: `var(--sand)` (`#f7f3ea`)
  - `--text`: `#1c2a33`
  - `--muted`: `var(--grey)` (`#5b6770`)
  - `--border`: `#dde4e8`
  - `--primary`: `var(--teal)` (`#1b9aaa`)
  - `--primary-contrast`: `#ffffff`
- **Dark Theme (`[data-theme="dark"]`):**
  - `--bg`: `#0d1b24`
  - `--surface`: `#13262f`
  - `--surface-alt`: `#172f3a`
  - `--text`: `#eaf2f5`
  - `--muted`: `#9fb2bb`
  - `--border`: `#25414d`
  - `--primary`: `#31b7c7`
  - `--primary-contrast`: `#06202a`

#### 3. Status and Feedback Colors (`src/styles/global.css`)
- Danger / Error text and buttons: `#c0392b` (`.btn.danger`, `.field .error`)
- Error alert background: `#fde4df`, text: `#8a2a1a` (`.alert`)
- Success alert background: `#dff3e6`, text: `#1d6b3a` (`.alert.success`)
- Lead Score Badge Hot: background `#fde4df`, text `#b3361f` (`.badge.hot`)
- Lead Score Badge Warm: background `#fff1cf`, text `#8a5a00` (`.badge.warm`)
- Lead Score Badge Cold: background `#e0f0f3`, text `#0b5d6a` (`.badge.cold`)
- WhatsApp FAB background: `#25d366` (`.fab.wa`)

#### 4. Typography (`src/index.css` & `src/styles/variables.css`)
- External font imports (`src/index.css`): Google Fonts: Inter (400, 500, 600) and Poppins (500, 600, 700)
- Heading font: `--font-heading: "Poppins", system-ui, sans-serif` (`src/styles/variables.css`)
- Body font: `--font-body: "Inter", system-ui, sans-serif` (`src/styles/variables.css`)
- Heading line-height and margin: `line-height: 1.5; margin: 0 0 .5rem;` (`src/styles/global.css`)
- Brand header size: `20px`, weight: `700` (`.brand` in `src/styles/global.css`)
- Statistic metric size: `28px` (`.stat strong` in `src/styles/global.css`)
- Field labels / badges / errors size: `12px - 14px` (`src/styles/global.css`)

#### 5. Layout, Spacing, and Elevation (`src/styles/variables.css` & `src/styles/global.css`)
- Border radius: `--radius: 12px` (`src/styles/variables.css`)
- Elevation / Box shadow: `--shadow: 0 4px 18px rgba(11, 60, 93, 0.1)` (`src/styles/variables.css`)
- Max container width: `width: min(1180px, 92%); margin: 0 auto;` (`src/styles/global.css`)
- Section padding: `48px 0` (`.section` in `src/styles/global.css`)
- Hero padding: `64px 0` (`.hero` in `src/styles/global.css`)
- Footer padding: `32px 0` (`.footer` in `src/styles/global.css`)
- Grid gap: `gap: 20px` (`.grid` in `src/styles/global.css`)
- Row gap: `gap: 12px` (`.row` in `src/styles/global.css`)
- Card body padding: `padding: 16px` (`.card-body` in `src/styles/global.css`)
- Button sizing:
  - Standard button: `min-height: 44px; padding: 0 18px; border-radius: 10px; font-size: 15px; font-weight: 600;` (`.btn` in `src/styles/global.css`)
  - Small button (`.btn.sm`): `min-height: 34px; padding: 0 12px; font-size: 13px;` (`src/styles/global.css`)
- Form inputs: `min-height: 44px; padding: 8px 12px; border-radius: 10px; border: 1px solid var(--border);` (`.field input` in `src/styles/global.css`)
- Discrete spacing scale tokens (`space-1` through `space-20` as CSS variables): `Not verified` (the current codebase uses literal pixel values in `global.css` rather than defined CSS variable tokens).

#### 6. Breakpoints (`src/styles/global.css`)
- Media query: `@media (max-width: 800px)` in `src/styles/global.css` (admin layout collapses to single column `grid-template-columns: 1fr`, and `.sidebar` switches to horizontal scrolling navigation).
- Other breakpoints: `Not verified` (no explicit media queries for 480px, 768px, 1024px, 1200px, or 1440px exist in CSS files; responsive adaptation on public pages relies on fluid grid rules `repeat(auto-fill, minmax(260px, 1fr))` and flexible containers `width: min(1180px, 92%)`).
