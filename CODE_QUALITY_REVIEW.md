# Code Quality Review Report
**Project:** WAGENSTOLZ Website (`/home/autonom/wagenstolz-improved`)  
**Date:** 2026-11-26  
**Scope:** `src/app/` and `src/components/`  
**TypeScript Config:** `strict: true` ✅ | `skipLibCheck: true` ⚠️

---

## Executive Summary

The codebase is a **Next.js 14 static export** project using TypeScript, Tailwind CSS, and Lucide React icons. While the overall structure is clean and follows modern React patterns, there are **critical template placeholder issues** in service detail pages, **significant code duplication** across location pages, and **missing TypeScript type safety** for data structures.

**Overall Rating:** 🟡 **Needs Significant Improvement** (Blocker: Template placeholders in production pages)

---

## 1️⃣ Kritische Issues (Blocker für Production)

### 1.1 Template Placeholders in Service Detail Pages 🔴
**Files:** All pages in `src/app/leistungen/*/page.tsx` (except possibly keramikversiegelung/ppf/aufbereitung/smart-repair which are missing entirely)

```tsx
// Currently in ALL service detail pages:
export const metadata: Metadata = {
  title: '$slug',           // ← LITERAL STRING, not interpolated
  description: '$slug in Auetal – professionell & fair...',
}
<h1 className="...">$slug</h1>  // ← Renders literally as "$slug"
<p>Professionelle $slug in Auetal...</p>
```

**Impact:** All 9+ service detail pages show "$slug" instead of actual service names.  
**Fix:** Replace with actual service data or generate pages dynamically.

### 1.2 Placeholder FAQ Content 🔴
**Files:** All `src/app/leistungen/*/page.tsx` + `src/app/faq/page.tsx` (empty directory)

```tsx
const faqs = [
  { q: 'Frage 1?', a: 'Antwort 1.' },
  { q: 'Frage 2?', a: 'Antwort 2.' },
]
```

**Impact:** Zero real FAQ content across all service pages.

### 1.3 Missing Core Service Pages 🔴
**Missing:** `/leistungen/keramikversiegelung`, `/leistungen/ppf`, `/leistungen/aufbereitung`, `/leistungen/smart-repair`  
**Referenced in:** Main leistungen page, header nav, footer, location pages, home page  
**Impact:** 404 errors for core business services.

### 1.4 Duplicate Icon Imports 🔴
**File:** `src/components/Header.tsx` line 4
```tsx
import { MapPin, Phone, Mail, Car, Shield, Sparkles, MapPin as MapPinIcon, Wrench } from 'lucide-react'
```
`MapPin` imported twice (once as `MapPin`, once as `MapPinIcon`).

**File:** `src/components/Footer.tsx` line 3
```tsx
import { MapPin, Phone, Mail, Car, Shield, Sparkles, Instagram, Facebook, MapPin as MapPinIcon, Wrench } from 'lucide-react'
```
Same issue.

### 1.5 Hardcoded Placeholder Phone Numbers 🔴
**Occurrences:** 15+ files use `05752 - XXXXX` or `05752-XXXXXX`  
**Impact:** Non-functional contact links (`tel:+495752XXXXXX`).

---

## 2️⃣ Warnungen (Technical Debt)

### 2.1 Massive Code Duplication Across Location Pages 🟠
**Files:** `src/app/standort/auetal/page.tsx`, `rinteln/page.tsx`, `bueckeburg/page.tsx`, `stadthagen/page.tsx`, `obernkirchen/page.tsx`, `hannover/page.tsx`

- **~90% identical structure** with only city-specific strings differing
- Each file: ~250 lines × 6 = ~1,500 lines of duplicated code
- Same services array, same nearby cities logic, same Abholservice explanation

**Recommendation:** Create `[slug]/page.tsx` dynamic route with city data from shared constant.

### 2.2 No TypeScript Interfaces for Data Structures 🟠
All data arrays use implicit `any` types:
```tsx
const services = [  // inferred as { icon, title, desc, slug }[]
  { icon: Sparkles, title: 'Keramikversiegelung', desc: 'ab 629,10 €', slug: 'keramikversiegelung' },
]
const packages = [  // complex nested structure, no interface
  { category: 'Winter-Schutz', items: [{ name, price, includes[], cta, popular? }] }
]
```

**Risk:** Runtime errors from typos, no autocomplete, difficult refactoring.

### 2.3 Large Inline Data Arrays in Components 🟠
**Files:** `src/app/page.tsx` (home), `src/app/leistungen/page.tsx`, `src/app/angebote/page.tsx`
- Home page: `services[]`, `packages[]`, `locations[]`, `reviews[]` = ~120 lines of data
- Leistungen page: `services[]` with 12 items × 8 fields = ~200 lines
- Angebote page: `packages[]` with 4 categories × 3 items = ~150 lines

**Violation:** Separation of concerns (data vs UI). Hard to maintain, test, or localize.

### 2.4 Unused Imports 🟠
| File | Unused Imports |
|------|----------------|
| `src/app/page.tsx` | `Truck` (imported, not used in services array) |
| `src/app/leistungen/page.tsx` | `Paintbrush`, `Wind`, `Wrench as WrenchIcon` (only `Wrench` used) |
| `src/app/kontakt/page.tsx` | `DollarSign`, `Sparkles`, `Shield`, `Wrench` (imported for Quick Actions but only `Clock`, `Phone`, `Car`, `Send`, `Loader2` used) |
| `src/app/blog/page.tsx` | `Car`, `Shield`, `Sparkles`, `Wrench` (imported, not used) |
| `src/app/standort/auetal/page.tsx` | `CheckCircle`, `ArrowRight` (imported, not used) |
| `src/components/Footer.tsx` | `CheckCircle` (imported, not used) |

### 2.5 Inconsistent Naming Conventions 🟠
| Pattern | Examples |
|---------|----------|
| camelCase | `navItems`, `openDropdown`, `isMobileMenuOpen`, `priceNote` |
| PascalCase | `HomePage`, `AuetalPage`, `KontaktPage` (components) |
| snake_case | `og-default.jpg`, `hero-pattern.svg` (filenames) |
| kebab-case | URL slugs, CSS classes (correct) |
| **Inconsistent** | `services` vs `packages` vs `locations` vs `faqs` (plural) but `location` (singular object) |

### 2.6 Inline Styles for Animation Delays 🟠
**Files:** `src/app/page.tsx` (multiple), `src/app/angebote/page.tsx`
```tsx
style={{ animationDelay: '100ms' }}
style={{ animationDelay: '200ms' }}
style={{ animationDelay: '300ms' }}
```
**Issue:** Breaks Tailwind utility-first approach. Should use `delay-100`, `delay-200` classes or CSS variables.

### 2.7 `skipLibCheck: true` in tsconfig.json 🟠
```json
"skipLibCheck": true
```
**Risk:** Skips type checking of declaration files. Can miss type mismatches in dependencies. Should be `false` with proper `@types` packages.

### 2.8 SEO Metadata Placeholders 🟠
**File:** `src/app/layout.tsx`
```tsx
verification: {
  google: 'google-site-verification-code',  // ← PLACEHOLDER
}
openGraph: {
  images: [{ url: '/images/og-default.jpg', ... }],  // ← File may not exist
}
```

---

## 3️⃣ Verbesserungsvorschläge (Code Quality & Maintainability)

### 3.1 Extract Shared Data to Constants 🟢
Create `src/lib/constants.ts` or `src/data/`:
```tsx
// src/data/services.ts
export interface Service {
  slug: string;
  icon: LucideIcon;
  title: string;
  shortDesc: string;
  description: string;
  features: string[];
  price: string;
  images: string[];
}

export const services: Service[] = [ ... ];

// src/data/locations.ts
export interface Location {
  name: string;
  slug: string;
  description: string;
  isMain?: boolean;
}

export const locations: Location[] = [ ... ];
```

### 3.2 Dynamic Routes for Location & Service Pages 🟢
```
src/app/
├── standort/
│   └── [slug]/
│       └── page.tsx          // Single dynamic page
└── leistungen/
    └── [slug]/
        └── page.tsx          // Single dynamic page
```

### 3.3 Shared Layout Components 🟢
Create reusable sections:
- `components/sections/Hero.tsx`
- `components/sections/ServicesGrid.tsx`
- `components/sections/PackagesGrid.tsx`
- `components/sections/LocationCard.tsx`
- `components/sections/FAQ.tsx`
- `components/sections/CTA.tsx`

### 3.4 Form Handling with Validation 🟢
**File:** `src/app/kontakt/page.tsx` - Form has no submit handler, validation, or error states.
```tsx
// Add:
import { useState } from 'react';
import { zodResolver } from '@hookform/resolvers/zod';
import { useForm } from 'react-hook-form';
import { z } from 'zod';

const schema = z.object({
  vorname: z.string().min(2),
  nachname: z.string().min(2),
  email: z.string().email(),
  telefon: z.string().optional(),
  fahrzeug: z.string().optional(),
  leistung: z.string().min(1),
  nachricht: z.string().min(10),
  datenschutz: z.literal(true),
});
```

### 3.5 Error Boundaries 🟢
Add `components/ErrorBoundary.tsx` and wrap page components:
```tsx
export default function GlobalError({ error, reset }: { error: Error; reset: () => void }) {
  return (
    <html>
      <body>
        <h2>Ein Fehler ist aufgetreten</h2>
        <button onClick={reset}>Erneut versuchen</button>
      </body>
    </html>
  );
}
```

### 3.6 Image Optimization 🟢
**Current:** `next.config.js` has `images: { unoptimized: true }`  
**Issue:** No automatic optimization, no WebP/AVIF, no responsive sizes.  
**Fix:** Use `next/image` with proper `sizes` and local images, or Cloudinary/ImageKit.

### 3.7 Reusable FAQ Component 🟢
```tsx
// components/FAQ.tsx
interface FAQItem { q: string; a: string; }
export function FAQ({ items, title }: { items: FAQItem[]; title?: string }) { ... }
```

### 3.8 Type-Safe Metadata Generation 🟢
```tsx
// lib/seo.ts
export function generateServiceMetadata(service: Service): Metadata {
  return {
    title: `${service.title} in Auetal | WAGENSTOLZ`,
    description: `${service.shortDesc}. ${service.price}. Jetzt anfragen!`,
    openGraph: { ... },
  };
}
```

### 3.9 Environment Variables for Config 🟢
```env
# .env.local
NEXT_PUBLIC_PHONE=+495752XXXXXX
NEXT_PUBLIC_EMAIL=info@wagenstolz.de
NEXT_PUBLIC_ADDRESS=Rehrener Straße 28, 31749 Auetal
NEXT_PUBLIC_GOOGLE_VERIFICATION=actual-code
```

---

## 4️⃣ Best-Practice-Abweichungen

### 4.1 Unnecessary Client Components 🔵
**File:** `src/components/Header.tsx` - Uses `'use client'` for simple state (`isScrolled`, `isMobileMenuOpen`, `openDropdown`)

**Better:** Use CSS-only dropdown (`group-hover`) and `IntersectionObserver` for scroll detection, or keep minimal client wrapper only for mobile menu.

### 4.2 Component Size Violates Single Responsibility 🔵
| Component | Lines | Responsibilities |
|-----------|-------|------------------|
| `src/app/page.tsx` | ~380 | Hero, Services, Packages, Locations, Reviews, CTA, Footer |
| `src/app/leistungen/page.tsx` | ~280 | Hero, Services Grid, CTA |
| `src/app/kontakt/page.tsx` | ~250 | Hero, Form, Contact Info, Quick Actions, CTA |
| `src/components/Header.tsx` | ~180 | Logo, Desktop Nav, Mobile Menu, Dropdowns |

**Target:** < 100 lines per component, single clear purpose.

### 4.3 Missing Accessibility Attributes 🔵
- Form inputs: Missing `aria-describedby` for error messages
- Dropdown menus: Missing `aria-expanded`, `aria-controls`, `role="menu"`
- Mobile menu: Missing `aria-modal`, focus trapping
- SVG icons: Some missing `aria-hidden="true"` (decorative) or `aria-label`

### 4.4 No Testing Infrastructure 🔵
- No `jest`, `vitest`, `@testing-library/react` configured
- No component tests, no E2E tests (Playwright/Cypress)
- No visual regression testing

### 4.5 Hardcoded German Strings (No i18n Structure) 🔵
All text inline in components. For future multi-language:
```
src/
├── messages/
│   ├── de.json
│   └── en.json
└── lib/i18n.ts
```

### 4.6 Inconsistent Schema.org Implementation 🔵
**File:** `src/app/layout.tsx` - Massive inline JSON-LD (150+ lines)
- Should be data-driven from shared constants
- Should use `next-schema-org` or generated from typed data
- Missing `FAQPage`, `Service`, `OfferCatalog` on relevant pages

### 4.7 No 404 / Not Found Page 🔵
**Missing:** `src/app/not-found.tsx`  
**Impact:** Generic Next.js 404 on missing pages (e.g., missing service pages).

### 4.8 No Sitemap / Robots Generation 🔵
**Next.js 14:** Should use `next-sitemap` or `app/robots.ts`, `app/sitemap.ts`

### 4.9 ESLint Config Not Visible 🔵
`eslint` and `eslint-config-next` in devDependencies but no `.eslintrc.json` or `eslint.config.js` found.  
**Default Next.js rules may not be active.**

### 4.10 `output: 'export'` Limits Next.js Features 🔵
```js
// next.config.js
output: 'export',
images: { unoptimized: true },
trailingSlash: true,
```
**Lost features:** ISR, SSR, API Routes, Middleware, Image Optimization, Dynamic Routes with `generateStaticParams` complexity.  
**Justification needed:** Is static export required? If not, remove for full Next.js power.

---

## 5️⃣ TypeScript-Specific Findings

### 5.1 Strict Mode: ✅ Enabled
```json
"strict": true
```

### 5.2 Type Coverage Gaps
| Area | Status |
|------|--------|
| Component Props | ❌ Mostly implicit `React.PropsWithChildren<{}>()` |
| Data Structures | ❌ No interfaces |
| Event Handlers | ⚠️ Implicit `any` in inline handlers |
| Metadata | ⚠️ `Metadata` type used but not fully typed |
| Lucide Icons | ✅ Properly typed via `@types` |

### 5.3 Recommended Types to Add
```tsx
// types/index.ts
export interface Service { ... }
export interface Package { ... }
export interface Location { ... }
export interface Review { ... }
export interface FAQItem { q: string; a: string; }
export interface ContactFormData { ... }
export interface NavItem { ... }
```

---

## 6️⃣ Performance Patterns

### 6.1 ✅ Good Practices Found
- `next/font` for Google Fonts with `display: 'swap'` and CSS variables
- `metadataBase` for absolute URLs
- `viewport` export for theme-color
- Static export (fast CDN delivery)
- Tailwind JIT (minimal CSS)

### 6.2 ⚠️ Issues
| Issue | Impact | Fix |
|-------|--------|-----|
| No `next/image` usage | All images unoptimized | Use `<Image />` with `sizes` |
| Large inline SVGs in Home/Footer | Bundle bloat | Use `<Image />` or optimize SVGs |
| No code splitting analysis | Unknown chunk sizes | Add `@next/bundle-analyzer` |
| All pages statically generated | Good for CDN, but no ISR | Consider hybrid for blog/services |
| No `preload` for critical assets | Slower LCP | Add `preload` for hero images |

### 6.3 Bundle Size Concerns
- `lucide-react`: Tree-shaking works but all icons imported individually ✅
- `next/font`: Self-hosted in `.next` ✅
- No heavy dependencies (no chart libs, no animation libs) ✅

---

## 7️⃣ Priorisierte Action Items

### 🔴 P0 - Blockers (Fix Before Deploy)
1. [ ] Replace `$slug` placeholders in all 9 service detail pages with real content
2. [ ] Create missing 4 core service pages (keramikversiegelung, ppf, aufbereitung, smart-repair)
3. [ ] Replace placeholder FAQ content with real Q&A
4. [ ] Fix duplicate `MapPin` imports in Header.tsx and Footer.tsx
5. [ ] Replace hardcoded phone numbers with real number / env variable
6. [ ] Add real Google Search Console verification code
7. [ ] Create `not-found.tsx` page

### 🟠 P1 - High Priority (Technical Debt)
8. [ ] Refactor 6 location pages into single dynamic route `[slug]/page.tsx`
9. [ ] Extract all data arrays to `src/data/` with TypeScript interfaces
10. [ ] Remove all unused imports (8 files identified)
11. [ ] Add form handling + validation to contact page
12. [ ] Replace inline `style={{animationDelay}}` with Tailwind delay utilities
13. [ ] Set `skipLibCheck: false` in tsconfig.json
14. [ ] Add Error Boundary component

### 🟢 P2 - Quality Improvements
15. [ ] Create reusable section components (Hero, ServicesGrid, FAQ, CTA)
16. [ ] Implement proper image optimization (`next/image`)
17. [ ] Add environment variables for config (phone, email, address)
18. [ ] Generate Schema.org JSON-LD from typed data
19. [ ] Add sitemap.ts and robots.ts
20. [ ] Configure ESLint with strict rules
21. [ ] Add unit/integration test setup (Vitest + Testing Library)

### 🔵 P3 - Best Practice Alignment
22. [ ] Minimize `'use client'` usage (Header optimization)
23. [ ] Break down large components (< 100 lines)
24. [ ] Add accessibility attributes (ARIA, focus management)
25. [ ] Implement i18n structure for future languages
26. [ ] Consider removing `output: 'export'` for full Next.js features

---

## 8️⃣ Metrics Summary

| Metric | Value | Target |
|--------|-------|--------|
| TypeScript Strict | ✅ Enabled | ✅ |
| Unused Imports | 8 files | 0 |
| Duplicate Code (Location Pages) | ~1,500 lines | < 200 (dynamic) |
| Placeholder Content | 13+ pages | 0 |
| Missing Core Pages | 4 | 0 |
| Components > 200 lines | 4 | 0 |
| Client Components | 1 (Header) | Minimize |
| Test Coverage | 0% | > 60% |
| ESLint Configured | ❌ No | ✅ Yes |

---

## 9️⃣ Empfohlene Nächste Schritte

1. **Sofort (heute):** P0 Items 1-7 beheben – Website ist aktuell nicht produktionsreif
2. **Diese Woche:** P1 Items 8-14 – Technical Debt abbauen, dynamische Routen einführen
3. **Nächster Sprint:** P2 Items 15-21 – Architektur verbessern, Testing aufsetzen
4. **Laufend:** P3 Items 22-26 – Best Practices angleichen bei Refactorings

---

**Erstellt von:** Dev-Subagent Code Quality Review  
**Basierend auf:** Next.js 14, TypeScript 5, Tailwind 3.4, React 18  
**Review-Datum:** 2026-11-26