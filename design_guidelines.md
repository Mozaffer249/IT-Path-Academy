# IT Training Center - Design Guidelines

## Design Approach

**Reference-Based Strategy:** Drawing from leading educational platforms (Coursera, LinkedIn Learning) and professional service websites, combined with established technology brand aesthetics (Microsoft Learn, AWS Training). This approach balances credibility with approachability while maintaining technical sophistication.

**Core Design Principles:**
- Professional credibility through clean, structured layouts
- Educational clarity with strong information hierarchy
- Trust-building through consistent, polished presentation
- Bilingual-first design supporting seamless RTL/LTR switching

---

## Typography System

**English Typography:**
- Primary: Inter or Poppins (Google Fonts) - modern, professional, highly legible
- Headings: font-semibold to font-bold (600-700 weight)
- Body: font-normal to font-medium (400-500 weight)
- Scale: text-sm for captions, text-base for body, text-lg/xl/2xl/3xl/4xl/5xl for headings

**Arabic Typography:**
- Primary: Cairo or Tajawal (Google Fonts) - excellent Arabic support with matching aesthetic
- Same weight scale as English for consistency
- Slightly larger base size (text-lg instead of text-base) for optimal Arabic readability

**RTL/LTR Implementation:**
- Use `dir="rtl"` and `dir="ltr"` attributes
- Tailwind's RTL support for automatic mirroring
- Language toggle always visible in header

---

## Layout System

**Spacing Framework:** Use Tailwind units of 4, 6, 8, 12, 16, 20, 24 for consistent vertical/horizontal rhythm

**Container Strategy:**
- Full-width sections with `max-w-7xl mx-auto px-4 sm:px-6 lg:px-8`
- Content sections: `py-16 md:py-20 lg:py-24`
- Tighter spacing for data-dense areas (course lists): `py-12 md:py-16`

**Grid Patterns:**
- Features/Services: `grid-cols-1 md:grid-cols-2 lg:grid-cols-3` with `gap-8`
- Course cards: `grid-cols-1 md:grid-cols-2 lg:grid-cols-3` with `gap-6`
- Statistics: `grid-cols-2 lg:grid-cols-4` with `gap-8`
- Certification logos: `grid-cols-3 md:grid-cols-4 lg:grid-cols-6` with `gap-6`

---

## Component Library

### Navigation
- Sticky header with language toggle (flag icons)
- Desktop: Horizontal menu with dropdowns for course categories
- Mobile: Slide-out menu with collapsible sections
- Prominent CTAs (Register/Contact) always visible

### Hero Section
- Full-width with professional IT training imagery (team in modern lab, diverse students with laptops, instructor-led session)
- Height: `min-h-[600px] lg:min-h-[700px]`
- Overlay gradient for text readability
- Centered content with headline hierarchy: text-4xl md:text-5xl lg:text-6xl
- Dual CTA buttons with backdrop-blur-md for buttons over images

### Course Cards
- Elevated cards with `rounded-xl shadow-md hover:shadow-lg transition`
- Compact header with category badge
- Course title (text-xl font-semibold)
- 3-4 key details (duration, level, certification) with icons
- Footer with prominent "Register Now" CTA

### Statistics Section
- Large numbers (text-4xl md:text-5xl font-bold)
- Descriptive labels below (text-sm md:text-base)
- Icon above each stat
- Background treatment (light gray or subtle gradient)

### Testimonials
- Card-based layout with `grid-cols-1 md:grid-cols-2 lg:grid-cols-3`
- Quote icon, testimonial text, name/course below
- Subtle border or background differentiation

### Footer
- Multi-column layout: About, Quick Links, Services, Contact Info
- Newsletter signup with single-line form
- Certification partner logos row
- Social links with icon-only buttons
- Copyright and legal links at bottom

---

## Images Strategy

**Required Images:**
1. **Hero Image (Homepage):** Modern IT training lab with instructor and students engaged with technology - professional, diverse, bright environment
2. **About Section:** Team photo or professional classroom setup
3. **Training Fields:** Icon-based (no photos needed - use Heroicons)
4. **Testimonials:** Optional small circular avatars if available
5. **Overseas Training:** Landmark/campus photos for each country program
6. **Course Detail Pages:** Relevant technology imagery (servers, code, networking equipment)

**Image Treatment:**
- Hero images: Full-width with subtle overlay gradient
- Section images: `rounded-lg` with aspect-ratio-video or aspect-ratio-square
- Certification logos: Original aspect ratio, grayscale with hover color effect

---

## Page-Specific Layouts

### Homepage
8 sections: Hero → About (2-column: text + image) → Why Choose Us (4-column grid) → Training Fields (3-column grid) → Statistics (4-column) → Certifications (logo grid) → Testimonials (3-column) → Contact CTA (centered with background)

### Courses Page
Filter sidebar (desktop) / collapsible (mobile) with category checkboxes → Course grid (3-column) → Pagination

### Course Detail Page
Breadcrumb → Hero banner with course title → 2-column layout (main content left, sidebar right with course details card, pricing, registration CTA)

### Services Page
Hero → Service grid (2-column alternating text/image layout for each service) → Corporate training CTA section

### Certifications Page
Category tabs (horizontal on desktop, dropdown on mobile) → Certification cards within each category → Exam prep CTA footer

### Contact Page
2-column: Form (left) + Contact details with embedded map (right) on desktop, stacked on mobile

---

## Bilingual Considerations

- All components mirror perfectly in RTL (navigation, cards, grids)
- Icons remain left-aligned globally (don't mirror directional icons)
- Forms maintain proper RTL label/input alignment
- Phone numbers and emails remain LTR even in RTL context

---

**Animation Philosophy:** Minimal and purposeful - smooth hover transitions, subtle fade-ins on scroll for credibility sections. No distracting effects that undermine professional tone.