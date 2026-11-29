# Trueway Exports — Phase 2: UI/UX and Design System Specification

**Project:** Trueway Exports International Web Platform  
**Phase:** Phase 2 (Design System, Wireframes & Animation Specifications)  
**Status:** Submitted for Review and Approval  
**Date:** November 2026  

---

## 1. Design Direction & Core Philosophy

The design philosophy balances **corporate trustworthiness** with **modern international trade dynamism**. Trueway Exports conveys institutional stability, certified quality, and seamless global logistics.

### Core Visual Principles
1. **Clean & Uncluttered:** Generous white space, avoiding heavy dark backgrounds or over-saturated gradients.
2. **Authority & Luxury:** Navy and Muted Gold communicate high-tier international trade reliability.
3. **Information Clarity:** Technical specifications for minerals and commodities must be structured in crisp, high-contrast tables.
4. **Performance & Accessibility:** Zero layout shifts, accessible contrast (WCAG AA/AAA compliant), and automatic reduced-motion adaptations.

---

## 2. Color System

| Token Name | Hex Code | Tailwind Representation | Purpose & Application |
|---|---|---|---|
| **Deep Navy** | `#102A43` | `navy-900` / `brand-navy` | Primary brand color, headers, navbar on scroll, dark buttons, strong typography |
| **Muted Gold** | `#D6A65D` | `gold-500` / `brand-gold` | Accent color, primary CTA buttons, trade route arcs, focus borders, active indicators |
| **Warm Ivory** | `#F5F3EE` | `ivory-100` / `brand-ivory` | Main background color; softer on the eyes than pure `#FFFFFF`, giving a premium feel |
| **Forest Green** | `#356859` | `green-800` / `brand-green` | Agricultural and sustainability accents, organic certifications, success badges |
| **Charcoal** | `#263445` | `charcoal-800` / `brand-text`| Primary body text, labels, specifications tables |
| **Muted Slate** | `#627D98` | `slate-500` | Subtitles, meta information, secondary text, border outlines |
| **Pure White** | `#FFFFFF` | `white` | Content cards, modal surfaces, table row backgrounds |
| **Border Soft** | `#E2E8F0` | `gray-200` | Card borders, table dividers, input field borders |

---

## 3. Typography Hierarchy

### Typefaces
- **Primary Display Font (Headings):** **Manrope** (Google Fonts) — Geometric, modern, friendly yet corporate.
- **Secondary Body Font (Text & Tables):** **Inter** (Google Fonts) — Highly legible at all sizes, optimal for technical datasheets.

### Type Scale

| Level | Font & Weight | Size / Line Height (Desktop) | Size / Line Height (Mobile) | Usage |
|---|---|---|---|---|
| **Display Hero** | Manrope Bold (700) | 56px / 1.15 | 36px / 1.2 | Homepage Hero headline |
| **Heading 1 (H1)** | Manrope Bold (700) | 42px / 1.2 | 28px / 1.25 | Page titles, major section headers |
| **Heading 2 (H2)** | Manrope SemiBold (600) | 32px / 1.3 | 24px / 1.3 | Card group headings, feature titles |
| **Heading 3 (H3)** | Manrope SemiBold (600) | 22px / 1.4 | 18px / 1.4 | Product names, step titles |
| **Body Large** | Inter Regular (400) | 18px / 1.6 | 16px / 1.5 | Hero intros, lead paragraphs |
| **Body Regular** | Inter Regular (400) | 16px / 1.5 | 15px / 1.5 | General paragraph text, descriptions |
| **Body Small / Specs** | Inter Medium (500) | 14px / 1.4 | 13px / 1.4 | Table data, badge labels, form inputs |
| **Caption / Meta** | Inter Regular (400) | 12px / 1.4 | 12px / 1.4 | Footnotes, legal text, image captions |

---

## 4. Layout Grid & Spacing System

- **Container Max Width:** `1280px` (`max-w-7xl` centered with `mx-auto px-4 sm:px-6 lg:px-8`).
- **Base Grid:** 8px baseline (`p-2 = 8px`, `p-4 = 16px`, `p-6 = 24px`, `p-8 = 32px`, `p-12 = 48px`, `p-16 = 64px`).
- **Section Spacing:**
  - Desktop: `py-20` (80px top/bottom)
  - Tablet: `py-14` (56px top/bottom)
  - Mobile: `py-10` (40px top/bottom)
- **Corner Radii:**
  - Badges/Pills: `rounded-full` (9999px)
  - Buttons & Inputs: `rounded-lg` (8px)
  - Content Cards: `rounded-xl` (12px)
  - Modals & Feature Boxes: `rounded-2xl` (16px)
- **Shadows:**
  - Default Card: `0 4px 20px -2px rgba(16, 42, 69, 0.05)`
  - Hover Card: `0 12px 30px -4px rgba(16, 42, 69, 0.12)`
  - Modal: `0 24px 48px -12px rgba(16, 42, 69, 0.25)`

---

## 5. Component Library Specifications

### 5.1 Navigation Bar (Global)
- **State 1 (At Top of Page):** Transparent background, crisp contrast, white text or dark text matching hero backdrop.
- **State 2 (Scrolled > 50px):** Sticky with frosted glass effect (`bg-white/95 backdrop-blur-md border-b border-gray-100 shadow-sm`).
- **Elements:**
  - Logo: Trueway Exports text logo with stylized globe/transit mark.
  - Links: Home, About Us, Products (Dropdown: Minerals & Agricultural), Exports, Imports, Global Presence, Contact.
  - Action Button: "Request a Quote" (Muted Gold button with hover glow).
  - Mobile: Hamburger toggle opening slide-out drawer from right.

### 5.2 Product Card
- **Layout:**
  - Aspect Ratio 4:3 image container with subtle zoom on hover (`scale-105 transition-transform duration-500`).
  - Category Badge at top left (`Forest Green` for Agricultural, `Deep Navy` for Minerals).
  - Product Name (H3, Manrope).
  - Key specifications summary (e.g., "Origin: Kerala, India | Grade: High Purity").
  - Actions: "View Specifications" secondary link and "Quick Inquiry" icon button.

### 5.3 Interactive 3D Globe Section
- **Visuals:** 
  - Dark Navy or Ivory background canvas with smooth Three.js globe.
  - India marked as origin pin with pulsing concentric wave animation.
  - Arcs connecting India to key trade regions (Middle East, SE Asia, Europe, Africa).
  - Destination hover tooltips displaying port/region overview.
  - Fallback: High-resolution SVG world map with pulse markers for reduced-motion or low-spec devices.

### 5.4 Inquiry / RFQ Modal & Form
- **Form Architecture:**
  - Clean 2-column grid on desktop, 1-column on mobile.
  - Fields: Full Name, Company, Business Email, Phone (with international country dialer), Country, Product Selection, Estimated Quantity, Target Port, Message.
  - Instant client-side validation with clear, non-aggressive inline helper messages.
  - Anti-spam honeypot + rate limiter.

---

## 6. Detailed Wireframes

### 6.1 Homepage Wireframe

```
+-----------------------------------------------------------------------------------+
|  [Logo: TRUEWAY EXPORTS]     Home  About  Products(v)  Exports  Global  Contact   [Request Quote]  |
+-----------------------------------------------------------------------------------+
|                                                                                   |
|  [Badge: Verified Indian Export House]                                             |
|  Bridging Global Markets with Premium Commodities & Minerals                      |
|  Ethically sourced from India, delivered reliably worldwide.                      |
|                                                                                   |
|  [Explore Products (Gold)]    [Request a Quote (Outline)]                         |
|                                                                                   |
|  [Metrics Row: 100% Quality Inspected | Multi-Continent Trade | Fast Customs Support] |
+-----------------------------------------------------------------------------------+
|  FEATURED COMMODITY VERTICALS                                                     |
|  +---------------------------+  +---------------------------+  +----------------+ |
|  | Industrial Minerals       |  | Agricultural Produce      |  | Custom Cargo   | |
|  | - Activated Carbon        |  | - Semi-Husked Coconuts    |  | Consolidated   | |
|  | - Quartz & Iron Oxide     |  | - Fresh Bananas           |  | Containers     | |
|  | [View Minerals ->]        |  | [View Agricultural ->]    |  | [Inquire ->]   | |
|  +---------------------------+  +---------------------------+  +----------------+ |
+-----------------------------------------------------------------------------------+
|  GLOBAL REACH & TRADE CORRIDORS (Interactive 3D Earth)                            |
|                                                                                   |
|         .---.                                  [Trade Hubs Info Box]              |
|        /     \     == India Origin Pin ==      * Middle East (GCC Hub)            |
|       |   O   |  ---------> Outbound Arcs      * Southeast Asia                   |
|        \     /                                 * Europe Trade Corridors           |
|         '---'                                  [Download Trade Capabilities PDF]  |
+-----------------------------------------------------------------------------------+
|  WHY TRADE WITH TRUEWAY EXPORTS                                                   |
|  [1. Strict Quality Testing]  [2. Direct Source Pricing]  [3. Port Logistics]    |
+-----------------------------------------------------------------------------------+
|  4-STEP EXPORT PROCESS                                                            |
|  (1) Requirement & RFQ -> (2) Sample & Lab Report -> (3) Production & QC -> (4) Port Loading |
+-----------------------------------------------------------------------------------+
|  HAVE AN INQUIRY? LET'S TALK TRADE                                                |
|  [Fast Response within 24 Hours]  [Quick Inquiry Form Snippet]                     |
+-----------------------------------------------------------------------------------+
|  FOOTER (Addresses: Kerala, India & Kuwait | Products | Certifications | Copyright) |
+-----------------------------------------------------------------------------------+
```

### 6.2 Product Details Page Wireframe (`/products/[slug]`)

```
+-----------------------------------------------------------------------------------+
|  Breadcrumbs: Home > Products > Minerals > Activated Carbon                       |
+-----------------------------------------------------------------------------------+
|  [Product Gallery: 4:3 Main Image] |  ACTIVATED CARBON (COCONUT SHELL / WOOD)    |
|  [Thumb 1] [Thumb 2] [Thumb 3]     |  Category: Industrial Minerals              |
|                                    |  Origin: India                              |
|                                    |                                             |
|                                    |  High surface area, superior adsorption.    |
|                                    |                                             |
|                                    |  [Request Quotation for this Product]       |
|                                    |  [Download Technical Datasheet (PDF)]       |
+-----------------------------------------------------------------------------------+
|  TECHNICAL SPECIFICATIONS TABLE                                                   |
|  +-----------------------------+------------------------------------------------+ |
|  | Parameter                   | Standard Specification Value                   | |
|  +-----------------------------+------------------------------------------------+ |
|  | Base Raw Material           | Selected Coconut Shell / Wood                  | |
|  | Iodine Number (mg/g)        | 900 - 1150 min (as per customer requirement)   | |
|  | Moisture Content            | 5% Max                                         | |
|  | Total Ash Content           | 3% - 5% Max                                    | |
|  | Hardness                    | 95% - 98% Min                                  | |
|  | Standard Packaging          | 25 Kg PP Bags / 500 Kg Jumbo Bags with pallets | |
|  +-----------------------------+------------------------------------------------+ |
+-----------------------------------------------------------------------------------+
|  APPLICATIONS & USE CASES                                                         |
|  * Water Filtration & Purification      * Gold Recovery & Industrial Metallurgy   |
|  * Air & Gas Treatment Systems          * Food & Beverage Decolorization          |
+-----------------------------------------------------------------------------------+
|  RELATED COMMODITIES (Quartz | Manganese Ore | Red Iron Oxide)                    |
+-----------------------------------------------------------------------------------+
```

---

## 7. Animation & Motion Design Guidelines

### 7.1 Motion Parameters
- **Scroll Reveal:** `opacity: 0, y: 24px` transitioning to `opacity: 1, y: 0` with duration `0.6s`, easing `cubic-bezier(0.16, 1, 0.3, 1)` (ease-out-expo).
- **Stagger:** Stagger child cards by `0.08s` for natural cascade.
- **Button Hover:** Smooth scale `1.02` with slight box-shadow expansion over `0.2s`.
- **Card Hover:** Lift `translate-y(-4px)` with enhanced soft shadow over `0.3s`.

### 7.2 Interactive Globe Parameters
- **Idle Auto-Rotation:** Slow continuous rotation `0.0015 radians/frame` along the Y-axis.
- **Interaction:** Smooth damping on manual drag/rotation; stops auto-rotation while user is actively inspecting a marker.
- **Arc Motion:** Animated particle dashes moving along the bezier curves from India outwards to international ports.

### 7.3 Accessibility Rules (`prefers-reduced-motion`)
```css
@media (prefers-reduced-motion: reduce) {
  * {
    animation-duration: 0.01ms !important;
    animation-iteration-count: 1 !important;
    transition-duration: 0.01ms !important;
    scroll-behavior: auto !important;
  }
}
```
When reduced motion is requested:
- 3D Globe renders static without automatic rotation or pulsating arcs.
- Scroll reveal animations appear immediately at full opacity without translation offsets.

---

## 8. Summary of Phase 2 Checks

| Check Item | Status | Verified Details |
|---|---|---|
| **Color System Contrast** | Verified | Navy/Charcoal against Ivory/White meets WCAG AAA standards (>7:1 ratio). Muted Gold on Navy meets WCAG AA (>4.5:1 ratio). |
| **Responsive Grid** | Defined | Breakpoints for Mobile (360px+), Tablet (768px+), Desktop (1024px+), and Wide Screens (1440px+). |
| **Component Consistency** | Defined | Uniform padding, corner radius, and button hierarchy across all pages. |
| **Accuracy to Prompt** | Verified | No fake certifications used; realistic specification tables planned. |

---

## 9. Approval Gate

> **Approval Required to proceed to Phase 3:**
>
> Phase 3 involves initializing the project repository structure and building the **Homepage Frontend** according to these approved UI/UX specifications.
>
> Please confirm with: **"Approved, proceed to Phase 3"** or provide feedback/modifications.
