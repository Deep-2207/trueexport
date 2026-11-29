# Trueway Exports — Phase 1: Research, Planning, and Architecture Report

**Project:** Modern, Responsive Import & Export Website  
**Phase:** Phase 1 (Research, Planning & Proposed Architecture)  
**Status:** Ready for Review & Approval  
**Date:** November 2026  

---

## 1. Executive Summary

This document establishes the architectural foundation, sitemap, technology choices, database structure, design specifications, and phased roadmap for building the new **Trueway Exports** web platform. 

In strict adherence to the project guidelines:
- **No implementation code** is written in Phase 1.
- All factual data collected from verified sources is isolated from placeholders.
- A balanced hybrid design combines the content clarity of [truewayexports.com](https://truewayexports.com/) with the modern visual dynamism and interactive global trade presence inspired by [truevalueexports.co.in](https://www.truevalueexports.co.in/).

---

## 2. Reference Websites Analysis

### 2.1 Reference 1: Trueway Exports (`truewayexports.com`)
*Primary focus: Content structure, product catalog, and business profile.*

- **Observed Verified Facts:**
  - **Company Profile:** An established Indian export/import firm located in Kerala (Kavummannam P.O, Kalpetta, Wayanad, Kerala - 673121, India).
  - **Communication Channels:** `info@truewayexports.com`, Phone: `+91 9847061223`, `+965 9894 5577`.
  - **Key Product Verticals:**
    - *Minerals & Industrial:* Activated Carbon (Coconut-shell & Wood-based grades), Quartz (White CIE Brightness >80, Sp. Gravity ~2.70), Red Iron Oxide, Manganese Ore (0.0 to 6.3mm sizing).
    - *Agricultural Produce:* Semi-Husked Coconuts, Fresh Bananas, Seasonal Vegetables.
  - **Current Limitations:** Static design, basic layout, lack of interactive visual storytelling, minimal lead capture workflow.

### 2.2 Reference 2: True Value Exports (`truevalueexports.co.in`)
*Primary focus: Visual presentation, motion, and global trade credibility.*

- **Observed Visual Strengths:**
  - Dynamic hero section conveying scale and maritime logistics.
  - Interactive international reach visualization showcasing trade routes across continents.
  - Modern cards, statistics counters, and clean micro-interactions.
  - Strong trust signals, transparent shipment processes, and prominent quotation CTAs.
- **Improvements Planned for Trueway Exports:**
  - Higher performance score by using lightweight 3D/Canvas rendering for the Earth globe instead of heavy, unoptimized assets.
  - Refined luxury color palette (Deep Navy, Muted Gold, Warm Ivory, Forest Green).
  - Full adherence to accessibility (`prefers-reduced-motion`, WCAG AAA/AA contrast).

---

## 3. Information Architecture & Sitemap

### 3.1 Page Inventory
1. **Home (`/`)**: High-impact hero, verified stats, company introduction, category highlights, featured products, interactive 3D Earth trade map, value proposition, sourcing/quality guarantee, quotation banner, contact snapshot, footer.
2. **About Us (`/about`)**: Company vision, heritage, management message, ethical trade commitment, quality standards, infrastructure.
3. **Products Catalog (`/products`)**: Filterable product catalog (by category, export/import type, application), search bar, instant inquiry trigger.
4. **Product Details (`/products/[slug]`)**: Technical specifications table, packaging details, minimum order quantity (MOQ) indicators, downloadable PDF datasheet, inquiry CTA.
5. **Exports (`/exports`)**: Export capabilities, ports of loading (e.g., Cochin/Kochi port), packaging standards, container consolidation.
6. **Imports (`/imports`)**: Sourcing global commodities for domestic industries, quality inspection processes.
7. **Global Presence (`/global-presence`)**: Full-screen interactive 3D Globe with origin (India) and destination routes, trade partner regions.
8. **Request a Quote (`/quote`)**: Multi-step or streamlined RFQ form with specification uploads and product selector.
9. **Contact Us (`/contact`)**: Interactive map, official office addresses (Kerala, Kuwait), phone numbers, inquiry form, operational hours.
10. **Trade Insights / Blog (`/blog`)**: Market trends, mineral specifications, agricultural export news, export regulations.
11. **Privacy Policy (`/privacy`)** & **Terms and Conditions (`/terms`)**: Legal compliance.

### 3.2 User Journeys
```
[Visitor / International Buyer]
      │
      ├─► Lands on Home ──► Explores Interactive Globe ──► Browses Products (e.g., Activated Carbon)
      │                                                           │
      │                                                           ▼
      │                                                  Views Tech Specs Table
      │                                                           │
      └─► Clicks "Request Quote" ◄────────────────────────────────┘
                 │
                 ▼
          Fills RFQ Form (Quantity, Port of Destination, Product)
                 │
                 ▼
          Automated Confirmation Email & Database Entry (Admin Dashboard Alert)
```

---

## 4. Recommended Technology Stack

| Layer | Chosen Technology | Rationale |
|---|---|---|
| **Frontend Framework** | **React 19 + TypeScript** (or Next.js 15) | Type safety, component modularity, high performance, and rapid UI development. |
| **Styling** | **Tailwind CSS v4** | Clean utility architecture, zero runtime overhead, responsive design tokens. |
| **Animation & Motion** | **GSAP (GreenSock)** + **Framer Motion** | Industry standard for smooth scroll triggers, timelines, and stagger effects. |
| **Interactive Globe** | **Three.js** / **Globe.gl** | Lightweight canvas-based 3D Earth, custom trade route arcs, smooth orbit controls, fallback 2D SVG map for low-power mobile. |
| **Icons & Media** | **Lucide Icons** | Clean, modern, accessible vector iconography. |
| **Backend & API** | **Laravel 11 (REST API)** | Robust MVC, built-in authentication (Sanctum), Eloquent ORM, secure email queues, and clean API routing. |
| **Database** | **MySQL 8.0+** | ACID-compliant relational storage for structured catalogs, quotes, and audit logs. |
| **Admin Panel** | **Custom React Admin** (or Filament PHP / Inertia) | Secure role-based management of inquiries, products, blogs, and settings. |

---

## 5. Proposed Folder Structure

```
trueway-exports/
├── frontend/
│   ├── public/
│   │   ├── images/
│   │   │   ├── products/
│   │   │   └── hero/
│   │   └── data/
│   ├── src/
│   │   ├── assets/
│   │   ├── components/
│   │   │   ├── common/           # Navbar, Footer, Button, Card, Modal
│   │   │   ├── globe/            # Interactive 3D Earth, Shaders, Fallback
│   │   │   ├── hero/             # Dynamic banner with parallax and CTAs
│   │   │   ├── home/             # WhyUs, Stats, Sourcing, FeaturedProducts
│   │   │   ├── products/         # Filter, Grid, ProductSpecsTable, DetailView
│   │   │   └── inquiry/          # QuoteModal, RFQForm, ValidationSchemas
│   │   ├── hooks/                # useMediaQuery, useGlobeData, useScrollProgress
│   │   ├── pages/                # Home, About, Products, Details, Contact, etc.
│   │   ├── services/             # API client, inquiry submission, product fetches
│   │   ├── styles/               # Tailwind tokens, typography, custom scrollbars
│   │   └── types/                # Product, Inquiry, Category, Route types
│   ├── package.json
│   └── tsconfig.json
├── backend/
│   ├── app/
│   │   ├── Http/Controllers/Api/ # ProductController, InquiryController, SettingController
│   │   ├── Models/               # Product, Category, Inquiry, Destination
│   │   └── Notifications/        # InquiryReceivedNotification
│   ├── database/
│   │   ├── migrations/           # Structured relational tables
│   │   └── seeders/              # Verified products and categories
│   ├── routes/
│   │   └── api.php               # Public and Admin endpoints
│   └── composer.json
└── docs/
    └── Phase_1_Planning_Report.md
```

---

## 6. Database Schema Design (MySQL)

```
┌─────────────────────────┐       ┌─────────────────────────┐
│       categories        │       │        products         │
├─────────────────────────┤       ├─────────────────────────┤
│ id (PK)                 │◄──┐   │ id (PK)                 │
│ name                    │   └───┤ category_id (FK)        │
│ slug (Unique)           │       │ name                    │
│ type (export/import)    │       │ slug (Unique)           │
│ description             │       │ short_description       │
│ is_active               │       │ specifications (JSON)   │
└─────────────────────────┘       │ packaging_details       │
                                  │ moq_indicator           │
                                  │ origin_country          │
                                  │ is_featured             │
                                  │ is_active               │
                                  └───────────┬─────────────┘
                                              │ 1
                                              │ hasMany
                                              ▼ N
┌─────────────────────────┐       ┌─────────────────────────┐
│        inquiries        │       │     product_images      │
├─────────────────────────┤       ├─────────────────────────┤
│ id (PK)                 │       │ id (PK)                 │
│ inquiry_number (Unique) │       │ product_id (FK)         │
│ full_name               │       │ image_url               │
│ company_name            │       │ is_primary              │
│ email                   │       │ sort_order              │
│ phone                   │       └─────────────────────────┘
│ country                 │
│ product_id (FK, Nullable│
│ inquiry_type            │
│ quantity                │
│ message                 │
│ status (new/read/closed)│
│ internal_notes          │
└─────────────────────────┘
```

---

## 7. Design System & Visual Direction

### 7.1 Color Palette
- **Deep Navy (`#102A43`):** Primary base, header, corporate authority.
- **Muted Gold (`#D6A65D`):** Accent, highlights, CTA badges, global trade routes.
- **Warm Ivory (`#F5F3EE`):** Clean, neutral background; replaces harsh pure gray.
- **Forest Green (`#356859`):** Represents agricultural exports, sustainability, quality assurance.
- **Charcoal (`#263445`):** High-readability body typography.
- **White (`#FFFFFF`):** Card backgrounds and contrast elements.

### 7.2 Typography
- **Headings:** Manrope (Semi-Bold / Bold, 600-700 weight).
- **Body & Data Tables:** Inter (Regular / Medium, 400-500 weight).

### 7.3 Motion & Interaction Principles
1. **Purposeful:** Animations guide the user towards product exploration and quotation.
2. **Accessible:** Automatic check for `window.matchMedia('(prefers-reduced-motion: reduce)')`. If enabled, 3D animations revert to static high-resolution visuals.
3. **Performance First:** 60 FPS target. Lazy-loading of Three.js canvas when scrolled into view.

---

## 8. Missing Information, Assumptions & Risk Mitigation

| Item | Status | Action / Placeholder Strategy |
|---|---|---|
| **Client Testimonials & Logos** | Not verified | **Rule:** Zero fake logos. Replace with verified vendor process badges ("Strict Sourcing", "Containerized Logistics"). |
| **Exact Country Trade Volume** | Not verified | Display trade corridors (India ➔ Middle East, Southeast Asia, Europe) as illustrative global connection corridors until exact shipping manifests are provided. |
| **Product Lab Certificates** | Pending owner upload | Provide a clean "Certificate of Analysis available upon request" tag on product sheets. |
| **Hosting Environment** | To be confirmed | Stack is architected to run on standard VPS, cPanel with Node/PHP, or modern containerized cloud (Docker/Vercel/DigitalOcean). |

---

## 9. Phased Development Roadmap

1. **Phase 1: Research, Planning & Architecture** ➔ *[CURRENT - Delivered]*
2. **Phase 2: UI/UX & Design System** ➔ Wireframes, component specifications, color/typography tokens. *(Requires explicit Phase 1 approval).*
3. **Phase 3: Homepage Frontend** ➔ Hero, Navbar, Categories, Footer, and responsive layout.
4. **Phase 4: Remaining Frontend Pages** ➔ About, Exports, Imports, Contact, RFQ page.
5. **Phase 5: Product Catalogue** ➔ Filterable catalog, specification tables, search, detail pages.
6. **Phase 6: Backend & Database** ➔ Laravel REST API, migrations, seeds, form handling.
7. **Phase 7: Admin Panel** ➔ Authentication, product manager, inquiry tracker.
8. **Phase 8: Inquiry Workflow** ➔ Automated email notifications, export to CSV/Excel.
9. **Phase 9: Interactive Globe & Advanced Motion** ➔ 3D Three.js Earth with trade arcs and India origin pin.
10. **Phase 10: SEO, Security & Testing** ➔ Meta tags, Schema markup, security audits, lighthouse performance.
11. **Phase 11: Deployment** ➔ Production build, SSL setup, final smoke tests.

---

## 10. Approval Gate

> **Notice:** Under the project guidelines, no code implementation begins until Phase 1 deliverables are reviewed and accepted.
>
> To proceed to Phase 2 (UI/UX and Design System), please confirm with:  
> **"Yes, start with this plan"** or provide feedback/modifications.
