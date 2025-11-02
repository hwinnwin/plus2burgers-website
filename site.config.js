/**
 * SITE CONFIGURATION
 *
 * This file controls all the customizable content for this food business website.
 * Copy this template to create new sites - just change the values below!
 */

export default {
  // ============================================
  // BUSINESS INFORMATION
  // ============================================
  business: {
    name: "Carly's Food Vans",
    tagline: "Food with Heart. Choice with Integrity.",
    description: "Conscious food for all — vegan roots, open table",
    domain: "beanbrewed.com.au",
  },

  // ============================================
  // CONTACT & SOCIAL
  // ============================================
  contact: {
    email: "beanbrewed777@gmail.com",
    phone: "+61 400 000 000", // UPDATE THIS
    instagram: "curlycarlyfoodvan",
    instagramUrl: "https://instagram.com/curlycarlyfoodvan",
  },

  // ============================================
  // BRANDING
  // ============================================
  branding: {
    // Primary colors (use hex codes)
    colors: {
      background: "#0f1012",
      text: "#f3f5f7",
      accent: "#e9b949",
      muted: "#b6c0cc",
    },
    // Font choices (will use system fonts by default)
    fonts: {
      body: "ui-sans-serif, system-ui, -apple-system",
      heading: "ui-sans-serif, system-ui, -apple-system",
    },
  },

  // ============================================
  // LOCATIONS
  // ============================================
  locations: [
    {
      name: "Queen Vic Market",
      badge: "100% Vegan Kitchen",
      description: "Our original van lives here every weekend—fully plant-based menu, dairy milk optional for coffee.",
      address: "Queen Victoria Market, F Shed, Melbourne VIC",
      hours: "Saturday & Sunday • 8:00am – 3:00pm",
      mapUrl: "https://goo.gl/maps/6hMavdQMarket",
      notes: [
        "Seasonal specials rotate weekly",
        "Bring your keep cup for $1 off coffee",
      ],
    },
    {
      name: "Events Van",
      badge: "Custom Menus Available",
      description: "From weddings to workplace lunches, we build menus with you. Plant-based? Flexitarian? We'll plan it together.",
      address: "Greater Melbourne & regional travel on request",
      hours: "Bookings • Minimum 14 days notice preferred",
      mapUrl: "https://carlyfoodvan.com/events",
      notes: [
        "100% vegan menu available on request",
        "Certified food-safety crew",
      ],
    },
  ],

  // ============================================
  // MENU ITEMS
  // ============================================
  menu: [
    {
      id: 1,
      name: "Smoky Jackfruit Roll",
      description: "Pulled jackfruit, charred capsicum, pickled slaw, tamarind BBQ on a toasted roll.",
      price: 14.5,
      van: "Queen Vic Market",
      tags: ["vegan", "contains-gluten"],
      image: {
        url: "https://images.unsplash.com/photo-1619221882420-f41f5a3c3e3b?auto=format&fit=crop&w=800&q=80",
        alt: "Smoky jackfruit roll with vibrant pickled slaw",
      },
    },
    // Add more menu items here...
  ],

  // ============================================
  // COPY/MESSAGING
  // ============================================
  copy: {
    hero: {
      kicker: "Carly • Conscious Food Vans",
      tagline: "Food with Heart. Choice with Integrity.",
      subline: "Three vans, one philosophy: honest sourcing, transparent menus, and an open table that still honors our vegan roots.",
      primaryCta: { label: "Find Us", href: "#locations" },
      secondaryCta: { label: "Book for Events", href: "#contact" },
    },

    about: {
      heading: "Why Carly Cooks",
      intro: "Carly started slinging vegan eats from a tiny van with one promise: cook like you care, serve like you mean it.",
      // Add more about copy...
    },

    philosophy: {
      heading: "Our Food Philosophy",
      intro: "Vegan is the lens we cook through. Inclusivity is the room we host in.",
      // Add more philosophy copy...
    },

    // Vegan community banner
    banner: {
      show: true, // Set to false to hide banner
      leadIn: "To our vegan family: you built this with us.",
      body: "Queen Vic Market stays your 100% vegan kitchen (dairy milk optional). Our events crew can still run fully vegan on request.",
      ctaLabel: "Read the full FAQ",
      ctaHref: "#faq",
    },
  },

  // ============================================
  // FEATURES TO ENABLE/DISABLE
  // ============================================
  features: {
    showBanner: true, // Vegan community banner
    showFAQ: true,
    showInstagram: true,
    showMenu: true,
    showLocations: true,
    showPhilosophy: true,
    showContactForm: true,
  },
}
