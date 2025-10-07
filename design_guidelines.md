# MateUp Design Guidelines

## Design Approach
**Reference-Based Approach** drawing inspiration from Korean youth-oriented platforms (Toss, Karrot) combined with modern productivity tools (Notion, Linear) for form clarity. The design targets Korean university students (early 20s) with vibrant, approachable aesthetics that build trust while maintaining professional credibility.

## Core Design Principles
1. **Youthful Energy**: Vibrant colors and dynamic layouts that resonate with Korean Gen Z
2. **Trust & Credibility**: Clean, organized forms that inspire confidence in data submission
3. **Accessibility**: Clear hierarchy and readability for both mobile and desktop users

## Color Palette

**Light Mode:**
- Primary: 250 85% 58% (Vibrant coral-pink, energetic and friendly)
- Secondary: 220 15% 25% (Dark charcoal for text and structure)
- Accent: 180 65% 52% (Teal for CTAs and highlights)
- Background: 0 0% 98% (Soft off-white)
- Surface: 0 0% 100% (Pure white for cards/forms)
- Success: 145 70% 45% (Confirmation states)
- Border: 220 15% 88% (Subtle dividers)

**Dark Mode:**
- Primary: 250 75% 65% (Lighter vibrant pink)
- Secondary: 0 0% 95% (Light text)
- Accent: 180 60% 60% (Brighter teal)
- Background: 220 18% 12% (Deep charcoal)
- Surface: 220 15% 16% (Elevated surfaces)
- Border: 220 15% 22% (Subtle dividers)

## Typography
- **Primary Font**: Pretendard Variable (via CDN) - optimized for Korean/English
- **Fallback**: -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif
- **Sizes**: text-5xl/6xl (hero), text-3xl/4xl (section headers), text-xl (form labels), text-base (body), text-sm (helper text)
- **Weights**: 700 (headings), 600 (subheadings), 500 (form labels), 400 (body)

## Layout System
**Spacing Primitives**: Use Tailwind units of 4, 8, 12, 16, 20, 24 (p-4, gap-8, mb-12, py-16, etc.)
- Mobile: py-12, px-4 for sections
- Desktop: py-20, px-8 for sections
- Container: max-w-7xl with mx-auto
- Form containers: max-w-2xl for optimal readability

## Component Library

### Hero Section
- **Layout**: Asymmetric split - 60% content, 40% visual element
- **Content**: Bold headline (text-5xl md:text-6xl), subheadline highlighting university student focus, primary CTA with arrow icon
- **Visual**: Illustration/photo of diverse Korean students collaborating (bright, energetic composition)
- **Background**: Subtle gradient from primary to accent (low opacity)

### Benefits Section ("왜 MateUp을 사용해야 하는지")
- **Layout**: 3-column grid (lg:grid-cols-3 md:grid-cols-2 grid-cols-1)
- **Cards**: Elevated surfaces (shadow-lg) with rounded-2xl, p-8
- **Icons**: Heroicons (outline style) in accent color, h-12 w-12
- **Benefits**: 
  1. 상호 평가 시스템 (Mutual rating system)
  2. 검증된 팀원 매칭 (Verified team matching)
  3. 포트폴리오 구축 (Portfolio building)
- **Tone**: Enthusiastic, benefit-focused copy with emoji accents

### Form Components
**Team Recruitment Form (팀원 모집)**
- **Layout**: Single column, max-w-2xl, grouped sections with subtle backgrounds
- **Sections**:
  1. 모집자 정보 (Recruiter Info) - grid-cols-2 for paired inputs
  2. 모집 분야 (Field) - checkbox group + custom input with +Add button
  3. 프로젝트 정보 (Project Details) - textarea for description
- **Styling**: 
  - Input fields: rounded-lg, border-2, focus:ring-2 with accent color
  - Labels: font-semibold, text-sm, mb-2
  - Helper text: text-gray-500 dark:text-gray-400, text-xs
  - Submit button: Large (px-8 py-4), primary color, hover:shadow-xl transition

**Team Application Form (팀 지원)**
- **Similar structure** to recruitment form
- **Position**: Bottom of landing page (py-20 section)
- **Differentiation**: Teal accent instead of primary for section header

### Admin Button
- **Position**: Fixed bottom-right corner (fixed bottom-8 right-8)
- **Style**: Circular icon button (rounded-full, w-14 h-14), secondary color with white icon
- **Icon**: Shield or Lock icon (Heroicons)
- **Hover**: Scale transform (hover:scale-110)

### Admin Dashboard
- **Layout**: Sidebar navigation (hidden on mobile, toggle button)
- **Main Content**: 
  - Stats overview cards (grid-cols-1 md:grid-cols-3) showing total submissions
  - Two data tables (팀 모집 신청 / 팀 지원 신청)
- **Tables**: 
  - Zebra striping for rows
  - Sticky header (sticky top-0)
  - Action buttons per row (View details modal)
  - Real-time badge indicator (pulsing dot animation)

## Images

**Hero Image**: 
- Illustration or photo of Korean university students in modern study/collaboration setting
- Composition: Dynamic, diagonal arrangement with laptops, notebooks, vibrant colors
- Style: Semi-flat illustration or bright photography
- Placement: Right side of hero split layout (40% width on desktop)

**Benefits Section Icons/Illustrations**:
- Small accent illustrations for each benefit card
- Style: Line art with accent color fills
- Position: Top-left of each card

## Animations
**Minimal approach:**
- Form focus states: Smooth border color transition (transition-colors duration-200)
- Hover states: Subtle scale on cards (hover:scale-102)
- Page load: Fade-in for hero content (opacity animation 0 to 100, duration-500)
- Admin real-time indicator: Pulsing dot animation only

## Accessibility
- All forms include proper labels and ARIA attributes
- Color contrast ratio minimum 4.5:1 for text
- Focus states clearly visible with ring-2 ring-offset-2
- Dark mode maintains consistent contrast ratios
- Form validation with clear error messages in red (350 75% 50%)

## Mobile Responsiveness
- Stack all multi-column layouts to single column below md breakpoint
- Hero switches to vertical layout (image below text) on mobile
- Forms maintain single column with full-width inputs
- Admin dashboard sidebar becomes bottom navigation on mobile
- Sticky admin button remains accessible (bottom-4 right-4 on mobile)