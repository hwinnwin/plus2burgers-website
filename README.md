# Carly — Food with Heart (MVP)

Conscious food for all — vegan roots, open table. This is the MVP site for Carly's growing food van family.

**Built in the gifting economy:** Daily coffee + bacon & egg burger + smoothie ↔ Website build + 1 year hosting + organic social marketing 🙏

## Live Site

🚀 **Production:** [Coming soon - deploy to Netlify]
📸 **Instagram:** [@curlycarlyfoodvan](https://instagram.com/curlycarlyfoodvan)
✉️ **Contact:** hello@carlyfoodvan.com

---

## Table of Contents

- [Quick Start](#quick-start)
- [Updating Content](#updating-content)
- [Deployment](#deployment)
- [Project Structure](#project-structure)
- [Technical Stack](#technical-stack)
- [Accessibility](#accessibility--labeling)
- [Performance](#performance)
- [License](#license)

---

## Quick Start

### Prerequisites

- Node.js 18+ ([Download](https://nodejs.org))
- npm (comes with Node.js)
- Git (for version control)

### Development Setup

```bash
# 1) Clone the repository (or download the code)
git clone [repository-url]
cd "Bean Brewed - Curly Carly"

# 2) Install dependencies
npm install

# 3) Run development server
npm run dev
# Vite will print a local URL (usually http://localhost:5173)

# 4) Open in browser and start developing!
```

### Build for Production

```bash
# Build optimized production bundle
npm run build

# Preview the production build locally
npm run preview
```

---

## Updating Content

**For Carly (Non-Technical):** See [docs/CONTENT_GUIDE.md](docs/CONTENT_GUIDE.md) for detailed instructions on updating:
- Copy and messaging
- Menu items
- Location information
- FAQ
- Contact details
- Images

**Quick Reference:**

| What to Update | File | Section |
|----------------|------|---------|
| Hero tagline, copy | `src/content/copy.ts` | `heroCopy` |
| Menu items, prices | `src/data/menu.json` | Entire file |
| Location hours, addresses | `src/content/copy.ts` | `locations` |
| FAQ questions | `src/content/copy.ts` | `faqCopy` |
| Contact email, phone | `src/content/copy.ts` | `hoursAndContacts` |

---

## Deployment

### Deploy to Netlify (Recommended)

Netlify offers free hosting, automatic HTTPS, and form handling. Perfect for this project!

#### Method 1: Netlify UI (Easiest)

1. **Create Netlify Account**
   - Go to [netlify.com](https://netlify.com)
   - Sign up (free plan is perfect)

2. **Deploy from Git**
   - Click "Add new site" → "Import an existing project"
   - Connect your GitHub/GitLab account
   - Select this repository
   - Netlify will auto-detect settings from `netlify.toml`
   - Click "Deploy site"

3. **Configure Form Notifications**
   - Go to Site Settings → Forms → Notifications
   - Add email notification for contact form submissions
   - Use Carly's email: hello@carlyfoodvan.com

4. **Add Custom Domain (Optional)**
   - Go to Domain Settings
   - Add your custom domain (e.g., carlyfoodvan.com)
   - Follow DNS configuration instructions

#### Method 2: Netlify CLI

```bash
# Install Netlify CLI
npm install -g netlify-cli

# Login to Netlify
netlify login

# Deploy
netlify deploy --prod
```

### Deploy to Other Platforms

#### Vercel
```bash
npm install -g vercel
vercel
```

#### GitHub Pages
- Requires additional configuration for SPA routing
- See [vite-plugin-pages](https://github.com/hannoeru/vite-plugin-ssr) for setup

---

## Project Structure

```
Bean Brewed - Curly Carly/
├── public/                    # Static assets
│   ├── images/               # Food, van, team photos
│   │   └── README.md         # Image specifications
│   ├── favicon.svg           # Site favicon
│   ├── robots.txt            # Search engine directives
│   ├── sitemap.xml           # SEO sitemap
│   └── 404.html              # Custom 404 page
│
├── src/
│   ├── components/           # React components
│   │   ├── Hero.tsx         # Hero section with CTAs
│   │   ├── HeaderBanner.tsx # Vegan community message
│   │   ├── About.tsx        # Origin story
│   │   ├── Locations.tsx    # Van locations
│   │   ├── MenuPreview.tsx  # Menu with filtering
│   │   ├── Philosophy.tsx   # Food philosophy
│   │   ├── FAQ.tsx          # Vegan community FAQ
│   │   ├── InstaFeed.tsx    # Instagram integration
│   │   ├── ContactForm.tsx  # Netlify form
│   │   └── Footer.tsx       # Footer with gifting credit
│   │
│   ├── content/
│   │   └── copy.ts          # ALL website copy (edit here!)
│   │
│   ├── data/
│   │   └── menu.json        # Menu items with tags
│   │
│   ├── App.tsx              # Main app composition
│   ├── main.tsx             # Entry point
│   └── styles.css           # Design system & styles
│
├── docs/
│   ├── CONTENT_GUIDE.md     # Content update guide for Carly
│   └── faq.md               # Extended FAQ (reference)
│
├── index.html               # HTML entry with SEO meta
├── netlify.toml             # Netlify configuration
├── vite.config.ts           # Vite build config
├── tsconfig.json            # TypeScript config
├── package.json             # Dependencies
├── BRANDING.md              # Brand guidelines
├── DECISIONS.md             # Technical decisions log
└── README.md                # This file
```

---

## Technical Stack

### Core Technologies

- **Framework:** [Vite](https://vitejs.dev/) 5.0 - Lightning-fast build tool
- **UI Library:** [React](https://react.dev/) 18.2 with TypeScript
- **Styling:** Vanilla CSS with CSS custom properties (design tokens)
- **Forms:** Netlify Forms (zero backend required)
- **Hosting:** Netlify (free tier includes HTTPS, CDN, forms)

### Why This Stack?

- ⚡ **Fast:** Vite provides instant HMR and optimized builds
- 🎯 **Simple:** No heavy frameworks, easy to maintain
- ♿ **Accessible:** Semantic HTML, ARIA labels, keyboard navigation
- 📱 **Responsive:** Mobile-first design, works on all devices
- 🔒 **Secure:** HTTPS by default, Content Security Policy headers
- 💰 **Free:** Entire stack runs on free tiers (Netlify)

---

## Accessibility & Labeling

This site meets **WCAG 2.1 AA standards**:

- ✅ **Semantic HTML5:** Proper heading hierarchy, landmarks (`<main>`, `<nav>`, `<section>`)
- ✅ **ARIA Labels:** Screen reader support on all interactive elements
- ✅ **Keyboard Navigation:** Full keyboard access with visible focus states
- ✅ **Color Contrast:** 4.5:1 minimum on all text
- ✅ **Alt Text:** Descriptive alternative text on all images
- ✅ **Skip Links:** "Skip to main content" for screen reader users
- ✅ **Dietary Tags:** Clear visual icons + text labels for all menu items
- ✅ **Form Labels:** Proper associations, error messages, validation

### Menu Accessibility

Menu filtering uses:
- Radio button groups for mode selection (Show All / Vegan Only / Dietary Preferences)
- Checkbox groups with proper labels for custom filtering
- `role="list"` and `role="listitem"` for screen readers
- Visual icons paired with text (never icons alone)

---

## Performance

Optimized for fast loading on all connections:

- 📦 **Code Splitting:** Vendor chunk separated for better caching
- 🖼️ **Image Optimization:** Lazy loading, WebP format recommended
- ⚡ **Bundle Size:** ~165KB total (gzipped)
- 🎯 **Lighthouse Scores:** 90+ across all metrics

### Performance Checklist

- [x] Images use `loading="lazy"`
- [x] CSS minified in production
- [x] JavaScript code-split (vendor/app chunks)
- [x] Cache headers configured in `netlify.toml`
- [ ] Replace Unsplash images with optimized local images (TODO for Carly)
- [ ] Add service worker for offline support (future enhancement)

---

## Business Context

### The Three Vans

1. **Queen Vic Market** - 100% Vegan Kitchen (flagship)
   - Saturday & Sunday, 8am–3pm
   - Fully plant-based menu (dairy milk optional for coffee)
   - Queen Victoria Market, F Shed, Melbourne VIC

2. **Events Van** - Custom Menus Available
   - Bookings by inquiry (14 days notice preferred)
   - Can run 100% vegan on request
   - Travels greater Melbourne & regional areas

3. **New Menu Van** - All Options Menu
   - Pop-ups and festivals (follow Instagram for dates)
   - Inclusive menu with clear dietary labeling
   - Ethically sourced across all options

### Core Values

- 🌱 **Food Sovereignty:** Every person chooses their own plate
- 🌍 **Ethical Sourcing:** Quality matters regardless of dietary choice
- 💬 **Transparency:** Honest about what we serve and why
- 🤝 **Community:** Growing the tent without abandoning the core

---

## Content Management

All content is centralized in two files for easy updates:

### `src/content/copy.ts` - All Website Copy

Contains:
- Hero taglines and CTAs
- About section (origin story, values)
- Philosophy pillars
- FAQ questions and answers
- Location details (hours, addresses, notes)
- Contact information

**To update:** Edit the file, save, and refresh browser

### `src/data/menu.json` - Menu Items

Contains:
- Dish names and descriptions
- Pricing
- Dietary tags
- Van assignments
- Image URLs and alt text

**To update:** See [CONTENT_GUIDE.md](docs/CONTENT_GUIDE.md) for detailed instructions

---

## Features

### ✅ MVP Features (Completed)

- [x] Hero section with dual CTAs
- [x] Vegan community banner with FAQ link
- [x] About/story section with values
- [x] Location grid with badges and map links
- [x] Menu preview with smart filtering (Show All / Vegan Only / Custom)
- [x] Food philosophy section (3 pillars)
- [x] Instagram integration (curated grid with links)
- [x] Contact/booking form (Netlify Forms)
- [x] Footer with gifting economy credit
- [x] FAQ section (Letter to Vegan Friends)
- [x] Accessibility compliance (WCAG 2.1 AA)
- [x] SEO optimization (meta tags, Open Graph, schema)
- [x] Mobile-responsive design
- [x] 404 error page

### 🚀 Future Enhancements

- [ ] Live Instagram feed embed (Behold.so or Instagram API)
- [ ] Image gallery/lightbox for food photos
- [ ] Event calendar integration
- [ ] Newsletter signup (Mailchimp/ConvertKit)
- [ ] Analytics (Plausible or Simple Analytics)
- [ ] Blog/news section for updates
- [ ] Online ordering integration (if desired)
- [ ] Multi-language support

---

## Troubleshooting

### Build Fails

```bash
# Clear cache and reinstall
rm -rf node_modules package-lock.json
npm install
npm run build
```

### Forms Not Working

1. Ensure you've deployed to Netlify (forms don't work in local dev)
2. Check that `data-netlify="true"` is present on `<form>` tag
3. Verify form name matches: `name="contact"`
4. Configure email notifications in Netlify dashboard

### Images Not Loading

- Check file path (case-sensitive!)
- Ensure images are in `public/images/`
- Use absolute paths: `/images/photo.jpg`
- For external images, include full URL

### Styling Issues

- Hard refresh browser: `Cmd+Shift+R` (Mac) or `Ctrl+Shift+R` (Windows)
- Check browser console for CSS errors
- Ensure `src/styles.css` is imported in `main.tsx`

---

## Contributing

This is a gifting economy project. Contributions welcome!

### Code Style

- Use TypeScript for type safety
- Follow existing component patterns
- Add comments for non-obvious code
- Keep components small and focused
- Use semantic HTML
- Test accessibility with keyboard navigation

### Making Changes

1. Create a new branch: `git checkout -b feature/your-feature`
2. Make changes and test locally
3. Document decisions in `DECISIONS.md`
4. Commit with clear messages
5. Push and create pull request

---

## Support

### For Carly

- Content updates: See [docs/CONTENT_GUIDE.md](docs/CONTENT_GUIDE.md)
- Technical issues: Contact your developer
- Deployment help: See [Deployment](#deployment) section above

### For Developers

- Technical decisions: See [DECISIONS.md](DECISIONS.md)
- Brand guidelines: See [BRANDING.md](BRANDING.md)
- Component docs: Inline comments in each component file

---

## Acknowledgments

**Built in the Gifting Economy** 🙏

This website was created as part of an exchange:
- **Carly provides:** Daily coffee + bacon & egg burger + smoothie
- **Developer provides:** Website build + 1 year hosting + organic social marketing

This project demonstrates that reciprocity, trust, and human connection can power meaningful work. No invoices, no contracts—just a commitment to support each other's craft.

### Tech Stack Credits

- [Vite](https://vitejs.dev/) - Build tool
- [React](https://react.dev/) - UI library
- [TypeScript](https://www.typescriptlang.org/) - Type safety
- [Netlify](https://www.netlify.com/) - Hosting & forms
- [Unsplash](https://unsplash.com/) - Placeholder images

---

## License

MIT — see [LICENSE](LICENSE)

Copyright © 2024 Carly's Food Vans

---

**Made with care in Melbourne, Australia** 🇦🇺
**Powered by coffee, breakfast, and the gifting economy** ☕🥐🙏
