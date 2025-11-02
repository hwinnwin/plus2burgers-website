# Plus 2 Burgers - Owner's Guide
## How to Update Your Website Content

Welcome Amir & Ali! This guide shows you how to update your website content using two methods: the easy CMS (Content Management System) and manual file editing.

---

## Method 1: CMS Content Manager (Recommended - Easy!)

The CMS lets you edit your website content through a user-friendly web interface - no coding required!

### Getting Started

1. **Access the CMS**
   - Go to: `https://plus2burgers.com/admin/`
   - Or: `https://imaginative-licorice-e3e828.netlify.app/admin/`

2. **Log In**
   - Click "Login with Netlify Identity"
   - Use the email and password you were invited with
   - (We'll send you an invitation email to set this up)

3. **Navigate the CMS**
   - Left sidebar shows: "Website Content" and "Menu Items"
   - Click either section to start editing

### Editing Website Copy

**To change text on your website:**

1. Click **"Website Content"** in the left sidebar
2. Click **"Website Copy"**
3. You'll see sections for:
   - **Banner** - Top message to visitors
   - **Hero Section** - Main homepage text and buttons
   - **About Section** - Your story and values
   - **Contact Information** - Hours, email, phone, Instagram
   - **Location** - Address and details

4. Edit any field by clicking and typing
5. Click **"Save"** at the top when done
6. Click **"Publish"** to make changes live

**Common Edits:**

- **Change hours**: Scroll to "Contact Information" → Edit "Hours" list
- **Update phone number**: Find "Phone" field under "Contact Information"
- **Edit your story**: Go to "About Section" → Edit "Introduction", "Evolution Story", etc.
- **Change button text**: Go to "Hero Section" → Edit "Primary Button" or "Secondary Button"

### Editing Menu Items

**To add, edit, or remove menu items:**

1. Click **"Menu Items"** in the left sidebar
2. You'll see your current menu list

**To Edit an Item:**
- Click on the menu item name
- Update: Name, Description, Price, Image URL, Tags
- Click **"Save"** then **"Publish"**

**To Add a New Item:**
- Click **"New Menu Items"**
- Fill in all fields:
  - ID: Use next number (if last item is 10, use 11)
  - Name: Burger name
  - Description: What's in it
  - Price: Use decimals (e.g., 15.50)
  - Van: "Plus 2 Burgers"
  - Image URL: Link to burger photo
  - Tags: Select dietary info (gluten-free, dairy, etc.)
- Click **"Save"** then **"Publish"**

**To Remove an Item:**
- Click the item
- Click **"Delete"** at the bottom
- Confirm deletion
- Click **"Publish"**

### Publishing Changes

**IMPORTANT**: Changes aren't live until you publish!

1. After editing, click **"Save"** (top right)
2. Then click **"Publish"**
3. Confirm "Publish now"
4. Wait 1-2 minutes for site to rebuild
5. Visit your website to see changes

---

## Method 2: Manual File Editing (Technical)

If you're comfortable with code, you can edit files directly. This is faster but requires technical knowledge.

### Files You Can Edit:

**1. Website Copy: `src/content/copy.ts`**

This file contains ALL text on your website.

**Common edits:**
```typescript
// Change hero tagline
export const heroCopy = {
  kicker: 'Plus 2 Burgers • Fresh Ingredients, Bold Flavors',
  tagline: 'Burgers Made with Heart', // ← Change this
  subline: 'High vibrational food from Amir and Ali...', // ← Change this
  // ...
}

// Change hours
export const hoursAndContacts = {
  email: 'plus2burgers@gmail.com', // ← Update email
  phone: '+61 XXX XXX XXX', // ← Update phone
  hours: [
    { label: 'Monday – Thursday', value: '12:00pm – 11:00pm' }, // ← Change hours
    { label: 'Friday – Sunday', value: '12:00pm – 12:00am' },
  ],
}
```

**2. Menu Items: `src/data/menu.json`**

This file contains your burger menu.

**To add a burger:**
```json
{
  "id": 11,
  "name": "The New Burger",
  "description": "What's in it",
  "price": 16.0,
  "van": "Plus 2 Burgers",
  "image": {
    "url": "https://image-url.com/burger.jpg",
    "alt": "Description for accessibility"
  },
  "tags": ["contains-gluten", "contains-dairy"]
}
```

**3. Colors and Styling: `src/styles.css`**

Change the yellow color theme:

```css
:root {
  --accent: #FFD700; /* ← Change yellow color (use hex codes) */
  --bg: #ffffff; /* ← Background color */
  --ink: #1a1a1a; /* ← Text color */
}
```

### After Manual Editing:

1. Save the file
2. Rebuild the site: `npm run build`
3. Deploy the `dist` folder to Netlify

---

## Getting Images for Your Menu

### Option 1: Use Your Own Photos
- Take high-quality burger photos
- Upload to an image host (Cloudinary, Imgur, or directly to Netlify)
- Copy the image URL
- Paste into menu item "Image URL" field

### Option 2: Use Stock Photos
- Current menu uses Unsplash (free stock photos)
- Visit: https://unsplash.com
- Search: "burger", "fries", "milkshake", etc.
- Copy the image URL
- Paste into CMS or menu.json

**Recommended image size**: 900x600px or larger

---

## Troubleshooting

### "I can't log in to /admin/"
- Make sure Netlify Identity is enabled (we'll set this up for you)
- Check your invitation email
- Try resetting your password

### "My changes aren't showing"
- Did you click **"Publish"** (not just Save)?
- Wait 1-2 minutes for site to rebuild
- Clear your browser cache (Cmd+Shift+R on Mac, Ctrl+F5 on Windows)

### "I made a mistake!"
- CMS has version history - you can revert changes
- Or contact us and we'll restore from backup

### "I need help!"
- Contact: [Your support email/contact]
- We're happy to help anytime!

---

## Quick Reference

| What do you want to do? | Where to go |
|------------------------|-------------|
| Change hours | CMS → Website Content → Contact Information → Hours |
| Update menu prices | CMS → Menu Items → Click item → Edit Price |
| Add new burger | CMS → Menu Items → New Menu Items |
| Change phone/email | CMS → Website Content → Contact Information |
| Edit your story | CMS → Website Content → About Section |
| Change homepage text | CMS → Website Content → Hero Section |
| Update Instagram handle | CMS → Website Content → Contact Information |

---

## Pro Tips

1. **Save often** - Click Save frequently while editing
2. **Preview before publishing** - Review your changes in the CMS preview
3. **Update menu seasonally** - Keep your menu fresh and exciting
4. **Use high-quality images** - Good photos make food look delicious!
5. **Keep descriptions short** - 1-2 sentences per menu item works best
6. **Update hours for holidays** - Remember to update hours for special days

---

**Need more help?** We're here for you! This is your website - make it yours!

---

*Last updated: October 2025*
