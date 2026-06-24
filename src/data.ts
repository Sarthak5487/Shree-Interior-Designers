import { Project, Service, PosterTheme } from './types';

export const SERVICES: Service[] = [
  {
    id: 'res-design',
    title: 'Luxury Residential Design',
    description: 'We turn four walls into visual masterpieces customized to your lifestyle. From luxurious living rooms to cozy bedroom sanctuaries, we control the entire process from conceptual blueprints to turnkey setups.',
    features: ['3D Space Visualization', 'Custom Wall Cladding & Woodwork', 'Premium Color Schemes', 'Curated Decor & Accents'],
    iconName: 'Home'
  },
  {
    id: 'comm-design',
    title: 'High-Impact Commercial Spaces',
    description: 'Boost employee productivity and attract customers checkouts. We design offices, showrooms, retail outlets, clinics, and studios in Badlapur that represent your corporate prestige and optimize workflow.',
    features: ['Ergonomic Workspace Layouts', 'Visual Product Merchandising', 'Corporate Lobby Entryways', 'Professional Task Lighting'],
    iconName: 'Briefcase'
  },
  {
    id: 'modular-kitchen',
    title: 'Ergonomic Modular Kitchens',
    description: 'Functional, beautiful, and durable. Our modular kitchens utilize high-grade boiled water resistant (BWR) marine plywood, premium rust-free baskets, soft-close hinges, and customized storage pull-outs.',
    features: ['Parallel or L-Shaped Layouts', 'Waterproof Woodwork Base', 'Soft-Close Acrylic Cabinets', 'Built-in Appliance Chimneys'],
    iconName: 'ChefHat'
  },
  {
    id: 'false-ceiling',
    title: 'Modern False Ceilings & Lighting',
    description: 'Upgrade your overhead vistas with beautiful gypsum or POP ceilings. We build state-of-the-art designs integrating stylish profile lighting, cove LED backlights, and precise spot focus grids.',
    features: ['Saint-Gobain Gypsum Board Base', 'Warm Indirect Cove Strip Lighting', 'PVC/Wooden Ceiling Inlays', 'Precision Electrical Layouts'],
    iconName: 'Layers'
  },
  {
    id: 'wardrobes',
    title: 'Bespoke Wardrobes & Storage',
    description: 'Sleek floor-to-ceiling storage answers. Choose from premium sliding wardrobes, swing doors, walk-in closets, or TV units designed with integrated lighting and seamless hardware.',
    features: ['German Hettich Slide Rollers', 'Toughened Glass Backlit Doors', 'Hidden Drawer Safes', 'Premium Textured Laminates'],
    iconName: 'FolderClosed'
  },
  {
    id: 'turnkey',
    title: 'Turnkey Execution & Carpentry',
    description: 'Leave the heavy lifting to us! We manage the local labor, carpenters, painters, and electricians in Badlapur to execute the structural work on budget, on time, and without stress.',
    features: ['Hassle-free Supervisor Oversight', 'Strict Budget Code Compliance', 'Transparent Material Invoices', 'Post-Handover Quality Support'],
    iconName: 'Hammer'
  }
];

export const PROJECTS: Project[] = [
  {
    id: 'proj-1',
    title: 'The Golden Crest Living Room',
    category: 'residential',
    image: '/src/assets/images/luxury_living_room_1782225769532.jpg',
    description: 'A luxurious residential makeover at Katrap, Badlapur East. Features warm ambient illumination, modular timber vertical paneling, and curated brass furniture trims representing stylish Indian family living.',
    features: ['Walnut Veneer Panel Wall', 'Recessed Profile Lighting', 'Marble Accent Floor Bordering', 'Custom Curved Velvet Sofa Seat'],
    area: 'Katrap, Badlapur East'
  },
  {
    id: 'proj-2',
    title: 'Nexus Corporate Lobby',
    category: 'commercial',
    image: '/src/assets/images/modern_office_lobby_1782225784603.jpg',
    description: 'A brand-enhancing, functional corporate office reception lobby at Kalyan-Badlapur Road. Blends professional minimalist concrete-look plaster, deep walnut timber inlays, and sleek brass metal finishes.',
    features: ['Custom Fluted Wood Reception Desk', 'Vertical Lush Hydroponic Accent Wall', 'Industrial Pendant LED Profiles', 'Polystyrene Soundproof Ceilings'],
    area: 'Badlapur West'
  },
  {
    id: 'proj-3',
    title: 'Acrylic L-Shape Modular Kitchen',
    category: 'residential',
    image: 'https://images.unsplash.com/photo-1556911220-e15b29be8c8f?auto=format&fit=crop&q=80&w=800',
    description: 'High-gloss acrylic handleless modular kitchen overlooking the Badlapur hills. Fully equipped with soft-close tandem boxes, BWR plywood core, and stylish quartz stone countertop.',
    features: ['Prestige Soft-Close Inlay Drawers', 'High-Gloss White & Charcoal Acrylic', 'Integrated Profile Concealed Pulls', 'Built-in Under-Cabinet Spotlights'],
    area: 'Gandhar Nagar, Badlapur'
  },
  {
    id: 'proj-4',
    title: 'Elite Executive Dental Clinic',
    category: 'commercial',
    image: 'https://images.unsplash.com/photo-1629909613654-28e377c37b09?auto=format&fit=crop&q=80&w=800',
    description: 'A soothing clinical environment designed to minimize patient anxiety. Features soft pastel wall profiles, clean chemical-resistant solid acrylic counters, and custom hidden storage modules.',
    features: ['Optimized Operator Ergonomics', 'Antibacterial Surface Coating', 'Warm Indirect Cove Strip Lighting', 'Sleek Sound-Insulated Glass Partitions'],
    area: 'Ambernath East'
  },
  {
    id: 'proj-5',
    title: 'The Wooden Haven Bedroom & Wardrobes',
    category: 'residential',
    image: 'https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?auto=format&fit=crop&q=80&w=800',
    description: 'A warm, texture-focused master sanctuary featuring modular sliding wardrobes in charcoal oak laminate, paired with a custom cushioned headboard panel and warm bedside reading spotlights.',
    features: ['Germany-Tech Sliding Closet Doors', 'Integrated LED Closet Hanging Rods', 'Suede Fabric Tufted Headboard Wall', 'Floating Floating Bed Frame'],
    area: 'Shirgaon, Badlapur East'
  },
  {
    id: 'proj-6',
    title: 'Stellar Fashion Boutique',
    category: 'commercial',
    image: 'https://images.unsplash.com/photo-1441986300917-64674bd600d8?auto=format&fit=crop&q=80&w=800',
    description: 'An elegant retail space built to showcase premium designer ethnic garments. Golden stainless-steel display racks are backlit by clean 4000K daylight-white LEDs, maximizing product focus.',
    features: ['Brushed Gold Garment Framing', 'High-Density Focus Tracks', 'Plush Lounge Trial Rooms', 'Minimalist Cash Out Counter'],
    area: 'Kalyan Station Road'
  }
];

export const POSTER_THEMES: PosterTheme[] = [
  {
    id: 'gold-charcoal',
    name: 'Editorial Charcoal & Gold',
    bgClass: 'bg-[#2d2926] text-[#dfd9cc]',
    bgStyle: {
      backgroundImage: `radial-gradient(circle at top right, #3b3734 0%, #2d2926 75%, #1c1a18 100%)`
    },
    textPrimary: 'text-[#fdfaf5]',
    textSecondary: 'text-[#ebdcb9]',
    accentText: 'text-[#ebdcb9]',
    accentBg: 'bg-gradient-to-r from-[#ebdcb9] to-[#c5a059]',
    borderClass: 'border-[#c5a059]/30'
  },
  {
    id: 'wood-cream',
    name: 'Editorial Cream & Brass',
    bgClass: 'bg-[#fdfaf5] text-[#2d2926]',
    bgStyle: {
      backgroundImage: `linear-gradient(135deg, #fdfaf5 0%, #f4eae1 100%)`
    },
    textPrimary: 'text-[#2d2926]',
    textSecondary: 'text-[#2d2926]/70',
    accentText: 'text-[#c5a059]',
    accentBg: 'bg-[#2d2926]',
    borderClass: 'border-[#c5a059]/30'
  },
  {
    id: 'midnight-emerald',
    name: 'Luxury Malachite & Brass',
    bgClass: 'bg-stone-950 text-emerald-50',
    bgStyle: {
      backgroundImage: `radial-gradient(circle at top, #062f21 0%, #022316 40%, #01130b 100%)`
    },
    textPrimary: 'text-white',
    textSecondary: 'text-emerald-200/80',
    accentText: 'text-yellow-400',
    accentBg: 'bg-gradient-to-r from-yellow-500 to-amber-600',
    borderClass: 'border-yellow-500/20'
  },
  {
    id: 'bright-modernist',
    name: 'Crisp Minimalist Studio',
    bgClass: 'bg-white text-slate-900',
    bgStyle: {
      backgroundImage: `linear-gradient(180deg, #ffffff 0%, #f8fafc 100%)`
    },
    textPrimary: 'text-slate-900',
    textSecondary: 'text-slate-500',
    accentText: 'text-amber-600',
    accentBg: 'bg-amber-600',
    borderClass: 'border-slate-200'
  }
];

export const GBP_OPTIMIZATION_STEPS = [
  {
    title: 'Choose the Right Category',
    desc: 'Select "Interior Designer" as the Primary Category. Then, add additional categories like "Interior Decorator", "Kitchen Remodeler", and "Office Furniture Supplier" to expand your Badlapur reach.',
    badge: 'Category'
  },
  {
    title: 'Set Service Areas Proactively',
    desc: 'Instead of just listing Badlapur, explicitly define support for neighboring cities: "Ambernath", "Kalyan", "Ulhasnagar", and "Dombivli". This boosts your listing in "near me" feeds.',
    badge: 'Search Area'
  },
  {
    title: 'Draft an Aesthetic Introduction',
    desc: 'Write: "Shree Interior Designers is Badlapur\'s premier service for luxury residential makeovers and highly functional commercial layouts. Since we create the art of stylish living, we do Turnkey designs, modular kitchens, wardrobes & false ceilings."',
    badge: 'Description'
  },
  {
    title: 'Trigger Clients to Paste Reviews',
    desc: 'Ask happy homeowners to leave 5-star ratings. Reviews mentioning keywords like "modular kitchen", "false ceiling in Badlapur", or "best decorator" dramatically lift Google Maps rankings!',
    badge: 'Reviews'
  },
  {
    title: 'Upload Portfolio Photos Weekly',
    desc: 'Google values freshness. Post high-res vertical and horizontal photos of finished carpentry, false ceilings, and painting sites directly via Google Business dashboard.',
    badge: 'Photos'
  }
];

export const LOCAL_SEO_SAMPLES = {
  aboutUs: `Shree Interior Designers is the premier choice for exquisite spatial styling in Badlapur, Maharashtra. Led by specialized craftspeople, we specialize in high-end Residential and robust Commercial sites on a turnkey execution basis. From conceptual 3D drafts to tailored modular kitchens, sleek false ceilings, luxury wardrobes, and commercial workstations, we turn any vacant plot or concrete shell into "The Art of Stylish Living". Serving Badlapur East/West, Ambernath, Kalyan, and surroundings with prompt, professional, and budget-friendly consultations.`,
  reviewRequest: `Hi! Thank you for trusting Shree Interior Designers with your project in Badlapur. We would love if you could spend 1 minute writing an honest Google review of our services. It helps other families in Badlapur find reliable and high-quality local interior design. Click here to leave a review: [Paste Google Review Link Here]`,
  socialBio: `✨ Shree Interior Designers ✨
🏡 Luxury Residential & Modern Commercial Designs in Badlapur, Maharashtra.
🛋️ Turnkey Woodwork, Modular Kitchens, False Ceilings, and Custom Storage.
📞 Call / WhatsApp Manoj: 8208476979
📧 Email: manojj2777@gmail.com
🌟 "Creating the Art of Stylish Living"`
};
