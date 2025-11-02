# TECHNICAL DECISIONS LOG

This document records all significant technical and content decisions made during the build. Rationale included for future reference.

---

## Architecture Decisions

### 1. Single-Page React App (Vite + TypeScript)
**Decision:** MVP as a single-page React app using Vite and TypeScript
**Rationale:**
- Vite provides lightning-fast HMR and optimized builds
- TypeScript adds type safety for maintainability
- Single-page keeps things simple (no routing complexity)
- React component model allows modular, reusable sections
- No backend needed (Netlify Forms handles submissions)

**Trade-offs:**
- ✅ Pro: Fast development, easy to maintain
- ✅ Pro: Free hosting on Netlify
- ⚠️ Con: Client-side rendering (but fast enough with optimization)
- ⚠️ Con: No SSR/SSG (future consideration if SEO becomes critical)

---

## Content Management

### 2. Centralized Copy in `src/content/copy.ts`
**Decision:** All website copy lives in a single TypeScript file
**Rationale:**
- Carly can review and adjust messaging without digging through components
- Single source of truth prevents copy drift
- Easy to test different messaging variants
- TypeScript provides autocomplete and type safety
- Enables future CMS integration if needed

**Alternative considered:** Copy in each component
- ❌ Rejected: Harder to manage, review, and update

### 3. Menu Data in `src/data/menu.json`
**Decision:** Menu stored as JSON with structured schema
**Rationale:**
- Easy for Carly to update (more approachable than TypeScript)
- Includes image URLs, van availability, dietary tags, pricing
- Supports rich filtering without code changes
- Can be migrated to CMS or API later
- JSON validates in editors (VS Code, etc.)

**Schema includes:**
- `id`, `name`, `description`, `price`
- `van` (Queen Vic, Events, New Menu)
- `tags` (vegan, gluten-free, contains-dairy, contains-eggs, contains-gluten)
- `image` (url, alt text for accessibility)

---

## Styling Approach

### 4. Vanilla CSS with Design Tokens
**Decision:** Pure CSS with CSS custom properties (no framework)
**Rationale:**
- Lightweight (no Tailwind/Bootstrap overhead)
- Easy to customize (Carly or future developer)
- Design tokens enable consistent theming
- No build-time CSS processing needed
- Better performance (smaller bundle)

**Design tokens:**
- Colors: `--bg`, `--ink`, `--accent`, `--muted`
- Spacing: `--radius-md`, `--radius-lg`
- Shadows: `--shadow-lg`

**Alternative considered:** Tailwind CSS
- ❌ Rejected: Adds build complexity, larger bundle, steeper learning curve for Carly

### 5. Mobile-First Responsive Design
**Decision:** Design for mobile first, enhance for desktop
**Rationale:**
- Most users will access on mobile (Instagram traffic)
- Forces focus on core content and CTAs
- Progressive enhancement approach
- Better performance on mobile devices

**Breakpoints:**
- 320px: Base (iPhone SE)
- 768px: Tablets
- 900px+: Desktop enhancements

---

## Forms & Functionality

### 6. Netlify Forms (No Backend)
**Decision:** Use Netlify Forms for contact/booking submissions
**Rationale:**
- Zero backend code required
- Free tier (100 submissions/month)
- Spam protection (honeypot field)
- Email notifications built-in
- Submissions stored in Netlify dashboard

**Form fields:**
- Contact details (name, email, phone)
- Event details (type, date, location, guest count)
- Menu preferences (dietary focus)
- Message (required)
- Marketing opt-in (checkbox)

**Security:**
- Honeypot field (bot detection)
- Client-side validation
- Netlify spam filtering

**Alternative considered:** Custom backend (Node.js/Express)
- ❌ Rejected: Adds hosting cost, maintenance burden, unnecessary complexity

### 7. Instagram Integration: Curated Grid
**Decision:** Use curated static grid with links, not live feed
**Rationale:**
- No API keys/OAuth required (simpler setup)
- No external dependencies or costs
- Full control over which posts appear
- Faster load times (no API calls)
- Still drives traffic to Instagram profile

**Future enhancement:** Behold.so embed ($9/month)
- Can upgrade later when budget allows
- Live feed with automatic updates

---

## Accessibility

### 8. WCAG 2.1 AA Compliance
**Decision:** Meet WCAG 2.1 AA standards throughout
**Rationale:**
- Legal requirement in many jurisdictions
- Inclusive design benefits everyone
- Better SEO (Google rewards accessible sites)
- Aligns with Carly's inclusive values

**Implementation:**
- Semantic HTML5 (main, section, article, nav)
- ARIA labels on interactive elements
- Keyboard navigation support
- Skip links for screen readers
- Color contrast 4.5:1 minimum
- Alt text on all images
- Form labels properly associated

### 9. Dietary Tag System
**Decision:** Visual icons + text labels (never icons alone)
**Rationale:**
- Icons alone fail accessibility tests
- Text ensures clarity (no guessing)
- Works with screen readers
- Supports filtering logic

**Tags:**
- 🌱 Vegan (green background)
- 🌾 Gluten-free (blue background)
- 🥛 Contains dairy (amber background)
- 🍳 Contains eggs (purple background)
- 🌾 Contains gluten (red background)

---

## SEO & Discoverability

### 10. SEO Optimization Package
**Decision:** Full SEO implementation from day one
**Rationale:**
- Easier to implement upfront than retrofit
- Helps Carly get discovered organically
- Social media previews look professional
- Local SEO important for food businesses

**Implemented:**
- Meta descriptions (unique, compelling)
- Open Graph tags (Facebook/Instagram previews)
- Twitter Card tags
- LocalBusiness JSON-LD schema
- Semantic HTML
- Sitemap.xml
- Robots.txt
- Custom 404 page
- Descriptive alt text

### 11. LocalBusiness Schema
**Decision:** Add structured data for local business
**Rationale:**
- Google shows rich snippets in search
- Helps with local SEO (important for food vans)
- Provides hours, location, contact info to search engines

**Schema includes:**
- Business name, type
- Address, phone, email
- Operating hours
- Social media profiles

---

## Content Strategy

### 12. Vegan Community Banner (Top Priority)
**Decision:** Prominent banner addressing vegan community first
**Rationale:**
- Existing audience is predominantly vegan (Instagram followers)
- Expansion could alienate if not handled carefully
- Transparency builds trust
- Direct link to FAQ for deeper conversation

**Messaging approach:**
- Gratitude-first (thank existing community)
- Reassurance (Queen Vic stays 100% vegan)
- Explanation (expansion = reach, not replacement)
- Invitation to dialogue

### 13. Menu Filtering: Three Modes
**Decision:** Show All / Vegan Only / Dietary Preferences
**Rationale:**
- "Show All" = default, inclusive, transparent
- "Vegan Only" = quick filter for core audience
- "Dietary Preferences" = custom filtering (multiple tags)
- Respects food sovereignty (choice, not prescription)

**Implementation:**
- Radio buttons for mode selection
- Checkboxes for custom tags
- Accessible (ARIA, keyboard navigation)
- Visual feedback (active state)

### 14. Three Van Messaging Strategy
**Decision:** Badge each van clearly with commitment level
**Rationale:**
- Prevents confusion (clear expectations)
- Honors flagship vegan status
- Shows transparency across all offerings

**Badges:**
- Queen Vic Market: "100% Vegan Kitchen"
- Events Van: "Custom Menus Available"
- New Menu Van: "All Options Menu"

---

## Performance

### 15. Code Splitting (Vendor Chunk)
**Decision:** Split vendor (React) from app code
**Rationale:**
- Vendor code changes rarely (better caching)
- App code changes frequently (faster updates)
- Reduces bundle size impact of updates
- Faster subsequent page loads

**Configuration:** vite.config.ts
```typescript
rollupOptions: {
  output: {
    manualChunks: {
      vendor: ['react', 'react-dom'],
    },
  },
}
```

### 16. Lazy Loading Images
**Decision:** All images use `loading="lazy"` attribute
**Rationale:**
- Only loads images when scrolling near them
- Reduces initial page weight
- Faster Time to Interactive
- Native browser feature (no library needed)

---

## Deployment

### 17. Netlify as Primary Host
**Decision:** Deploy to Netlify (free tier)
**Rationale:**
- Free tier sufficient for MVP needs
- Automatic HTTPS via Let's Encrypt
- Built-in form handling (100/month free)
- CDN included (fast global delivery)
- Automatic deploys from GitHub
- No credit card required for free tier

**Configuration:** netlify.toml
- Build command: `npm run build`
- Publish directory: `dist`
- Redirects for SPA routing
- Security headers
- Cache rules

### 18. GitHub for Version Control
**Decision:** Host code on GitHub
**Rationale:**
- Free private repos
- Easy Netlify integration
- Enables collaborative development
- Version history for rollbacks
- Can open-source later (gifting economy)

---

## Future Considerations

### 19. What We Deferred (Intentionally)

**Analytics:**
- Deferred to post-launch
- Recommendation: Plausible or Simple Analytics ($9/month)
- Privacy-first, GDPR compliant
- Wait for budget/need

**Live Instagram Feed:**
- Currently: Curated static grid
- Future: Behold.so ($9/month) or Instagram API
- Static works fine for MVP

**CMS Integration:**
- Currently: JSON/TypeScript files
- Future: If Carly wants visual editor (Sanity, Contentful)
- Not needed yet (current system is simple enough)

**Image Optimization:**
- Currently: Unsplash placeholders
- Next: Replace with Carly's photos, optimize to WebP
- Deferred until real photos available

**Service Worker:**
- Currently: No offline support
- Future: Add if users request offline access
- Not critical for food van site

---

## Copy & Messaging Decisions

### 20. Tone: Warm, Transparent, Inclusive
**Decision:** Conversational, values-driven tone throughout
**Rationale:**
- Aligns with Carly's personality and values
- Avoids preachy/defensive language
- Builds trust through transparency
- Respects diverse dietary choices

**Language guidelines:**
- Use "conscious food" not "ethical omnivore"
- "Choice" not "conversion"
- "Conversation" not "lecture"
- Specific ("100% vegan at Queen Vic") not vague ("mostly vegan")

### 21. FAQ as "Letter to Vegan Friends"
**Decision:** Frame FAQ as personal letter, not corporate Q&A
**Rationale:**
- More authentic, warm tone
- Acknowledges relationship with community
- Invites dialogue (not just answers)
- Shows vulnerability and openness

---

## Gifting Economy Integration

### 22. Footer Credits
**Decision:** Prominent gifting economy acknowledgment in footer
**Rationale:**
- Honors the exchange (coffee + food ↔ website + hosting)
- Demonstrates values in action
- Inspires others to try gifting economy
- Shows transparency (no hidden costs)

**Text:** "Website gifted by the community in exchange for fuel, flavour, and shared values."

---

## Technical Debt & Known Issues

### None Currently

All MVP features are complete and tested. No technical debt accumulated.

**Monitoring:**
- Check for browser console errors post-launch
- Monitor form submission success rate
- Watch Lighthouse scores after real image uploads

---

## Decision-Making Process

All decisions made collaboratively between:
- **Codex:** Technical implementation, component structure
- **Claude:** Content strategy, messaging, accessibility
- **Tùng:** Human oversight, project direction

**Guiding principles:**
1. Simple over clever
2. Accessible over flashy
3. Transparent over defensive
4. Values-driven over profit-driven
5. Maintainable over cutting-edge

---

## Revision History

- **Oct 29, 2024:** Initial decisions log (MVP complete)
- *(Future updates to be added here)*

---

**Next reviewer:** Document any decision reversals or additions here with date and rationale.
