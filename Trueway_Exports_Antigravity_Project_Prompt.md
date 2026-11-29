# Trueway Exports Website Project Instructions for Antigravity

## Project Goal

Build a modern, premium, trustworthy, responsive Import & Export business website inspired by the two reference websites below. Do not copy either website pixel-for-pixel.

### Reference Websites

1. **Business content and page structure:** https://truewayexports.com/
   - Review its content, business information, page structure, product presentation and overall flow.
2. **Animation and visual inspiration:** https://www.truevalueexports.co.in/
   - Review its visual presentation, animation ideas, interactions and global-trade feel.

Use the content structure and business information patterns from Reference 1, and take animation/visual inspiration from Reference 2. Improve the design, color combination, usability and trust signals.

---

## Design Direction

Create a premium international trading website with a clean, confident, professional look.

### Proposed palette
- Deep Navy: `#102A43`
- Muted Gold: `#D6A65D`
- Warm Ivory: `#F5F3EE`
- Forest Green: `#356859`
- White: `#FFFFFF`
- Charcoal: `#263445`

Use these colors consistently. Avoid excessive gradients, bright colors, heavy shadows and clutter.

### Typography
Prefer Manrope or Inter, with clear hierarchy and readable sizing.

### Design principles
- Premium corporate appearance
- Clean layouts and generous spacing
- Trustworthy and professional imagery
- Clear navigation and calls to action
- Responsive layouts
- Accessible contrast and keyboard usability
- Subtle, smooth, purposeful motion
- Performance-conscious implementation

---

## Animation Requirements

Use polished animation inspired by Reference 2, but keep it subtle and performance-friendly.

### Hero
- Animated headline reveal
- Subtle background movement or parallax
- Smooth CTA interactions
- Trade, shipping, industrial or global-business imagery

### Global Presence
Build an interactive globe / Earth visualization:
- Smooth rotation
- India as a source/origin marker where appropriate
- Animated trade-route arcs to destinations, using only verified company data or clearly labeled placeholders
- Glowing location markers
- Hover/click country information where practical
- Responsive sizing and mobile fallback

Preferred tools: Globe.gl or Three.js, chosen after checking project requirements.

### Other motion
- Scroll reveal
- Smooth transitions
- Counter animation for verified statistics only
- Product-card hover effects
- Image transitions
- Subtle parallax
- Respect `prefers-reduced-motion`

Avoid excessive animation, layout shifts or effects that make content difficult to read.

---

## Proposed Sitemap

1. Home
2. About Us
3. Products
4. Product Details
5. Exports
6. Imports
7. Global Presence
8. Contact Us
9. Request a Quote
10. Blog / Trade Insights
11. Privacy Policy
12. Terms and Conditions

---

## Homepage Section Order

1. Header and navigation
2. Hero section
3. Company statistics, only verified figures
4. About company
5. Export and import categories
6. Featured products
7. Global presence with interactive Earth
8. Why choose us
9. Business process
10. Quality and sourcing
11. Inquiry CTA
12. Contact section
13. Footer

---

## Product Catalogue

Product records may include:
- Product name and slug
- Category
- Import or export type
- Description
- Images
- Specifications
- Applications
- Packaging information
- MOQ and supply capacity, if verified
- SEO title and description
- Active/inactive status

Create product listing, category filters, search, detail pages, related products and quotation CTAs.

Do not invent product specifications or business claims. Use placeholders where information is missing.

---

## Inquiry Form

Suggested fields:
- Full name
- Company name
- Email
- Phone
- Country
- Product
- Quantity
- Inquiry type
- Message

Inquiry types:
- Product quotation
- Bulk purchase
- Import inquiry
- Export inquiry
- Supplier partnership
- Other

Requirements:
- Frontend and backend validation
- Save inquiries in the database
- Email notification
- Success and error feedback
- Spam protection

---

## Admin Panel

Proposed modules:
- Dashboard
- Products
- Categories
- Product images
- Inquiries
- Inquiry statuses and notes
- Countries
- CMS pages
- Blog management
- SEO management
- Website settings

Admin capabilities:
- Create, edit, delete and activate/deactivate products
- Manage categories and product images
- Search and filter inquiries
- Update inquiry statuses
- Add internal notes
- Export inquiry data
- Manage website content

---

## Technology Direction

Evaluate the requirements before finalizing the stack.

Preferred stack:
- Frontend: React + TypeScript
- Styling: Tailwind CSS
- Animation: GSAP when useful
- Globe: Globe.gl or Three.js
- Backend: Laravel
- Database: MySQL
- API: REST

Do not introduce unnecessary dependencies. Keep code modular and maintainable. If another stack is clearly better, explain the reason and request approval before changing direction.

---

## SEO, Security and Performance

Plan for:
- SEO-friendly URLs
- Meta titles and descriptions
- Open Graph metadata
- XML sitemap
- Robots.txt
- Structured data/schema
- Breadcrumbs
- Alt text
- Internal linking
- Mobile optimization
- Performance optimization
- Secure admin authentication
- Validation and safe file uploads
- Spam protection
- Backup strategy

---

## Trust and Content Rules

The website should convey genuine business reliability through clear company information, contact details, product details, sourcing/quality processes and transparent inquiry handling.

**Never fabricate:**
- Certifications
- Client names or logos
- Testimonials
- Export destinations
- Years of experience
- Company statistics
- Addresses or contact details
- Product specifications

Use clearly labeled placeholders until the owner supplies and verifies information.

---

## Development Phases and Approval Gates

### Phase 1: Research, planning and architecture
- Inspect both reference websites
- Analyze their page structures and relevant content
- Create sitemap and user journeys
- Identify required content and assets
- Recommend architecture and stack
- Define folder structure
- Define database plan
- Define design and animation plan
- Identify missing information, risks and assumptions
- Create a phase roadmap

**Deliverables:** Phase 1 planning report and proposed architecture. Do not start coding.

### Phase 2: UI/UX and design system
- Define colors, typography, spacing, components and responsive behavior
- Prepare wireframes or design previews for homepage and key pages
- Define animation behavior
- Present for approval

**Do not proceed without approval.**

### Phase 3: Homepage frontend
Build and test the approved homepage sections. Present for review.

### Phase 4: Remaining frontend pages
Build and test the approved pages. Present for review.

### Phase 5: Product catalogue
Implement catalogue, categories, search, filters and product details.

### Phase 6: Backend and database
Implement APIs, database and backend validation.

### Phase 7: Admin panel
Implement authentication and management modules.

### Phase 8: Inquiry workflow
Implement inquiry handling, notifications, status management and export.

### Phase 9: Globe and advanced interactions
Implement and optimize Earth visualization and other motion. Use verified destination data or clearly labeled placeholders.

### Phase 10: SEO, security and testing
Run functional, responsive, accessibility, security and performance checks.

### Phase 11: Deployment
Prepare hosting, environment configuration, SSL, backups and deployment documentation.

---

## Working Rules for Antigravity

- Start with **Phase 1 only**.
- Do not begin implementation or create project code during Phase 1.
- Review both reference websites. If one cannot be accessed, state the limitation and ask for screenshots or content rather than pretending to have reviewed it.
- Separate facts observed on the reference websites from assumptions and recommendations.
- Do not copy copyrighted assets or exact layouts. Use references for inspiration and structure.
- Do not invent company information. Use placeholders for missing facts.
- Keep all repository content, code, filenames and documentation in English.
- Review the existing workspace before making changes.
- Do not overwrite or modify unrelated files.
- Keep work organized and modular.
- Test completed work before presenting it.
- At the end of each phase, provide a concise report, files changed, tests/checks completed, unresolved items and what approval is needed.
- Stop at every approval gate and wait for the user's confirmation before moving forward.

## First Action

Begin Phase 1. Research both reference websites and present the planning deliverables only.

When Phase 1 is presented, wait. The user will review the plan and explicitly say **"Yes, start with this plan"** or provide changes. Only after that approval should you begin Phase 2.
