# Responsive Design Plan for IdeaPilot

## Summary
Make the entire site fully responsive for mobile (320px+), tablet (768px+), and desktop (1024px+) devices. The project uses Tailwind CSS with responsive prefixes already partially in place, but many components have oversized elements on small screens.

## Files to Modify (10 files)

### Landing Page Components

#### 1. `src/components/Header.tsx`
**Issues:** Mobile hamburger button exists but has no menu drawer functionality.
**Changes:**
- Add `useState` for mobile menu toggle
- Add a mobile slide-down navigation drawer with nav links
- Reduce padding on mobile: `px-4 sm:px-6 lg:px-8`
- Scale logo text on mobile

#### 2. `src/components/Hero.tsx`
**Issues:** Decorative circles (w-64, w-96) too large on mobile. Button `px-12 py-6` oversized. `min-h-[90vh]` with `pt-24` wastes space on mobile.
**Changes:**
- Reduce decorative circle sizes on mobile: `w-32 h-32 sm:w-64 sm:h-64` etc.
- Scale button padding/text: `px-6 py-3 sm:px-8 sm:py-4 lg:px-12 lg:py-6`
- Reduce inner container padding: `px-4 sm:px-6 lg:px-8`
- Reduce `min-h-[90vh]` to `min-h-[80vh] sm:min-h-[90vh]`
- Scale heading and paragraph text more aggressively for small screens

#### 3. `src/components/StepCardsStack.tsx`
**Issues:** `p-16` padding huge on mobile. `min-h-[250vh]` excessive. Text sizes (up to xl:text-7xl) overflow on small screens.
**Changes:**
- Reduce card padding: `p-6 sm:p-8 md:p-12 lg:p-16`
- Scale all heading/paragraph text sizes for mobile
- Reduce grid gap on mobile: `gap-6 sm:gap-8 md:gap-12`
- Reduce icon/emoji container sizes
- Reduce `min-h-[250vh]` to `min-h-[200vh] sm:min-h-[250vh]`

#### 4. `src/components/DetailedFeaturesSection.tsx`
**Issues:** `py-24` and `p-8` can be tight on small phones with many cards.
**Changes:**
- Scale padding: `py-12 sm:py-16 lg:py-24`
- Feature card padding: `p-5 sm:p-6 lg:p-8`
- Ensure heading sizes scale properly

#### 5. `src/components/PricingSection.tsx`
**Issues:** `py-24` large on mobile. Pricing cards with `scale-105` on highlighted card can cause overflow.
**Changes:**
- Scale section padding: `py-12 sm:py-16 lg:py-24`
- Make pricing cards stack on mobile (already `grid md:grid-cols-3`)
- Reduce card padding on mobile: `p-5 sm:p-6 lg:p-8`

#### 6. `src/components/Footer.tsx`
**Issues:** Nav links (`space-x-8`) can overflow on very small screens. No wrapping.
**Changes:**
- Add `flex-wrap justify-center` to nav on mobile
- Reduce spacing on mobile: `space-x-4 sm:space-x-6 lg:space-x-8`

### Dashboard Pages

#### 7. `src/pages/Login.tsx`
**Issues:** Background decorative circles (w-96, w-80) overflow on mobile. Form is already decent but could use minor tweaks.
**Changes:**
- Scale background circles: `w-48 h-48 sm:w-64 sm:h-64 lg:w-96 lg:h-96`
- Add `overflow-hidden` to the page container to prevent horizontal scroll from decorative elements

#### 8. `src/pages/ValidateIdeas.tsx`
**Issues:** Header text `xl:text-7xl` very large. Button `px-16` oversized. Chat bubbles `max-w-[80%]` can be narrow but fine.
**Changes:**
- Reduce heading mobile sizes
- Scale button padding on mobile
- Adjust textarea height on mobile: `h-48 sm:h-64`
- Reduce padding in chat header on mobile

#### 9. `src/pages/Analytics.tsx`
**Issues:** `p-6 lg:p-8` needs mobile scaling. Recent validations items can overflow text.
**Changes:**
- Add `p-4 sm:p-6 lg:p-8`
- Make stat cards more compact on mobile
- Add text truncation to long idea names in recent validations

#### 10. `src/pages/SavedReports.tsx`
**Issues:** Modal `max-w-3xl` is fine but padding/header layout may squeeze on mobile. Report cards need mobile text handling.
**Changes:**
- Scale modal padding on mobile
- Make report card header stack on mobile (flex-col on small, flex-row on sm+)
- Add text truncation for report idea text

### CSS Files

#### 11. `src/index.css`
**Changes:**
- Add `-webkit-overflow-scrolling: touch` for smooth iOS scrolling
- Ensure `touch-action: manipulation` on interactive elements to prevent 300ms tap delay

## Verification
- Run `npm run build` to verify no TypeScript/build errors
- Test at viewport widths: 320px, 375px, 425px, 768px, 1024px, 1440px
- Verify all interactive elements (buttons, links, forms) are tappable (min 44px touch targets)
- Verify no horizontal scroll on any page at any breakpoint
