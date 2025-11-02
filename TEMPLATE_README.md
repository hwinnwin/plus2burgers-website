# 🍕 Food Business Website Template

**Reusable template for creating food business websites**

Built from Carly's Food Van website - now available to launch sites for any food business in minutes!

---

## ✨ What You Get

- 🚀 **Fast Setup:** New site in 30-60 minutes
- 📱 **Mobile-First:** Responsive design out of the box
- ♿ **Accessible:** WCAG 2.1 AA compliant
- 🎨 **Customizable:** Easy to brand for each client
- 📧 **Forms Built-in:** Netlify Forms integration
- 🔍 **SEO Optimized:** Meta tags, Open Graph, structured data
- 💰 **Free Hosting:** Netlify free tier handles most small businesses

---

## 🎯 Perfect For

- Food trucks
- Food vans
- Cafes
- Catering businesses
- Meal prep services
- Pop-up restaurants
- Market vendors
- Ghost kitchens

---

## 🚀 Quick Start

### **Method 1: Automated Script**

```bash
cd scripts
./create-new-site.sh
```

Follow the prompts - done!

### **Method 2: Manual Setup**

See [CREATE_NEW_SITE.md](CREATE_NEW_SITE.md) for detailed instructions.

---

## 📁 What to Update for Each Client

### **Required Changes:**

1. **`site.config.js`** - Business info, branding, contact
2. **`src/content/copy.ts`** - All website copy
3. **`src/data/menu.json`** - Menu items
4. **`public/images/`** - Replace with client's photos

### **Optional Changes:**

5. **`src/styles.css`** - Colors, fonts (lines 1-17)
6. **`src/App.tsx`** - Hide/show sections
7. **`src/components/`** - Customize individual sections

---

## 💼 Business Model Ideas

### **Option 1: One-Time Setup**
- Charge: $500-$1500 per site
- Includes: Setup, customization, deployment
- Client owns the site
- Optional: Maintenance retainer ($50-100/month)

### **Option 2: Monthly Subscription**
- Charge: $79-$149/month
- Includes: Hosting, unlimited updates, support
- You own the infrastructure
- Higher lifetime value

### **Option 3: Hybrid**
- Setup fee: $300-$500
- Monthly: $50-$75
- Best of both worlds

---

## 📊 Cost Breakdown

**Per Site Costs:**
- Netlify hosting: $0 (free tier) or $19/month (pro)
- Domain: $15/year (client pays)
- Your time: 1-2 hours setup + customization

**Profit Margin:**
- One-time model: $500 charge - 2 hours work = ~$250/hour
- Monthly model: $79/month × 12 = $948/year per client
- 10 clients = $7,920/year passive income
- 50 clients = $39,600/year passive income

---

## 🎨 Features Included

### **Core Pages/Sections:**
- ✅ Hero with dual CTAs
- ✅ About/Story section
- ✅ Multiple locations support
- ✅ Menu with smart filtering (dietary tags)
- ✅ Food philosophy section
- ✅ Instagram integration
- ✅ Contact/booking form
- ✅ FAQ section (optional)
- ✅ Custom 404 page

### **Technical Features:**
- ✅ TypeScript for type safety
- ✅ React components (modular)
- ✅ Vite build system (fast!)
- ✅ SEO optimization
- ✅ Open Graph tags
- ✅ Structured data (LocalBusiness schema)
- ✅ Form spam protection
- ✅ Lazy loading images
- ✅ Code splitting
- ✅ Accessibility compliant

---

## 🎓 Training Your Clients

Show them how to:

1. **Update Menu:**
   - Edit `src/data/menu.json`
   - Run `npm run build`
   - Upload `dist` folder to Netlify

2. **Change Hours/Info:**
   - Edit `src/content/copy.ts`
   - Rebuild and redeploy

3. **Replace Images:**
   - Upload to `public/images/`
   - Update image paths
   - Rebuild

**Or:** You handle all updates (charge for this!)

---

## 📈 Scaling Strategy

### **Phase 1: Manual (0-10 clients)**
- Use this template
- Copy for each client
- Deploy individually to Netlify
- Easy to manage

### **Phase 2: Semi-Automated (10-50 clients)**
- Create client database (Airtable/Notion)
- Standardize customization process
- Use scripts to generate sites
- Still static deployments

### **Phase 3: Platform (50+ clients)**
- Build multi-tenant backend
- Visual editor for clients
- One codebase serves all sites
- Subdomain routing
- Billing automation

---

## 🛠️ Tech Stack

- **Frontend:** React 18 + TypeScript
- **Build:** Vite 5
- **Styling:** Vanilla CSS (no framework)
- **Forms:** Netlify Forms
- **Hosting:** Netlify
- **Version Control:** Git

**Why this stack?**
- Fast to build
- Easy to customize
- Low/no ongoing costs
- Performant
- Maintainable

---

## 📝 Customization Examples

### **Example 1: Simple Rebrand**

Change 3 things:
1. Colors in `src/styles.css`
2. Business name in `site.config.js`
3. Menu items in `src/data/menu.json`

**Time:** 30 minutes

### **Example 2: Layout Changes**

Hide sections client doesn't need:
- Comment out `<FAQ />` in `src/App.tsx`
- Remove Instagram section if no social
- Simplify to single location

**Time:** 15 minutes

### **Example 3: Full Custom**

- Custom colors and fonts
- Unique hero layout
- Additional pages (catering menu, gallery)
- Custom components

**Time:** 2-4 hours

---

## 🎯 Customer Acquisition

### **Where to Find Clients:**

1. **Local Markets:**
   - Queen Vic Market (Melbourne)
   - Farmers markets
   - Food truck rallies

2. **Online:**
   - Instagram (search #foodtruck #foodvan)
   - Facebook groups (food truck communities)
   - Reddit (r/foodtrucks, r/smallbusiness)

3. **Partnerships:**
   - Market organizers
   - Food truck associations
   - Catering directories

4. **Referrals:**
   - Carly refers her friends
   - Each client refers others
   - Build reputation

### **Marketing Angle:**

**"Professional food business websites for $500 - live in 48 hours"**

Show them:
- Carly's site (live example)
- Mobile responsive demo
- Fast load times
- Built-in contact forms
- SEO optimized

Most food businesses have:
- ❌ No website at all
- ❌ Terrible DIY Wix site
- ❌ Just an Instagram page
- ❌ Outdated WordPress site

Your offer is **instantly better** than what they have.

---

## 🎁 Bonus: Gifting Economy Model

You can replicate Carly's model:

**Offer:** "I'll build your website in exchange for [your product]"

**Examples:**
- Taco truck: Tacos for 6 months
- Cafe: Daily coffee for a year
- Bakery: Weekly bread delivery
- Meal prep: Weekly meals

**Why this works:**
- Gets you fed/caffeinated
- Builds relationships
- Creates loyalty (they'll refer others)
- Great marketing story
- Makes business more human

---

## 📞 Support

**Template Questions:**
- See: [CREATE_NEW_SITE.md](CREATE_NEW_SITE.md)
- See: [docs/CONTENT_GUIDE.md](docs/CONTENT_GUIDE.md)

**Technical Issues:**
- Check: [DECISIONS.md](DECISIONS.md)
- Check: [docs/HANDOFF_GUIDE.md](docs/HANDOFF_GUIDE.md)

---

## 🚀 Let's Build!

**Your first client is the hardest.** After Carly, it gets easier:

- Client #2: 2 hours
- Client #5: 1 hour
- Client #10: 30 minutes

You'll develop:
- Reusable content templates
- Streamlined workflow
- Standard pricing
- Proven sales process

**Start with Carly. Prove the model. Scale from there.** 💪

---

**Questions? Let's talk!** 🙏
