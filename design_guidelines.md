# Prepadoo Academy - Comprehensive Design Guidelines

## Design Approach
**System**: Aceternity UI Design Language with educational platform optimization
**Rationale**: Aceternity provides modern, sophisticated components perfect for building trust in an educational context. The platform requires polished, professional aesthetics that inspire confidence while remaining approachable for students and parents.

## Core Design Principles
1. **Trust Through Polish**: Every element should feel professionally crafted - no rough edges
2. **Educational Clarity**: Information hierarchy guides users naturally through services and value propositions
3. **Aspirational Yet Accessible**: Design should inspire confidence without intimidating prospective students
4. **Motion With Purpose**: Animations enhance understanding, not distract

---

## Typography System

**Primary Font**: Inter or DM Sans (Google Fonts)
- Clean, modern, highly readable
- Professional yet approachable

**Secondary Font**: Playfair Display or Lora for emphasis
- Used sparingly for hero headlines, testimonials
- Adds sophistication and credibility

**Type Scale**:
- Hero Headlines: text-5xl to text-7xl, font-bold
- Section Headers: text-3xl to text-4xl, font-semibold
- Subsections: text-xl to text-2xl, font-medium
- Body Text: text-base to text-lg, leading-relaxed
- Captions/Meta: text-sm, font-medium

---

## Layout System

**Spacing Primitives**: Use Tailwind units of 4, 6, 8, 12, 16, 20, 24
- Micro spacing (within components): p-4, gap-4
- Component separation: space-y-8, mb-12
- Section padding: py-16 to py-24 (desktop), py-12 (mobile)
- Container margins: mx-auto with max-w-7xl

**Grid Strategy**:
- Desktop: 3-4 column grids for services/features
- Tablet: 2 column layouts
- Mobile: Single column stack

**Container Widths**:
- Full sections: w-full with inner max-w-7xl px-6
- Content sections: max-w-6xl
- Text-heavy sections: max-w-4xl for readability

---

## Component Library

### Navigation
**Sticky Header**:
- Translucent backdrop with blur effect (backdrop-blur-md)
- Logo left, navigation center, CTA button right
- Desktop: Horizontal menu with hover underline effects
- Mobile: Hamburger menu with smooth slide-in drawer
- Height: h-20, with shadow on scroll

### Hero Section
**Layout**: Full-width with asymmetric two-column design
- Left: Headline + subtext + dual CTAs + trust indicators ("1000+ students mentored")
- Right: Professional headshot of Raghuveer with gradient frame/border effect
- Background: Subtle gradient mesh or geometric pattern
- Height: min-h-screen on desktop, auto on mobile

**Image Requirements**:
- Professional headshot of Raghuveer (high quality, well-lit)
- Alternative: Students in mentoring session or SAT prep class
- Placement: Right side on desktop, below text on mobile
- Treatment: Rounded corners (rounded-2xl), subtle shadow

### Service Cards
**Design Pattern**: Hover-lift cards with icon + title + description
- Layout: Grid (3 columns desktop, 1 mobile)
- Card structure: 
  - Icon area at top (gradient background circle/square)
  - Service title (text-xl, font-semibold)
  - Short description (text-base, 2-3 lines)
  - "Learn More" link with arrow
- Hover: Lift effect (translate-y-1), enhanced shadow, subtle scale
- Border: Subtle border with gradient on hover
- Spacing: p-6 to p-8

### About Section
**Layout**: Two-column with image gallery
- Left: Extended bio narrative with emphasis on credentials
- Right: Collage of 3-4 images (teaching moments, student interactions, accolades)
- Stats row: "5000+ Students | 95% Success Rate | 10+ Years Experience"
- Typography: Larger, more spacious (text-lg, leading-relaxed)

### Testimonials
**Slider Component**:
- Cards with student photo, quote, name, achievement
- Auto-rotate with 6-second intervals
- Navigation dots below
- Card design: Elevated (shadow-xl), rounded borders
- Quote icon: Large, subtle decorative element
- 3 cards visible on desktop, 1 on mobile

### Blog Section
**Grid Layout**: 
- Featured post: Large card (2x size) with image
- Regular posts: Grid of 3-4 cards
- Card structure:
  - Featured image at top (aspect-ratio-16/9)
  - Category badge
  - Title (2 lines max)
  - Excerpt (3 lines)
  - Read time + date
  - "Read More" button
- Modal: Full content overlay with close button

### Contact Form
**Layout**: Single column, centered (max-w-2xl)
- Fields: Name, Email, Phone, Service Interest (dropdown), Message
- Input style: Modern bordered inputs with focus ring effects
- Submit button: Large, prominent with loading state
- Success message: Inline confirmation with checkmark animation

### Payment Page
**Pricing Cards**:
- Three-tier layout (side-by-side on desktop)
- Each card: 
  - Plan name
  - Price (large, prominent)
  - Feature list with checkmarks
  - CTA button (different treatment for recommended plan)
- Recommended plan: Elevated, scaled slightly larger, badge "Most Popular"
- Razorpay integration: Modal overlay for payment flow

### Footer
**Multi-Column Layout**:
- Column 1: Logo + tagline + social icons
- Column 2: Quick links (Services, About, Blog, Contact)
- Column 3: Contact info (email, phone, address)
- Column 4: Newsletter signup
- Bottom bar: Copyright text + legal links
- Spacing: py-12, gap-8

---

## Admin Dashboard

**Layout**: Sidebar + main content area
- Sidebar: Fixed, dark treatment, navigation items with icons
- Main: White/light background, cards for stats and tables
- Stats Cards: Grid of 4 (Leads, Students, Revenue, Conversions)
  - Large number display
  - Icon
  - Percentage change indicator
- Tables: Clean, striped rows, action buttons in last column
- Modals: For add/edit operations, centered overlay

---

## Animations & Micro-interactions

**Sparingly Applied**:
- Hero: Subtle fade-in on page load
- Cards: Hover lift (transform + shadow)
- Buttons: Scale on hover (scale-105), smooth transition
- Stats: Count-up animation on scroll into view
- Section reveals: Fade-in as user scrolls (intersection observer)
- Testimonials: Smooth slide transitions

**Avoid**: Excessive parallax, complex scroll-triggered animations

---

## Images Strategy

**Required Images**:
1. **Hero**: Professional headshot of Raghuveer or mentoring session photo
2. **About Section**: 3-4 candid teaching/mentoring moments
3. **Services Icons**: Education-themed icons (books, graduation cap, compass, certificate)
4. **Testimonials**: Student headshots (8-10 students)
5. **Blog**: Featured images for each article (education/career themed)
6. **Workshops**: Group photos of seminars/workshops

**Image Treatment**:
- All images: Rounded corners (rounded-lg to rounded-2xl)
- Hero/featured: Subtle overlay gradient for text readability
- Testimonials: Circular crop (rounded-full)
- Consistent aspect ratios within each section

---

## Responsive Breakpoints

- Mobile: Base styles (< 768px)
- Tablet: md: (768px - 1024px)
- Desktop: lg: (1024px+)
- Wide: xl: (1280px+)

**Key Adaptations**:
- Multi-column grids collapse to single column
- Hero switches from side-by-side to stacked
- Navigation converts to mobile menu
- Reduce padding/spacing by 30-40% on mobile
- Font sizes reduce 1-2 steps on mobile

---

## Quality Standards

Every page should feel:
- **Complete**: No sparse sections, each area fully designed
- **Purposeful**: Every element serves user understanding
- **Polished**: Professional-grade execution throughout
- **Cohesive**: Consistent patterns across all pages
- **Inspiring**: Motivates students to take action

This is a trust-building platform - quality execution is non-negotiable.