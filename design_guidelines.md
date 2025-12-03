# Design Guidelines: Guilherme Gomes - Personal Portfolio

## Design Approach

**Selected Approach:** Reference-Based (Editorial/Photography Portfolio)
- Primary inspiration: High-end photography portfolios (combining elements from Format, Behance featured portfolios, and premium photography sites)
- Secondary influences: Apple's restraint + Linear's typography clarity
- Aesthetic: Sophisticated, editorial, image-centric with generous whitespace

## Typography System

**Font Families:**
- Primary (Headers): 'Playfair Display' or 'Cormorant Garamond' (serif, editorial feel)
- Secondary (Body): 'Inter' or 'Work Sans' (sans-serif, clean readability)

**Hierarchy:**
- Hero Name: text-6xl md:text-8xl, font-light, tracking-tight
- Section Titles: text-4xl md:text-5xl, font-light
- Subsection Headers: text-2xl md:text-3xl, font-normal
- Body Text: text-base md:text-lg, leading-relaxed
- Captions: text-sm, font-light, tracking-wide, uppercase

## Layout System

**Spacing Primitives:** Tailwind units of 4, 8, 12, 16, 24
- Section padding: py-24 md:py-32
- Component gaps: gap-8 md:gap-12
- Content margins: mb-8, mb-12, mb-16

**Container Strategy:**
- Full-width sections with inner max-w-7xl
- Text content: max-w-4xl for optimal reading
- Gallery containers: max-w-screen-2xl

## Component Library

### Hero Section (Full Viewport)
- Full-screen (min-h-screen) with centered content
- Large portrait photograph as background (subtle overlay for text readability)
- Name prominently centered with elegant typography
- Short tagline/introduction below name
- Subtle scroll indicator at bottom
- Navigation bar: Fixed top, transparent initially, becomes solid on scroll

### Navigation
- Minimal fixed header with logo/initials left
- Right-aligned menu: About, Gallery, Contact
- Smooth scroll to sections
- Hamburger menu on mobile

### About Section
- Two-column layout (lg:grid-cols-2)
- Left: Professional portrait photograph (vertical orientation)
- Right: Biography text with elegant formatting, contact details below
- Mobile: Stack to single column

### Gallery Section
- Masonry grid layout: grid-cols-1 md:grid-cols-2 lg:grid-cols-3
- Mix of portrait and landscape orientations
- Images: Full-bleed within cards, hover reveals subtle overlay
- Lightbox functionality for full-size viewing
- Gap: gap-4 md:gap-6 between images

### Contact Section
- Centered layout with max-w-2xl
- Simple, elegant form: Name, Email, Message fields
- Minimal form styling with bottom borders only
- Large send button below form
- Social links displayed as icons below

### Footer
- Minimal, centered text
- Copyright notice and social media icons
- py-12 spacing

## Images Strategy

**Required Images:**
1. **Hero Background:** Full-screen portrait of Guilherme Gomes (professional, elegant, high-quality B&W or subtle tone)
2. **About Section Portrait:** Vertical format professional photo
3. **Gallery Images:** 9-12 curated photographs showcasing personality/work (mix of portraits, lifestyle, creative shots)

**Image Treatment:**
- Predominantly monochrome or muted tones for sophistication
- High resolution, professionally shot aesthetic
- Consistent editing style across all images

## Interaction Patterns

**Scroll Behavior:**
- Smooth scroll navigation between sections
- Parallax effect on hero background (subtle, translate-y)
- Fade-in animations for content as user scrolls

**Gallery Interactions:**
- Hover: Subtle scale transform (scale-105) with transition
- Click: Opens lightbox with full-size image
- Keyboard navigation in lightbox

**Form Interactions:**
- Focus states: Underline animation
- Input validation: Inline, non-intrusive
- Submit: Loading state, success message

## Responsive Breakpoints

**Mobile (base):**
- Single column layouts
- Stacked navigation (hamburger)
- Gallery: 1 column
- Text: text-4xl hero, text-2xl sections

**Tablet (md: 768px):**
- Gallery: 2 columns
- About: Still stacked or begin 2-column

**Desktop (lg: 1024px+):**
- Full multi-column layouts
- Gallery: 3 columns
- Maximum typography sizes
- Fixed navigation always visible

## Accessibility Standards

- Semantic HTML throughout (header, nav, main, section, footer)
- ARIA labels for navigation and interactive elements
- Focus indicators on all interactive elements
- Alt text for all gallery images (descriptive)
- Keyboard navigable lightbox
- Sufficient contrast ratios maintained

**Critical Note:** This is a personal portfolio emphasizing visual storytelling through photography. The design prioritizes elegance, negative space, and editorial sophistication. Each section should feel intentional and curated, not cluttered.