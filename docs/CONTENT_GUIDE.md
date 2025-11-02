# Content Guide for Carly's Food Van Website

Welcome Carly! This guide shows you how to update your website content without touching code. Everything is centralized to make updates easy.

## Table of Contents

1. [Updating Copy & Messaging](#updating-copy--messaging)
2. [Updating Menu Items](#updating-menu-items)
3. [Updating Location Information](#updating-location-information)
4. [Adding/Replacing Images](#addingreplacing-images)
5. [FAQ Section](#faq-section)
6. [Contact Information](#contact-information)

---

## Updating Copy & Messaging

**File:** `src/content/copy.ts`

All website copy lives in this single file. Find the section you want to update:

### Banner Message (Top of Page)
```typescript
export const bannerCopy = {
  leadIn: 'To our vegan family: you built this with us.',
  body: `Your message here...`,
  closing: 'Questions or ideas? Tell us—this evolution is a conversation.',
  ctaLabel: 'Read the full FAQ',
  ctaHref: '#faq',
}
```

**How to update:**
1. Open `src/content/copy.ts`
2. Find `bannerCopy`
3. Edit the text between the quotes
4. Save the file
5. Run `npm run dev` to preview

### Hero Section (First Thing Visitors See)
```typescript
export const heroCopy = {
  kicker: 'Carly • Conscious Food Vans',
  tagline: 'Food with Heart. Choice with Integrity.',
  subline: 'Your tagline here...',
  description: 'Longer description here...',
  primaryCta: { label: 'Find Us', href: '#locations' },
  secondaryCta: { label: 'Book for Events', href: '#contact' },
}
```

**Tips:**
- Keep `tagline` under 60 characters (impactful and readable)
- `subline` can be 1-2 sentences
- `description` provides more detail (2-3 sentences max)
- CTAs link to sections on your page (use `#locations`, `#contact`, `#menu`)

### About Section
```typescript
export const aboutCopy = {
  heading: 'Why Carly Cooks',
  intro: '...',
  evolution: '...',
  now: '...',
  // ... more fields
}
```

**Recommended length:**
- `intro`: 2-3 sentences (your origin story)
- `evolution`: 2-3 sentences (why you're expanding)
- `now`: 2-3 sentences (what you do today)
- `carlyBio`: 1-2 sentences (personal touch)

### Food Philosophy
```typescript
export const philosophyCopy = {
  heading: 'Our Food Philosophy',
  intro: '...',
  pillars: [
    { title: '...', body: '...' },
    // 3 pillars total
  ],
  closing: '...',
}
```

**Structure:**
- Keep 3 pillars (you can change titles and content)
- Each pillar body: 2-3 sentences
- Focus on values, not preachy language

---

## Updating Menu Items

**File:** `src/data/menu.json`

Your menu is a JSON file. Here's the structure:

```json
{
  "id": 1,
  "name": "Smoky Jackfruit Roll",
  "description": "Pulled jackfruit, charred capsicum, pickled slaw, tamarind BBQ on a toasted roll.",
  "price": 14.5,
  "van": "Queen Vic Market",
  "image": {
    "url": "https://images.unsplash.com/...",
    "alt": "Smoky jackfruit roll with vibrant pickled slaw"
  },
  "tags": ["vegan", "contains-gluten"]
}
```

### Adding a New Menu Item

1. Open `src/data/menu.json`
2. Copy an existing item (including the curly braces)
3. Paste it at the end of the list (before the final `]`)
4. **Important:** Add a comma after the previous item
5. Update all fields:
   - `id`: Increment to next number (if last was 8, use 9)
   - `name`: Dish name
   - `description`: Tasty description (keep under 120 chars)
   - `price`: Number only (e.g., `14.50`, not `"$14.50"`)
   - `van`: One of: `"Queen Vic Market"`, `"Events Van"`, or `"New Menu Van"`
   - `image.url`: Image URL (see [Adding Images](#addingreplacing-images))
   - `image.alt`: Describe the image for screen readers
   - `tags`: Array of dietary tags (see below)

### Available Dietary Tags

- `"vegan"` - 100% plant-based
- `"gluten-free"` - No gluten
- `"contains-dairy"` - Includes dairy products
- `"contains-eggs"` - Includes eggs
- `"contains-gluten"` - Contains gluten

**Example - multiple tags:**
```json
"tags": ["vegan", "gluten-free"]
```

### Removing a Menu Item

1. Find the item in `src/data/menu.json`
2. Delete the entire block (from `{` to `}`)
3. **Check commas:** Make sure items are comma-separated, no trailing comma before `]`

### Editing Prices

Just change the number:
```json
"price": 15.0  // Was 14.5, now 15.0
```

---

## Updating Location Information

**File:** `src/content/copy.ts`

Find the `locations` array:

```typescript
export const locations = [
  {
    name: 'Queen Vic Market',
    badge: '100% Vegan Kitchen',
    description: 'Our original van lives here every weekend...',
    address: 'Queen Victoria Market, F Shed, Melbourne VIC',
    hours: 'Saturday & Sunday • 8:00am – 3:00pm',
    mapUrl: 'https://goo.gl/maps/...',
    notes: [
      'Seasonal specials rotate weekly',
      'Bring your keep cup for $1 off coffee'
    ],
  },
  // ... more locations
]
```

### Updating Hours

Change the `hours` field:
```typescript
hours: 'Saturday & Sunday • 9:00am – 4:00pm',  // Updated times
```

### Updating Address

```typescript
address: 'New Address, Suburb, State Postcode',
```

### Adding a Note

Add to the `notes` array:
```typescript
notes: [
  'Seasonal specials rotate weekly',
  'Bring your keep cup for $1 off coffee',
  'Dog-friendly area available'  // New note
],
```

### Changing Map Link

1. Go to Google Maps
2. Find your location
3. Click "Share"
4. Copy the short URL
5. Paste into `mapUrl`:
```typescript
mapUrl: 'https://goo.gl/maps/YourNewLink',
```

---

## Adding/Replacing Images

### Current Images (Placeholders from Unsplash)

The site currently uses placeholder images. To replace them:

#### Option 1: Use Your Own Images (Recommended)

1. **Prepare images:**
   - Hero image: 1920x1080px minimum
   - Food photos: 800x800px minimum
   - Van/location photos: 1200x800px
   - Format: JPG or PNG (we'll optimize later)

2. **Add to project:**
   - Place images in `public/images/` folder
   - Name them clearly: `hero-bg.jpg`, `food-jackfruit-roll.jpg`, etc.

3. **Update references:**

**For menu items** (`src/data/menu.json`):
```json
"image": {
  "url": "/images/food-jackfruit-roll.jpg",  // Changed from Unsplash URL
  "alt": "Smoky jackfruit roll with vibrant pickled slaw"
}
```

**For hero background** (`src/styles.css`, line ~122):
```css
.hero-visual {
  /* Find this section and update the url(...) */
  background: linear-gradient(135deg, rgba(233, 185, 73, 0.2), rgba(43, 214, 137, 0.08)),
    url('/images/hero-bg.jpg') center/cover;  /* Update this path */
}
```

#### Option 2: Keep Using Unsplash (Quick Start)

1. Go to [Unsplash.com](https://unsplash.com)
2. Search for food/van images
3. Click on image → "Copy URL"
4. Use format: `https://images.unsplash.com/photo-XXXXXX?auto=format&fit=crop&w=900&q=80`
5. Paste into `menu.json` or other files

### Alt Text Best Practices

Always describe what's in the image for screen readers:

**Good:**
- "Smoky jackfruit roll with pickled slaw and BBQ sauce on a wooden board"
- "Carly serving customers from the food van window at Queen Victoria Market"

**Bad:**
- "Image 1"
- "Food"
- Just the dish name alone

---

## FAQ Section

**File:** `src/content/copy.ts`

Find `faqCopy`:

```typescript
export const faqCopy = {
  heading: 'Letter to Our Vegan Friends',
  intro: 'You backed us when...',
  items: [
    {
      question: 'Why bring in non-vegan dishes now?',
      answer: 'Because our community asked us...',
    },
    // Add more Q&A pairs
  ],
  outro: 'You're the reason we get to do this...',
}
```

### Adding a New FAQ

```typescript
items: [
  // ... existing items
  {
    question: 'Do you cater to allergies?',
    answer: 'Absolutely. We track all allergens and can customize menus for common allergies like nuts, gluten, and soy. Let us know when you book.',
  },
]
```

**Tips:**
- Keep questions short and direct
- Answers: 2-4 sentences
- Address common concerns honestly
- Maintain warm, conversational tone

---

## Contact Information

**File:** `src/content/copy.ts`

Find `hoursAndContacts`:

```typescript
export const instagramHandle = 'curlycarlyfoodvan'  // Update your handle

export const hoursAndContacts = {
  instagramUrl: `https://instagram.com/${instagramHandle}`,
  email: 'hello@carlyfoodvan.com',  // Update your email
  phone: '+61 400 000 000',  // Update your phone
  hours: [
    { label: 'Queen Vic Market', value: 'Sat–Sun 8am – 3pm' },
    { label: 'Events Van', value: 'Bookings by inquiry' },
    { label: 'New Menu Van', value: 'Pop-ups & festivals (check Instagram)' },
  ],
}
```

### Updating Contact Details

1. **Email:** Change `email: 'your-new-email@domain.com'`
2. **Phone:** Change `phone: '+61 XXX XXX XXX'` (include country code)
3. **Instagram:** Change `instagramHandle` at the top
4. **Hours:** Edit the `hours` array

---

## Quick Reference: Common Updates

### Changing a Price
→ `src/data/menu.json` → Find item → Change `price: XX.XX`

### Updating Hours
→ `src/content/copy.ts` → `hoursAndContacts.hours` → Edit array

### Editing About Copy
→ `src/content/copy.ts` → `aboutCopy` → Edit text in quotes

### Adding FAQ
→ `src/content/copy.ts` → `faqCopy.items` → Add new `{ question, answer }`

### Changing Email
→ `src/content/copy.ts` → `hoursAndContacts.email`

---

## Testing Your Changes

After making changes:

1. **Save all files**
2. **Run dev server:** `npm run dev`
3. **Open browser:** Go to the URL shown (usually `http://localhost:5173`)
4. **Check your changes:** Navigate to the section you updated
5. **Test on mobile:** Use browser dev tools (F12 → Device toolbar)

---

## Getting Help

**Issues? Contact your developer:**
- Check DECISIONS.md for technical notes
- See README.md for setup instructions
- GitHub issues if repo is public

**Remember:**
- Always save files before testing
- Keep backups before major changes
- Test on both desktop and mobile
- Check spelling and grammar (it's public-facing!)

---

**Made with care in the gifting economy** 🙏

Daily coffee + bacon & egg burger + smoothie ↔ Website build + 1 year hosting + organic social marketing
