# 🚀 Create a New Food Business Website

This template lets you quickly spin up new food business websites using the same codebase.

---

## Quick Start (5 minutes per site)

### **Step 1: Copy This Project**

```bash
# Create new project folder
cp -r "Bean Brewed - Curly Carly" "../[NEW-BUSINESS-NAME]"
cd "../[NEW-BUSINESS-NAME]"
```

### **Step 2: Update Configuration**

Edit **ONE FILE**: `site.config.js`

Change:
- Business name, tagline, description
- Contact info (email, phone, Instagram)
- Brand colors
- Locations (addresses, hours)
- Menu items

**That's it!** The entire site updates from this one file.

---

## Step 3: Customize Content Files

### **Update Copy:**

Edit: `src/content/copy.ts`

Search and replace:
- Business name
- Owner name (e.g., "Carly" → "Marco")
- Location-specific details
- Philosophy/values text

### **Update Menu:**

Edit: `src/data/menu.json`

Replace menu items with new business's dishes.

### **Update Images:**

Replace files in: `public/images/`
- Hero background
- Food photos
- Logo/branding

---

## Step 4: Build & Deploy

```bash
# Install dependencies (if fresh copy)
npm install

# Test locally
npm run dev

# Build for production
npm run build

# Deploy to Netlify
# Drag 'dist' folder to https://app.netlify.com/drop
```

---

## 🎨 Customization Options

### **Change Colors:**

Edit: `src/styles.css` (lines 1-17)

```css
:root {
  --bg: #0f1012;        /* Background */
  --ink: #f3f5f7;       /* Text color */
  --accent: #e9b949;    /* Buttons, highlights */
  --muted: #b6c0cc;     /* Secondary text */
}
```

### **Hide Sections:**

Edit: `src/App.tsx`

Comment out components you don't need:

```tsx
// <HeaderBanner />  ← Hide vegan banner
// <FAQ />           ← Hide FAQ section
// <Philosophy />    ← Hide philosophy section
```

### **Change Layout:**

Each component in `src/components/` can be edited independently.

---

## 📋 Checklist for New Site

Before deploying, update:

- [ ] `site.config.js` - All business info
- [ ] `src/content/copy.ts` - All copy/messaging
- [ ] `src/data/menu.json` - Menu items
- [ ] `public/images/` - Replace placeholder images
- [ ] `index.html` - Update title, meta description (line 5-8)
- [ ] `README.md` - Update with new business name
- [ ] `package.json` - Update name field (line 2)

---

## 🚀 Mass Deployment Strategy

### **For Multiple Sites:**

1. **Create a "clients" folder:**
   ```
   /clients
     /carly-food-van
     /marcos-tacos
     /vegan-burgers-co
     /etc
   ```

2. **Each folder is a separate site** (copy of this template)

3. **Deploy each to its own Netlify site**

4. **Track in spreadsheet:**
   - Client name
   - Domain
   - Netlify URL
   - Deployed date
   - Monthly fee

---

## 💰 Pricing Model (Suggestion)

**Per Site:**
- Setup fee: $500-1000 (one-time)
- Monthly hosting/maintenance: $50-100
- Content updates: $50/hour or included in monthly

**Or:**
- SaaS model: $79/month (unlimited updates)

---

## 🔧 Advanced: Template Variables

For true multi-tenant platform (future), use:

```typescript
// src/lib/getSiteConfig.ts
export function getSiteConfig(domain: string) {
  // Fetch config from database based on domain
  // Return customized config
}
```

This lets you run ONE codebase for ALL sites.

---

## 📞 Support

Questions about using this template?

- Check: `docs/CONTENT_GUIDE.md`
- Check: `docs/HANDOFF_GUIDE.md`
- Check: `DECISIONS.md`

---

## ✅ Example: Creating Marco's Taco Truck Site

```bash
# 1. Copy template
cp -r "Bean Brewed - Curly Carly" "../Marcos-Taco-Truck"
cd "../Marcos-Taco-Truck"

# 2. Update site.config.js
# Change business name to "Marco's Tacos"
# Update contact: marco@marcostacos.com
# Update Instagram: @marcostacos

# 3. Update copy in src/content/copy.ts
# Find/replace "Carly" → "Marco"
# Find/replace "vegan" content → taco-specific content

# 4. Update menu in src/data/menu.json
# Replace vegan dishes with taco menu

# 5. Build & deploy
npm run build
# Deploy dist/ to Netlify

# 6. Add custom domain: marcostacos.com

# DONE! ✅
```

---

## 🎯 Future: Full Platform

When ready to build the full multi-tenant platform:

1. **Database-driven config** (not file-based)
2. **Admin dashboard** (visual editor)
3. **One deployment** serves all sites
4. **Subdomain routing** (carly.yourplatform.com)
5. **Billing integration** (Stripe subscriptions)

But for now, this template approach lets you **launch 10-20 sites quickly** while you build the platform.

---

**Time to create new site:** 30-60 minutes
**Cost per site:** $0 (Netlify free tier)
**Maintenance:** Minimal (static sites are stable)

Let's build! 🚀
