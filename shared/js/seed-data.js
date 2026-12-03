/**
 * DOORS GALLERY — Showroom Seed Data (v4)
 * Real Doors Gallery collections (Modern LV, Flat Panel, Custom YL, Frameless FL,
 * Hardware Collection, Closet Collection, Exterior Doors), Admin-managed Header Nav,
 * Admin-managed Static Pages (About Us & Services), and Section Visibility Configs.
 */

const IMG_MODERN_DARK = 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1200&q=80';
const IMG_MODERN_WARM = 'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1200&q=80';
const IMG_MODERN_LIGHT = 'https://images.unsplash.com/photo-1600566753376-12c8ab7fb75b?auto=format&fit=crop&w=1200&q=80';
const IMG_FRAMELESS = 'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=1200&q=80';
const IMG_CLOSET = 'https://images.unsplash.com/photo-1558997519-83ea9252edf8?auto=format&fit=crop&w=1200&q=80';
const IMG_HARDWARE = 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?auto=format&fit=crop&w=1200&q=80';
const IMG_EXTERIOR = 'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=1200&q=80';

export const INITIAL_SEED_DATA = {
  // 1. Initial Admin Accounts
  admins: [
    {
      id: 'admin-001',
      username: 'admin',
      passwordHash: 'admin',
      name: 'Showroom Administrator',
      email: 'admin@doorsgallery.com',
      role: 'superadmin',
      isActive: true,
      createdAt: '2025-01-01T00:00:00Z'
    }
  ],

  // 2. Global Site Settings, Header Navigation & Homepage Configurations
  settings: {
    companyName: 'DOORS GALLERY',
    tagline: 'Premium Interior, Exterior & Closet Door Systems',
    logoUrl: '../shared/assets/logo-mark.png',
    logoBadgeUrl: '../shared/assets/logo.jpeg',
    phone: '+1 (800) 942-7678',
    email: 'sales@doorsgallery.net',
    tradeLine: '+1 (800) 942-7678',
    catalogPdfUrl: '#',
    certifications: 'Premium European Hardware • Full Set Included',
    copyright: '© 2026 DOORS GALLERY. ALL RIGHTS RESERVED.',

    // Admin-Managed Header Navigation (Shared Across All Frontend Pages)
    headerNav: [
      {
        id: 'nav-catalog',
        label: 'Catalog',
        href: 'catalog.html',
        sortOrder: 1,
        visible: true,
        children: []
      },
      {
        id: 'nav-services',
        label: 'Services',
        href: 'page.html?slug=installation',
        sortOrder: 2,
        visible: true,
        children: [
          { id: 'nav-srv-inst', label: 'Installation', href: 'page.html?slug=installation', sortOrder: 1, visible: true },
          { id: 'nav-srv-deliv', label: 'Delivery', href: 'page.html?slug=delivery', sortOrder: 2, visible: true },
          { id: 'nav-srv-meas', label: 'Measurements', href: 'page.html?slug=measurements', sortOrder: 3, visible: true }
        ]
      },
      {
        id: 'nav-hardware',
        label: 'Hardware Collection',
        href: 'catalog.html?category=hardware-collection',
        sortOrder: 3,
        visible: true,
        children: [
          { id: 'nav-hw-1', label: 'Handles', href: 'catalog.html?category=hardware-collection', sortOrder: 1, visible: true },
          { id: 'nav-hw-2', label: 'Magnetic Locks', href: 'catalog.html?category=hardware-collection', sortOrder: 2, visible: true },
          { id: 'nav-hw-3', label: 'Hinges', href: 'catalog.html?category=hardware-collection', sortOrder: 3, visible: true }
        ]
      },
      {
        id: 'nav-interior',
        label: 'Interior Doors',
        href: 'catalog.html?category=modern-collection',
        sortOrder: 4,
        visible: true,
        children: [
          { id: 'nav-int-modern', label: 'Modern Collection', href: 'catalog.html?category=modern-collection', sortOrder: 1, visible: true },
          { id: 'nav-int-flat', label: 'Flat', href: 'catalog.html?category=flat-panel', sortOrder: 2, visible: true },
          { id: 'nav-int-custom', label: 'Custom', href: 'catalog.html?category=custom-doors', sortOrder: 3, visible: true },
          { id: 'nav-int-frameless', label: 'Frameless', href: 'catalog.html?category=frameless-collection', sortOrder: 4, visible: true }
        ]
      },
      {
        id: 'nav-exterior',
        label: 'Exterior Doors',
        href: 'catalog.html?category=exterior-doors',
        sortOrder: 5,
        visible: true,
        children: [
          { id: 'nav-ext-1', label: 'Modern Exterior', href: 'catalog.html?category=exterior-doors', sortOrder: 1, visible: true },
          { id: 'nav-ext-2', label: 'Classic Exterior', href: 'catalog.html?category=exterior-doors', sortOrder: 2, visible: true }
        ]
      },
      {
        id: 'nav-closet',
        label: 'Closet Collection',
        href: 'catalog.html?category=closet-sliding',
        sortOrder: 6,
        visible: true,
        children: [
          { id: 'nav-cl-sliding', label: 'Custom Made Sliding Closet Doors', href: 'catalog.html?category=closet-sliding', sortOrder: 1, visible: true },
          { id: 'nav-cl-folding', label: 'Custom Made Folding Closet Doors', href: 'catalog.html?category=closet-folding', sortOrder: 2, visible: true }
        ]
      },
      {
        id: 'nav-about',
        label: 'About Us',
        href: 'page.html?slug=about-us',
        sortOrder: 7,
        visible: true,
        children: []
      }
    ],

    // 3 Rotating Hero Banners (Editable in Admin Settings)
    heroAutoplayMs: 5000,
    heroBanners: [
      {
        id: 'banner-1',
        badge: 'DOORS GALLERY • MODERN COLLECTION',
        headline: 'Modern LV Interior Doors — Full Set Included',
        subheadline: 'Door slab, Euro magnetic lock, casing, extension, jamb, butterfly hinges, and 15+ handle styles starting at $550.',
        imageUrl: IMG_MODERN_DARK,
        ctaText: 'Explore Modern Collection',
        ctaLink: 'catalog.html?category=modern-collection',
        secondaryCtaText: 'Request Quote',
        secondaryCtaLink: '#quote-modal'
      },
      {
        id: 'banner-2',
        badge: 'FRAMELESS & CUSTOM YL SERIES',
        headline: 'Flush Frameless & Custom Architectural Doors',
        subheadline: 'Hidden hinges, concrete and oak finishes, and custom 80" to 96" heights tailored to your interior.',
        imageUrl: IMG_FRAMELESS,
        ctaText: 'Explore Frameless',
        ctaLink: 'catalog.html?category=frameless-collection',
        secondaryCtaText: 'View Custom YL',
        secondaryCtaLink: 'catalog.html?category=custom-doors'
      },
      {
        id: 'banner-3',
        badge: 'CLOSET & HARDWARE COLLECTIONS',
        headline: 'Custom Sliding & Folding Closet Doors',
        subheadline: 'Tailored sliding and folding closet systems up to 96" height paired with European magnetic hardware.',
        imageUrl: IMG_MODERN_WARM,
        ctaText: 'Explore Closet Doors',
        ctaLink: 'catalog.html?category=closet-sliding',
        secondaryCtaText: 'Hardware Collection',
        secondaryCtaLink: 'catalog.html?category=hardware-collection'
      }
    ],

    hero: {
      directive: 'Doors Gallery • Premium Interior Doors',
      headline: 'Modern LV Interior Doors — Full Set Included',
      subheadline: 'Door slab, Euro magnetic lock, casing, extension, jamb, butterfly hinges, and 15+ handle styles.',
      imageUrl: IMG_MODERN_DARK,
      modelBadge: 'Modern Collection',
      metricsPill: 'Full Set Included • Euro Magnetic Lock • 80" & 96" Heights'
    },

    philosophy: {
      tag: 'Architectural Craftsmanship',
      quote: '“A door should either dissolve effortlessly into the architectural plane or celebrate pure material craft.”',
      attribution: 'Doors Gallery Design Standard'
    },

    // Homepage Section Visibility Configs (Managed on Dedicated Password-Gated Admin Page)
    sectionConfigs: {
      categories: {
        enabled: true,
        tag: '01 / Collections',
        title: 'Product Categories',
        subtitle: 'Browse Doors Gallery interior, closet, exterior, and hardware collections.'
      },
      newArrivals: {
        enabled: true,
        tag: '02 / Latest Releases',
        title: 'New Models',
        subtitle: 'Latest Modern LV, Custom YL, and Frameless FL releases with full hardware sets included.',
        maxItems: 5
      },
      bestSellers: {
        enabled: true,
        tag: '03 / Most Specified',
        title: 'Category Best Sellers',
        subtitle: 'Top-performing models across our core collections, ready for residential and commercial orders.',
        maxItems: 5
      },
      mechanicalSystems: {
        enabled: true,
        tag: '04 / Hardware & Motion',
        title: '8 Mechanical Door Systems',
        subtitle: 'Precision opening typologies engineered for zero-tolerance jambs and smooth spatial transitions.',
        maxItems: 8
      },
      projects: {
        enabled: true,
        tag: '05 / Portfolio & Feedback',
        title: 'Completed Projects',
        subtitle: 'Installed residential and commercial projects with verified architect and client feedback.',
        maxItems: 6
      },
      inquiry: {
        enabled: true,
        tag: '06 / Project Estimation',
        title: 'Request a Quote',
        subtitle: 'Leave your name, phone number, and email — our specialist will contact you promptly.'
      },
      testimonials: {
        enabled: true,
        tag: '07 / Client Reviews',
        title: 'Architect & Builder Endorsements',
        subtitle: 'Feedback from design studios and contractors specifying Doors Gallery.'
      }
    },

    // Showroom Locations
    showrooms: [
      { city: 'Los Angeles', address: '8687 Melrose Ave, West Hollywood, CA' },
      { city: 'New York', address: '520 West 28th St, Chelsea, NY' }
    ]
  },

  // 2B. Admin-Managed Static Pages (Services & About Us)
  pages: [
    {
      id: 'page-about-us',
      slug: 'about-us',
      title: 'About Doors Gallery',
      subtitle: 'Premium Interior, Frameless, Exterior & Custom Closet Doors',
      heroImage: IMG_MODERN_WARM,
      showContactBlock: true,
      isActive: true,
      updatedAt: '2026-01-01T00:00:00Z',
      contentHtml: `
        <h2>Crafted for Modern Interiors</h2>
        <p><strong>Doors Gallery</strong> delivers European-engineered interior doors, frameless concealed systems, custom closet solutions, and precision magnetic hardware designed for contemporary homes and commercial projects.</p>
        <h3>Full Set Included Standard</h3>
        <p>Every Modern, Flat Panel, Custom, and Frameless door set is supplied complete with door slab, jamb, casing, extension, European magnetic lock, hinges, and your choice from 15+ handle styles.</p>
        <h3>Direct Showroom Contact</h3>
        <p>Visit our showroom or call our direct line below for measurements, finish samples, and project pricing.</p>
      `
    },
    {
      id: 'page-installation',
      slug: 'installation',
      title: 'Professional Door Installation',
      subtitle: 'Services / Precision On-Site Fitting',
      heroImage: IMG_FRAMELESS,
      showContactBlock: true,
      isActive: true,
      updatedAt: '2026-01-01T00:00:00Z',
      contentHtml: `
        <h2>Certified Installation Team</h2>
        <p>Our experienced installers handle every opening with millimeter accuracy — from standard interior pre-hung frames to zero-jamb frameless concealed doors and custom sliding or folding closet tracks.</p>
        <ul>
          <li>Laser-leveled jamb alignment and concealed hinge calibration</li>
          <li>Magnetic latch, handle, and drop-seal hardware fitting</li>
          <li>Clean jobsite wrap-up and final walkthrough inspection</li>
        </ul>
      `
    },
    {
      id: 'page-delivery',
      slug: 'delivery',
      title: 'Safe Delivery & Logistics',
      subtitle: 'Services / Crated Showroom & Jobsite Delivery',
      heroImage: IMG_MODERN_LIGHT,
      showContactBlock: true,
      isActive: true,
      updatedAt: '2026-01-01T00:00:00Z',
      contentHtml: `
        <h2>Protected Delivery to Your Doorstep</h2>
        <p>All door slabs, jambs, glass panels, and hardware kits are packed with corner protection and delivered safely to your home or project jobsite.</p>
        <ul>
          <li>Scheduled local white-glove delivery windows</li>
          <li>Reinforced crating for nationwide freight orders</li>
          <li>Complimentary showroom warehouse Will-Call pickup</li>
        </ul>
      `
    },
    {
      id: 'page-measurements',
      slug: 'measurements',
      title: 'On-Site Measurements',
      subtitle: 'Services / Rough Opening Verification',
      heroImage: IMG_CLOSET,
      showContactBlock: true,
      isActive: true,
      updatedAt: '2026-01-01T00:00:00Z',
      contentHtml: `
        <h2>Accurate Rough Opening Measurements</h2>
        <p>Before production or dispatch, our measurement specialists verify every wall thickness, opening width, ceiling height, and swing direction so your doors fit seamlessly on installation day.</p>
        <ul>
          <li>Standard sizes: 28", 30", 32", 36" (80" and 96" heights)</li>
          <li>Recommended rough opening: +2" width and height</li>
          <li>Custom sizing available for YL Custom and Closet collections</li>
        </ul>
      `
    }
  ],

  // 3. Brands Directory
  brands: [
    {
      id: 'brand-dg-lv',
      name: 'Doors Gallery — LV Series',
      slug: 'doors-gallery-lv',
      originCountry: 'Europe',
      bio: 'Modern and Flat Panel interior doors supplied as a complete set with Euro magnetic lock, jamb, casing, extension, butterfly hinges, and 15+ handle styles.',
      logo: '',
      heroBanner: IMG_MODERN_DARK,
      isActive: true
    },
    {
      id: 'brand-dg-yl',
      name: 'Doors Gallery — Custom YL',
      slug: 'doors-gallery-yl',
      originCountry: 'Europe',
      bio: 'Bespoke architectural interior doors available in 6\'-8" (80") and 8\'-0" (96") heights with glass inlays and black or gold hardware combinations.',
      logo: '',
      heroBanner: IMG_MODERN_WARM,
      isActive: true
    },
    {
      id: 'brand-dg-fl',
      name: 'Doors Gallery — Frameless FL',
      slug: 'doors-gallery-fl',
      originCountry: 'Europe',
      bio: 'Zero-casing flush frameless doors with hidden hinges, Euro magnetic locks, and tactile concrete, oak, and shagreen surfaces.',
      logo: '',
      heroBanner: IMG_FRAMELESS,
      isActive: true
    },
    {
      id: 'brand-dg-closet',
      name: 'Doors Gallery — Closet & Hardware',
      slug: 'doors-gallery-closet-hardware',
      originCountry: 'Europe',
      bio: 'Custom-made sliding and folding closet doors up to 96" height, paired with 30+ European lock and knurled handle designs.',
      logo: '',
      heroBanner: IMG_CLOSET,
      isActive: true
    }
  ],

  // 4. Categories (Matching Doors Gallery Real Collections)
  categories: [
    {
      id: 'cat-modern',
      name: 'Modern Collection',
      slug: 'modern-collection',
      parentGroup: 'Interior Doors',
      description: 'LV Models with sleek glass accents and matte concrete, wood, or solid finishes. Full set included.',
      coverImage: IMG_MODERN_DARK,
      sortOrder: 1,
      isActive: true
    },
    {
      id: 'cat-flat',
      name: 'Flat Panel Collection',
      slug: 'flat-panel',
      parentGroup: 'Interior Doors',
      description: 'Clean-lined LV flat panel doors in Golden Oak and Wenge. Full set included.',
      coverImage: IMG_MODERN_WARM,
      sortOrder: 2,
      isActive: true
    },
    {
      id: 'cat-custom',
      name: 'Custom Door Collection',
      slug: 'custom-doors',
      parentGroup: 'Interior Doors',
      description: 'Model YL custom interior doors in 80" ($800) and 96" ($1,200) heights with black or gold hardware options.',
      coverImage: IMG_MODERN_LIGHT,
      sortOrder: 3,
      isActive: true
    },
    {
      id: 'cat-frameless',
      name: 'Frameless Collection',
      slug: 'frameless-collection',
      parentGroup: 'Interior Doors',
      description: 'Model FL flush concealed doors with hidden hinges and Euro magnetic lock ($850 full set).',
      coverImage: IMG_FRAMELESS,
      sortOrder: 4,
      isActive: true
    },
    {
      id: 'cat-closet-sliding',
      name: 'Custom Made Sliding Closet Doors',
      slug: 'closet-sliding',
      parentGroup: 'Closet Collection',
      description: 'Custom sliding closet doors in White, Black, Mirror, or any catalog material. Height up to 80" ($190) / 96" ($230).',
      coverImage: IMG_CLOSET,
      sortOrder: 5,
      isActive: true
    },
    {
      id: 'cat-closet-folding',
      name: 'Custom Made Folding Closet Doors',
      slug: 'closet-folding',
      parentGroup: 'Closet Collection',
      description: 'Custom folding closet doors in any catalog finish. Height up to 80" ($190) / 96" ($230).',
      coverImage: IMG_CLOSET,
      sortOrder: 6,
      isActive: true
    },
    {
      id: 'cat-hardware',
      name: 'Hardware Collection',
      slug: 'hardware-collection',
      parentGroup: 'Hardware Collection',
      description: '30+ lock designs, European magnetic lock sets, knurled handles, and concealed hinges.',
      coverImage: IMG_HARDWARE,
      sortOrder: 7,
      isActive: true
    },
    {
      id: 'cat-exterior',
      name: 'Exterior Doors',
      slug: 'exterior-doors',
      parentGroup: 'Exterior Doors',
      description: 'Architectural modern and classic exterior entry doors (expandable in Admin).',
      coverImage: IMG_EXTERIOR,
      sortOrder: 8,
      isActive: true
    }
  ],

  // 5. Strict 8 Mechanical Door Systems
  mechanicalSystems: [
    {
      id: 'sys-single-swing',
      code: 'SW-101',
      name: 'Single Swing',
      description: 'Standard or flush concealed jamb with magnetic latch and smooth quiet closing.',
      capacity: '160 kg / 352 lbs',
      maxHeight: '96" (8ft)',
      frameType: 'Pre-Hung / Zero-Jamb',
      svg: `<svg class="w-12 h-10 stroke-current fill-none stroke-[1.3]" viewBox="0 0 64 48">
        <line opacity="0.4" stroke="currentColor" stroke-dasharray="2 2" x1="8" x2="8" y1="40" y2="8"></line>
        <line x1="8" x2="48" y1="40" y2="40"></line>
        <path d="M8,40 A32,32 0 0,1 40,8" opacity="0.5" stroke-dasharray="3 3"></path>
        <rect fill="currentColor" height="4" width="4" x="6" y="38"></rect>
        <line stroke-width="2" x1="8" x2="38" y1="40" y2="12"></line>
      </svg>`
    },
    {
      id: 'sys-single-pocket',
      code: 'PK-202',
      name: 'Single Pocket',
      description: 'Trackless flush threshold sliding cleanly inside wall cavities with soft-close.',
      capacity: '140 kg / 308 lbs',
      maxHeight: '96" (8ft)',
      frameType: 'Cavity Cassette Frame',
      svg: `<svg class="w-12 h-10 stroke-current fill-none stroke-[1.3]" viewBox="0 0 64 48">
        <rect fill="currentColor" fill-opacity="0.1" height="8" width="24" x="4" y="20"></rect>
        <line stroke-width="1.5" x1="4" x2="28" y1="20" y2="20"></line>
        <line stroke-width="1.5" x1="4" x2="28" y1="28" y2="28"></line>
        <rect fill="currentColor" height="4" width="34" x="24" y="22"></rect>
        <line stroke-dasharray="2 2" x1="28" x2="58" y1="12" y2="12"></line>
        <path d="M42 16 L48 12 L42 8" fill="none"></path>
      </svg>`
    },
    {
      id: 'sys-double-swing',
      code: 'DS-303',
      name: 'Double Swing',
      description: 'Paired architectural leaves with magnetic center rebate and tight reveal margins.',
      capacity: '200 kg / leaf',
      maxHeight: '96" (8ft)',
      frameType: 'Dual Shadow Reveal',
      svg: `<svg class="w-12 h-10 stroke-current fill-none stroke-[1.3]" viewBox="0 0 64 48">
        <line opacity="0.4" stroke-dasharray="2 2" x1="8" x2="56" y1="40" y2="40"></line>
        <path d="M8,40 A24,24 0 0,1 32,16" opacity="0.5" stroke-dasharray="2 2"></path>
        <path d="M56,40 A24,24 0 0,0 32,16" opacity="0.5" stroke-dasharray="2 2"></path>
        <line stroke-width="2" x1="8" x2="26" y1="40" y2="18"></line>
        <line stroke-width="2" x1="56" x2="38" y1="40" y2="18"></line>
      </svg>`
    },
    {
      id: 'sys-double-pocket',
      code: 'DP-404',
      name: 'Double Pocket',
      description: 'Synchronized bi-parting pocket leaves disappearing into dual wall cavities.',
      capacity: '150 kg / leaf',
      maxHeight: '96" (8ft)',
      frameType: 'Bi-Parting Cassette',
      svg: `<svg class="w-12 h-10 stroke-current fill-none stroke-[1.3]" viewBox="0 0 64 48">
        <rect fill="currentColor" fill-opacity="0.1" height="8" width="16" x="2" y="20"></rect>
        <rect fill="currentColor" fill-opacity="0.1" height="8" width="16" x="46" y="20"></rect>
        <rect fill="currentColor" height="4" width="18" x="14" y="22"></rect>
        <rect fill="currentColor" height="4" width="18" x="32" y="22"></rect>
      </svg>`
    },
    {
      id: 'sys-barn',
      code: 'BN-505',
      name: 'Barn System',
      description: 'Minimalist architectural top-suspension rail in brushed bronze or matte black.',
      capacity: '220 kg / 485 lbs',
      maxHeight: 'Solid Billet Rail',
      frameType: 'Top Surface Track',
      svg: `<svg class="w-12 h-10 stroke-current fill-none stroke-[1.3]" viewBox="0 0 64 48">
        <line stroke-width="2.5" x1="6" x2="58" y1="12" y2="12"></line>
        <circle cx="20" cy="12" fill="currentColor" r="3"></circle>
        <line stroke-width="1.5" x1="20" x2="20" y1="15" y2="22"></line>
        <rect fill="currentColor" fill-opacity="0.2" height="18" stroke-width="1.5" width="32" x="16" y="22"></rect>
      </svg>`
    },
    {
      id: 'sys-bypass',
      code: 'BP-606',
      name: 'Bypass System',
      description: 'Parallel sliding panels for wide multi-room transitions and custom closet zoning.',
      capacity: '180 kg / panel',
      maxHeight: 'Up to 96"',
      frameType: 'Recessed Ceiling Track',
      svg: `<svg class="w-12 h-10 stroke-current fill-none stroke-[1.3]" viewBox="0 0 64 48">
        <line stroke-dasharray="2 2" x1="6" x2="58" y1="16" y2="16"></line>
        <line stroke-dasharray="2 2" x1="6" x2="58" y1="24" y2="24"></line>
        <rect fill="currentColor" height="4" width="28" x="10" y="14"></rect>
        <rect fill="currentColor" height="4" width="28" x="26" y="22"></rect>
      </svg>`
    },
    {
      id: 'sys-bifold',
      code: 'BF-707',
      name: 'Bifold System',
      description: 'Flush folding partitions and custom folding closet doors with slim reveals.',
      capacity: '100 kg / leaf',
      maxHeight: 'Up to 96"',
      frameType: 'Overhead Pivot Carrier',
      svg: `<svg class="w-12 h-10 stroke-current fill-none stroke-[1.3]" viewBox="0 0 64 48">
        <line stroke-width="1.5" x1="6" x2="58" y1="12" y2="12"></line>
        <line stroke-width="2" x1="10" x2="26" y1="12" y2="34"></line>
        <line stroke-width="2" x1="26" x2="38" y1="34" y2="12"></line>
        <circle cx="26" cy="34" fill="currentColor" r="2.5"></circle>
      </svg>`
    },
    {
      id: 'sys-concealed-barn',
      code: 'CB-808',
      name: 'Concealed Barn',
      description: 'Invisible sliding mechanism milled entirely inside the top of the door slab.',
      capacity: '180 kg / 400 lbs',
      maxHeight: 'Zero Track Exposed',
      frameType: 'Internal Milled Track',
      svg: `<svg class="w-12 h-10 stroke-current fill-none stroke-[1.3]" viewBox="0 0 64 48">
        <rect fill="currentColor" fill-opacity="0.15" height="28" stroke-width="1.5" width="36" x="14" y="10"></rect>
        <line stroke-dasharray="3 2" stroke-width="1.5" x1="18" x2="46" y1="18" y2="18"></line>
        <circle cx="24" cy="18" fill="currentColor" r="2"></circle>
        <circle cx="40" cy="18" fill="currentColor" r="2"></circle>
      </svg>`
    }
  ],

  // 6. Product Groups
  productGroups: [
    {
      id: 'grp-modern-lv',
      name: 'Modern LV Full-Home Package',
      description: 'Popular LV interior models with Euro magnetic locks and 15+ handle styles included.',
      doorIds: ['door-lv04-black', 'door-lv04-magnolia', 'door-lv18-white', 'door-lv21-walnut']
    },
    {
      id: 'grp-frameless-suite',
      name: 'Frameless FL Architectural Suite',
      description: 'Zero-casing flush doors with hidden hinges and European magnetic locks.',
      doorIds: ['door-fl1-shagreen', 'door-fl2-beige', 'door-fl3-anthracite', 'door-fl4-oak']
    }
  ],

  // 7. Promotions
  promotions: [
    {
      id: 'promo-full-home',
      name: 'Full Home Package Incentive',
      discountType: 'percentage',
      discountValue: 10,
      targetType: 'group',
      targetIds: ['grp-modern-lv'],
      isActive: true,
      startDate: '2025-01-01',
      endDate: '2027-12-31'
    }
  ],

  // 8. Real Doors Gallery Catalog (Seeded from Brochure Photos)
  doors: [
    // --- MODERN COLLECTION (LV Models) ---
    {
      id: 'door-lv04-black',
      name: 'LV-04 Black Matt with Black Glass',
      slug: 'lv-04-black-matt-black-glass',
      sku: 'LV-04-BM',
      basePrice: 650,
      brandId: 'brand-dg-lv',
      categoryIds: ['cat-modern'],
      mechanicalSystemId: 'sys-single-swing',
      groupIds: ['grp-modern-lv'],
      tags: ['New Arrival', 'Best Seller'],
      isActive: true,
      shortDescription: 'Modern LV-04 matte black interior door with twin black glass vertical lites. Standard 80" ($650) or 8FT 96" ($850). Full set included.',
      images: [{ url: IMG_MODERN_DARK, caption: 'LV-04 Black Matt with Black Glass', isPrimary: true }],
      specs: {
        acoustic: 'Solid Core',
        maxHeight: '80" ($650) / 96" 8FT ($850)',
        frame: 'Jamb + Casing + Extension Included',
        latches: 'Euro Magnetic Lock Included',
        coreMaterial: 'Engineered Solid Core',
        finishes: ['Black Matt / Black Glass'],
        fireRating: 'Interior Residential',
        leadTime: 'In Stock / 2-3 Weeks'
      }
    },
    {
      id: 'door-lv04-magnolia',
      name: 'LV-04 Magnolia with Black Matt Glass',
      slug: 'lv-04-magnolia-black-matt-glass',
      sku: 'LV-04-MG',
      basePrice: 650,
      brandId: 'brand-dg-lv',
      categoryIds: ['cat-modern'],
      mechanicalSystemId: 'sys-single-swing',
      groupIds: ['grp-modern-lv'],
      tags: ['New Arrival', 'Best Seller'],
      isActive: true,
      shortDescription: 'Warm magnolia finish with contrasting black matte glass accents. Standard 80" ($650) or 8FT ($850). Full set included.',
      images: [{ url: IMG_MODERN_WARM, caption: 'LV-04 Magnolia with Black Matt Glass', isPrimary: true }],
      specs: {
        acoustic: 'Solid Core',
        maxHeight: '80" ($650) / 96" 8FT ($850)',
        frame: 'Jamb + Casing + Extension Included',
        latches: 'Euro Magnetic Lock Included',
        coreMaterial: 'Engineered Solid Core',
        finishes: ['Magnolia / Black Matt Glass'],
        fireRating: 'Interior Residential',
        leadTime: 'In Stock / 2-3 Weeks'
      }
    },
    {
      id: 'door-lv11-black',
      name: 'LV-11 Black Matt with Black Glass',
      slug: 'lv-11-black-matt-black-glass',
      sku: 'LV-11-BM',
      basePrice: 650,
      brandId: 'brand-dg-lv',
      categoryIds: ['cat-modern'],
      mechanicalSystemId: 'sys-single-swing',
      groupIds: [],
      tags: ['Best Seller'],
      isActive: true,
      shortDescription: 'Sleek LV-11 single center glass line in matte black finish. Full set included: slab, jamb, casing, magnetic lock, hinges & handle.',
      images: [{ url: IMG_MODERN_DARK, caption: 'LV-11 Black Matt with Black Glass', isPrimary: true }],
      specs: {
        acoustic: 'Solid Core',
        maxHeight: '80" Standard',
        frame: 'Jamb + Casing + Extension Included',
        latches: 'Euro Magnetic Lock Included',
        coreMaterial: 'Engineered Solid Core',
        finishes: ['Black Matt / Black Glass'],
        fireRating: 'Interior Residential',
        leadTime: 'In Stock / 2-3 Weeks'
      }
    },
    {
      id: 'door-lv04-charcoal',
      name: 'LV-04 Charcoal Concrete Matt with Black Glass',
      slug: 'lv-04-charcoal-concrete-black-glass',
      sku: 'LV-04-CC',
      basePrice: 600,
      brandId: 'brand-dg-lv',
      categoryIds: ['cat-modern'],
      mechanicalSystemId: 'sys-single-swing',
      groupIds: [],
      tags: ['New Arrival'],
      isActive: true,
      shortDescription: 'Textured charcoal concrete matte finish with black glass inlay. Full set included.',
      images: [{ url: IMG_MODERN_DARK, caption: 'LV-04 Charcoal Concrete Matt', isPrimary: true }],
      specs: {
        acoustic: 'Solid Core',
        maxHeight: '80" Standard',
        frame: 'Jamb + Casing + Extension Included',
        latches: 'Euro Magnetic Lock Included',
        coreMaterial: 'Engineered Solid Core',
        finishes: ['Charcoal Concrete Matt'],
        fireRating: 'Interior Residential',
        leadTime: 'In Stock / 2-3 Weeks'
      }
    },
    {
      id: 'door-lv20-mocha',
      name: 'LV-20 Mocha Matt with Black Glass',
      slug: 'lv-20-mocha-matt-black-glass',
      sku: 'LV-20-MM',
      basePrice: 600,
      brandId: 'brand-dg-lv',
      categoryIds: ['cat-modern'],
      mechanicalSystemId: 'sys-single-swing',
      groupIds: [],
      tags: ['Best Seller'],
      isActive: true,
      shortDescription: 'Modern LV-20 mocha matte finish with centered twin black glass strips. Standard 80" ($600) or 8FT ($850). Full set included.',
      images: [{ url: IMG_MODERN_WARM, caption: 'LV-20 Mocha Matt with Black Glass', isPrimary: true }],
      specs: {
        acoustic: 'Solid Core',
        maxHeight: '80" ($600) / 96" 8FT ($850)',
        frame: 'Jamb + Casing + Extension Included',
        latches: 'Euro Magnetic Lock Included',
        coreMaterial: 'Engineered Solid Core',
        finishes: ['Mocha Matt / Black Glass'],
        fireRating: 'Interior Residential',
        leadTime: 'In Stock / 2-3 Weeks'
      }
    },
    {
      id: 'door-lv21-beige',
      name: 'LV-21 Beige Concrete with Matt Glass',
      slug: 'lv-21-beige-concrete-matt-glass',
      sku: 'LV-21-BC',
      basePrice: 600,
      brandId: 'brand-dg-lv',
      categoryIds: ['cat-modern'],
      mechanicalSystemId: 'sys-single-swing',
      groupIds: [],
      tags: [],
      isActive: true,
      shortDescription: 'Asymmetric architectural glass strip in warm beige concrete texture. Full set included.',
      images: [{ url: IMG_MODERN_WARM, caption: 'LV-21 Beige Concrete with Matt Glass', isPrimary: true }],
      specs: {
        acoustic: 'Solid Core',
        maxHeight: '80" Standard',
        frame: 'Jamb + Casing + Extension Included',
        latches: 'Euro Magnetic Lock Included',
        coreMaterial: 'Engineered Solid Core',
        finishes: ['Beige Concrete / Matt Glass'],
        fireRating: 'Interior Residential',
        leadTime: 'In Stock / 2-3 Weeks'
      }
    },
    {
      id: 'door-lv15-dark',
      name: 'LV-15 Dark Concrete with Black Glass',
      slug: 'lv-15-dark-concrete-black-glass',
      sku: 'LV-15-DC',
      basePrice: 550,
      brandId: 'brand-dg-lv',
      categoryIds: ['cat-modern'],
      mechanicalSystemId: 'sys-single-swing',
      groupIds: [],
      tags: ['Best Seller'],
      isActive: true,
      shortDescription: 'Horizontal multi-lite modern design in dark concrete finish with black glass. Full set included.',
      images: [{ url: IMG_MODERN_DARK, caption: 'LV-15 Dark Concrete with Black Glass', isPrimary: true }],
      specs: {
        acoustic: 'Solid Core',
        maxHeight: '80" Standard',
        frame: 'Jamb + Casing + Extension Included',
        latches: 'Euro Magnetic Lock Included',
        coreMaterial: 'Engineered Solid Core',
        finishes: ['Dark Concrete / Black Glass'],
        fireRating: 'Interior Residential',
        leadTime: 'In Stock / 2-3 Weeks'
      }
    },
    {
      id: 'door-lv10-cappuccino',
      name: 'LV-10 Cappuccino with Matt Glass',
      slug: 'lv-10-cappuccino-matt-glass',
      sku: 'LV-10-CP',
      basePrice: 550,
      brandId: 'brand-dg-lv',
      categoryIds: ['cat-modern'],
      mechanicalSystemId: 'sys-single-swing',
      groupIds: [],
      tags: [],
      isActive: true,
      shortDescription: 'Warm cappuccino woodgrain with horizontal frosted glass lites. Full set included.',
      images: [{ url: IMG_MODERN_WARM, caption: 'LV-10 Cappuccino with Matt Glass', isPrimary: true }],
      specs: {
        acoustic: 'Solid Core',
        maxHeight: '80" Standard',
        frame: 'Jamb + Casing + Extension Included',
        latches: 'Euro Magnetic Lock Included',
        coreMaterial: 'Engineered Solid Core',
        finishes: ['Cappuccino / Matt Glass'],
        fireRating: 'Interior Residential',
        leadTime: 'In Stock / 2-3 Weeks'
      }
    },
    {
      id: 'door-lv11-ash',
      name: 'LV-11 Ash White with Black Glass',
      slug: 'lv-11-ash-white-black-glass',
      sku: 'LV-11-AW',
      basePrice: 550,
      brandId: 'brand-dg-lv',
      categoryIds: ['cat-modern'],
      mechanicalSystemId: 'sys-single-swing',
      groupIds: [],
      tags: [],
      isActive: true,
      shortDescription: 'Bright ash white texture with a bold central black glass accent. Full set included.',
      images: [{ url: IMG_MODERN_LIGHT, caption: 'LV-11 Ash White with Black Glass', isPrimary: true }],
      specs: {
        acoustic: 'Solid Core',
        maxHeight: '80" Standard',
        frame: 'Jamb + Casing + Extension Included',
        latches: 'Euro Magnetic Lock Included',
        coreMaterial: 'Engineered Solid Core',
        finishes: ['Ash White / Black Glass'],
        fireRating: 'Interior Residential',
        leadTime: 'In Stock / 2-3 Weeks'
      }
    },
    {
      id: 'door-lv18-white',
      name: 'LV-18 White Matt with Matt Glass',
      slug: 'lv-18-white-matt-matt-glass',
      sku: 'LV-18-WM',
      basePrice: 550,
      brandId: 'brand-dg-lv',
      categoryIds: ['cat-modern'],
      mechanicalSystemId: 'sys-single-swing',
      groupIds: ['grp-modern-lv'],
      tags: ['New Arrival', 'Best Seller'],
      isActive: true,
      shortDescription: 'Crisp matte white door with asymmetric frosted glass detail. Standard 80" ($550) or 8FT ($850). Full set included.',
      images: [{ url: IMG_MODERN_LIGHT, caption: 'LV-18 White Matt with Matt Glass', isPrimary: true }],
      specs: {
        acoustic: 'Solid Core',
        maxHeight: '80" ($550) / 96" 8FT ($850)',
        frame: 'Jamb + Casing + Extension Included',
        latches: 'Euro Magnetic Lock Included',
        coreMaterial: 'Engineered Solid Core',
        finishes: ['White Matt / Matt Glass'],
        fireRating: 'Interior Residential',
        leadTime: 'In Stock / 2-3 Weeks'
      }
    },
    {
      id: 'door-lv20-alaska',
      name: 'LV-20 Alaska Wood with Black Glass',
      slug: 'lv-20-alaska-wood-black-glass',
      sku: 'LV-20-AK',
      basePrice: 550,
      brandId: 'brand-dg-lv',
      categoryIds: ['cat-modern'],
      mechanicalSystemId: 'sys-single-swing',
      groupIds: [],
      tags: [],
      isActive: true,
      shortDescription: 'Light Alaska wood tone with dual black glass vertical lines. Full set included.',
      images: [{ url: IMG_MODERN_LIGHT, caption: 'LV-20 Alaska Wood with Black Glass', isPrimary: true }],
      specs: {
        acoustic: 'Solid Core',
        maxHeight: '80" Standard',
        frame: 'Jamb + Casing + Extension Included',
        latches: 'Euro Magnetic Lock Included',
        coreMaterial: 'Engineered Solid Core',
        finishes: ['Alaska Wood / Black Glass'],
        fireRating: 'Interior Residential',
        leadTime: 'In Stock / 2-3 Weeks'
      }
    },
    {
      id: 'door-lv18-wenge',
      name: 'LV-18 Wenge with Black Glass',
      slug: 'lv-18-wenge-black-glass',
      sku: 'LV-18-WG',
      basePrice: 550,
      brandId: 'brand-dg-lv',
      categoryIds: ['cat-modern'],
      mechanicalSystemId: 'sys-single-swing',
      groupIds: [],
      tags: [],
      isActive: true,
      shortDescription: 'Rich dark wenge finish with black glass insert. Standard 80" ($550) or 8FT ($850). Full set included.',
      images: [{ url: IMG_MODERN_DARK, caption: 'LV-18 Wenge with Black Glass', isPrimary: true }],
      specs: {
        acoustic: 'Solid Core',
        maxHeight: '80" ($550) / 96" 8FT ($850)',
        frame: 'Jamb + Casing + Extension Included',
        latches: 'Euro Magnetic Lock Included',
        coreMaterial: 'Engineered Solid Core',
        finishes: ['Wenge / Black Glass'],
        fireRating: 'Interior Residential',
        leadTime: 'In Stock / 2-3 Weeks'
      }
    },
    {
      id: 'door-lv08-cappuccino',
      name: 'LV-08 Cappuccino',
      slug: 'lv-08-cappuccino',
      sku: 'LV-08-CP',
      basePrice: 550,
      brandId: 'brand-dg-lv',
      categoryIds: ['cat-modern'],
      mechanicalSystemId: 'sys-single-swing',
      groupIds: [],
      tags: [],
      isActive: true,
      shortDescription: 'Solid-panel horizontal groove LV-08 in cappuccino finish. Full set included.',
      images: [{ url: IMG_MODERN_WARM, caption: 'LV-08 Cappuccino', isPrimary: true }],
      specs: {
        acoustic: 'Solid Core',
        maxHeight: '80" Standard',
        frame: 'Jamb + Casing + Extension Included',
        latches: 'Euro Magnetic Lock Included',
        coreMaterial: 'Engineered Solid Core',
        finishes: ['Cappuccino', 'Ash White with Black Glass'],
        fireRating: 'Interior Residential',
        leadTime: 'In Stock / 2-3 Weeks'
      }
    },
    {
      id: 'door-lv21-walnut',
      name: 'LV-21 Creamy Walnut',
      slug: 'lv-21-creamy-walnut',
      sku: 'LV-21-CW',
      basePrice: 550,
      brandId: 'brand-dg-lv',
      categoryIds: ['cat-modern'],
      mechanicalSystemId: 'sys-single-swing',
      groupIds: ['grp-modern-lv'],
      tags: ['Best Seller'],
      isActive: true,
      shortDescription: 'Warm creamy walnut finish with modern vertical styling. Standard 80" ($550) or 8FT ($850). Full set included.',
      images: [{ url: IMG_MODERN_WARM, caption: 'LV-21 Creamy Walnut', isPrimary: true }],
      specs: {
        acoustic: 'Solid Core',
        maxHeight: '80" ($550) / 96" 8FT ($850)',
        frame: 'Jamb + Casing + Extension Included',
        latches: 'Euro Magnetic Lock Included',
        coreMaterial: 'Engineered Solid Core',
        finishes: ['Creamy Walnut'],
        fireRating: 'Interior Residential',
        leadTime: 'In Stock / 2-3 Weeks'
      }
    },
    {
      id: 'door-lv04-white',
      name: 'LV-04 White with Matt Glass',
      slug: 'lv-04-white-matt-glass',
      sku: 'LV-04-WH',
      basePrice: 550,
      brandId: 'brand-dg-lv',
      categoryIds: ['cat-modern'],
      mechanicalSystemId: 'sys-single-swing',
      groupIds: [],
      tags: [],
      isActive: true,
      shortDescription: 'Clean white LV-04 with dual frosted matte glass vertical strips. Full set included.',
      images: [{ url: IMG_MODERN_LIGHT, caption: 'LV-04 White with Matt Glass', isPrimary: true }],
      specs: {
        acoustic: 'Solid Core',
        maxHeight: '80" Standard',
        frame: 'Jamb + Casing + Extension Included',
        latches: 'Euro Magnetic Lock Included',
        coreMaterial: 'Engineered Solid Core',
        finishes: ['White / Matt Glass', 'Ash White / Matt Glass'],
        fireRating: 'Interior Residential',
        leadTime: 'In Stock / 2-3 Weeks'
      }
    },

    // --- FLAT PANEL COLLECTION ---
    {
      id: 'door-flat-golden-oak',
      name: 'LV-Golden Oak Flat Panel',
      slug: 'lv-golden-oak-flat-panel',
      sku: 'LV-FLAT-GO',
      basePrice: 700,
      brandId: 'brand-dg-lv',
      categoryIds: ['cat-flat'],
      mechanicalSystemId: 'sys-single-swing',
      groupIds: [],
      tags: ['Best Seller'],
      isActive: true,
      shortDescription: 'Minimalist seamless flat panel door in natural Golden Oak grain. Full set included: slab, Euro magnetic lock, casing, extension, 15 handle styles, jamb & butterfly hinges.',
      images: [{ url: IMG_MODERN_WARM, caption: 'LV-Golden Oak Flat Panel', isPrimary: true }],
      specs: {
        acoustic: 'Solid Core',
        maxHeight: '80" Standard',
        frame: 'Jamb + Casing + Extension Included',
        latches: 'Euro Magnetic Lock Included',
        coreMaterial: 'Engineered Solid Core',
        finishes: ['Golden Oak'],
        fireRating: 'Interior Residential',
        leadTime: 'In Stock / 2-3 Weeks'
      }
    },
    {
      id: 'door-flat-wenge',
      name: 'LV-Wenge Flat Panel',
      slug: 'lv-wenge-flat-panel',
      sku: 'LV-FLAT-WG',
      basePrice: 800,
      brandId: 'brand-dg-lv',
      categoryIds: ['cat-flat'],
      mechanicalSystemId: 'sys-single-swing',
      groupIds: [],
      tags: ['New Arrival'],
      isActive: true,
      shortDescription: 'Deep architectural Wenge flat panel door with clean uninterrupted surface. Full set included.',
      images: [{ url: IMG_MODERN_DARK, caption: 'LV-Wenge Flat Panel', isPrimary: true }],
      specs: {
        acoustic: 'Solid Core',
        maxHeight: '80" Standard',
        frame: 'Jamb + Casing + Extension Included',
        latches: 'Euro Magnetic Lock Included',
        coreMaterial: 'Engineered Solid Core',
        finishes: ['Wenge'],
        fireRating: 'Interior Residential',
        leadTime: 'In Stock / 2-3 Weeks'
      }
    },

    // --- CUSTOM DOOR COLLECTION (Model YL) ---
    {
      id: 'door-yl-series-classic',
      name: 'Custom YL Series (YL-A / YL-B / YL-C / YL-D)',
      slug: 'custom-yl-series-wood-matte',
      sku: 'YL-A-D',
      basePrice: 800,
      brandId: 'brand-dg-yl',
      categoryIds: ['cat-custom'],
      mechanicalSystemId: 'sys-single-swing',
      groupIds: [],
      tags: ['New Arrival', 'Best Seller'],
      isActive: true,
      shortDescription: 'Bespoke Custom YL interior doors available in 6\'-8" (80" — $800) and 8\'-0" (96" — $1,200). Full set included.',
      images: [{ url: IMG_MODERN_WARM, caption: 'Custom Door Collection — Model YL', isPrimary: true }],
      specs: {
        acoustic: '40dB Solid Core',
        maxHeight: '80" ($800) / 96" ($1,200)',
        frame: 'Custom Jamb + Casing Included',
        latches: 'Euro Magnetic Lock Included',
        coreMaterial: 'Solid Engineered Timber',
        finishes: ['YL-A Dark Walnut', 'YL-B Espresso', 'YL-C Charcoal', 'YL-D Natural Oak', 'YL-E Smoke Grey', 'YL-F Slate', 'YL-G Taupe', 'YL-H Ash Grey'],
        fireRating: 'Interior Architectural',
        leadTime: '3-4 Weeks'
      }
    },
    {
      id: 'door-yl-glass-series',
      name: 'Custom YL Glass Series (YL-F / YL-G / YL-E)',
      slug: 'custom-yl-glass-series',
      sku: 'YL-GLASS',
      basePrice: 800,
      brandId: 'brand-dg-yl',
      categoryIds: ['cat-custom'],
      mechanicalSystemId: 'sys-single-swing',
      groupIds: [],
      tags: ['Best Seller'],
      isActive: true,
      shortDescription: 'Custom YL doors featuring vertical black or white architectural glass strips and optional black or gold hinge hardware. 80" ($800) / 96" ($1,200).',
      images: [{ url: IMG_MODERN_LIGHT, caption: 'Custom YL with Glass & Hardware Options', isPrimary: true }],
      specs: {
        acoustic: '40dB Solid Core',
        maxHeight: '80" ($800) / 96" ($1,200)',
        frame: 'Custom Jamb + Casing Included',
        latches: 'Euro Magnetic Lock Included',
        coreMaterial: 'Solid Engineered Timber',
        finishes: ['YL-F Grey w/ Black Glass', 'YL-G Beige w/ White Glass', 'YL-E White w/ White Glass', 'YL-G w/ Black Hinge', 'YL-B Black Combination', 'YL-G w/ Gold Hinge'],
        fireRating: 'Interior Architectural',
        leadTime: '3-4 Weeks'
      }
    },

    // --- FRAMELESS COLLECTION (Model FL) ---
    {
      id: 'door-fl1-shagreen',
      name: 'FL-1 Black Shagreen Frameless',
      slug: 'fl-1-black-shagreen-frameless',
      sku: 'FL-1',
      basePrice: 850,
      brandId: 'brand-dg-fl',
      categoryIds: ['cat-frameless'],
      mechanicalSystemId: 'sys-single-swing',
      groupIds: ['grp-frameless-suite'],
      tags: ['New Arrival', 'Best Seller'],
      isActive: true,
      shortDescription: 'Flush concealed frameless door in Black Shagreen with subtle metallic trim. Full set includes slab, jamb, hidden hinges, Euro magnetic lock & 15+ handle styles.',
      images: [{ url: IMG_FRAMELESS, caption: 'FL-1 Black Shagreen Frameless', isPrimary: true }],
      specs: {
        acoustic: '42dB Flush Core',
        maxHeight: '80" / 96" (Widths: 28", 30", 32", 36")',
        frame: 'Concealed Frameless Jamb + Hidden Hinges',
        latches: 'Euro Magnetic Lock Included',
        coreMaterial: 'Flush Architectural Core',
        finishes: ['Black Shagreen'],
        fireRating: 'Interior Architectural',
        leadTime: '2-4 Weeks'
      }
    },
    {
      id: 'door-fl2-beige',
      name: 'FL-2 Beige Concrete Frameless',
      slug: 'fl-2-beige-concrete-frameless',
      sku: 'FL-2',
      basePrice: 850,
      brandId: 'brand-dg-fl',
      categoryIds: ['cat-frameless'],
      mechanicalSystemId: 'sys-single-swing',
      groupIds: ['grp-frameless-suite'],
      tags: ['Best Seller'],
      isActive: true,
      shortDescription: 'Seamless flush door in Beige Concrete finish. Standard sizes: 28", 30", 32", 36" (Recommended rough opening +2" width & height). Full set included.',
      images: [{ url: IMG_MODERN_LIGHT, caption: 'FL-2 Beige Concrete Frameless', isPrimary: true }],
      specs: {
        acoustic: '42dB Flush Core',
        maxHeight: '80" / 96" (Widths: 28", 30", 32", 36")',
        frame: 'Concealed Frameless Jamb + Hidden Hinges',
        latches: 'Euro Magnetic Lock Included',
        coreMaterial: 'Flush Architectural Core',
        finishes: ['Beige Concrete'],
        fireRating: 'Interior Architectural',
        leadTime: '2-4 Weeks'
      }
    },
    {
      id: 'door-fl3-anthracite',
      name: 'FL-3 Anthracite Concrete Frameless',
      slug: 'fl-3-anthracite-concrete-frameless',
      sku: 'FL-3',
      basePrice: 850,
      brandId: 'brand-dg-fl',
      categoryIds: ['cat-frameless'],
      mechanicalSystemId: 'sys-single-swing',
      groupIds: ['grp-frameless-suite'],
      tags: ['New Arrival'],
      isActive: true,
      shortDescription: 'Deep Anthracite Concrete flush concealed door with hidden hinges and Euro magnetic lock included.',
      images: [{ url: IMG_MODERN_DARK, caption: 'FL-3 Anthracite Concrete Frameless', isPrimary: true }],
      specs: {
        acoustic: '42dB Flush Core',
        maxHeight: '80" / 96" (Widths: 28", 30", 32", 36")',
        frame: 'Concealed Frameless Jamb + Hidden Hinges',
        latches: 'Euro Magnetic Lock Included',
        coreMaterial: 'Flush Architectural Core',
        finishes: ['Anthracite Concrete'],
        fireRating: 'Interior Architectural',
        leadTime: '2-4 Weeks'
      }
    },
    {
      id: 'door-fl4-oak',
      name: 'FL-4 Golden Oak Frameless',
      slug: 'fl-4-golden-oak-frameless',
      sku: 'FL-4',
      basePrice: 850,
      brandId: 'brand-dg-fl',
      categoryIds: ['cat-frameless'],
      mechanicalSystemId: 'sys-single-swing',
      groupIds: ['grp-frameless-suite'],
      tags: ['Best Seller'],
      isActive: true,
      shortDescription: 'Natural Golden Oak frameless concealed door with hidden hinges, jamb, Euro magnetic lock, and 15+ handle styles.',
      images: [{ url: IMG_MODERN_WARM, caption: 'FL-4 Golden Oak Frameless', isPrimary: true }],
      specs: {
        acoustic: '42dB Flush Core',
        maxHeight: '80" / 96" (Widths: 28", 30", 32", 36")',
        frame: 'Concealed Frameless Jamb + Hidden Hinges',
        latches: 'Euro Magnetic Lock Included',
        coreMaterial: 'Flush Architectural Core',
        finishes: ['Golden Oak'],
        fireRating: 'Interior Architectural',
        leadTime: '2-4 Weeks'
      }
    },

    // --- CLOSET COLLECTION ---
    {
      id: 'door-closet-sliding',
      name: 'Custom Made Sliding Closet Doors',
      slug: 'custom-made-sliding-closet-doors',
      sku: 'CL-SLIDE',
      basePrice: 190,
      brandId: 'brand-dg-closet',
      categoryIds: ['cat-closet-sliding'],
      mechanicalSystemId: 'sys-bypass',
      groupIds: [],
      tags: ['New Arrival', 'Best Seller'],
      isActive: true,
      shortDescription: 'Custom-made sliding closet doors per linear foot: Height up to 80" ($190) or up to 96" ($230). Available in White, Black, Mirror, or any catalog material.',
      images: [{ url: IMG_CLOSET, caption: 'Custom Made Sliding Closet Doors', isPrimary: true }],
      specs: {
        acoustic: 'Smooth Soft-Glide Track',
        maxHeight: 'Up to 80" ($190/lf) / Up to 96" ($230/lf)',
        frame: 'Aluminum Perimeter Track (White / Black / Mirror)',
        latches: 'Soft-Close Roller System',
        coreMaterial: 'Catalog Wood, Matte, or Mirror Panels',
        finishes: ['White', 'Black', 'Mirror', 'Any Catalog Material'],
        fireRating: 'Closet Partition',
        leadTime: '2-3 Weeks'
      }
    },
    {
      id: 'door-closet-folding',
      name: 'Custom Made Folding Closet Doors',
      slug: 'custom-made-folding-closet-doors',
      sku: 'CL-FOLD',
      basePrice: 190,
      brandId: 'brand-dg-closet',
      categoryIds: ['cat-closet-folding'],
      mechanicalSystemId: 'sys-bifold',
      groupIds: [],
      tags: ['Best Seller'],
      isActive: true,
      shortDescription: 'Custom-made folding closet doors per linear foot: Height up to 80" ($190) or up to 96" ($230). Any color from our catalog materials.',
      images: [{ url: IMG_CLOSET, caption: 'Custom Made Folding Closet Doors', isPrimary: true }],
      specs: {
        acoustic: 'Precision Folding Track',
        maxHeight: 'Up to 80" ($190/lf) / Up to 96" ($230/lf)',
        frame: 'Overhead Pivot & Folding Carrier',
        latches: 'Flush Folding Alignment',
        coreMaterial: 'Catalog Wood, Matte, or Mirror Panels',
        finishes: ['White', 'Black', 'Mirror', 'Any Catalog Material'],
        fireRating: 'Closet Partition',
        leadTime: '2-3 Weeks'
      }
    },

    // --- HARDWARE COLLECTION ---
    {
      id: 'door-hw-handles',
      name: 'Knurled Architectural Lever Handles',
      slug: 'knurled-architectural-lever-handles',
      sku: 'HW-HDL-01',
      basePrice: 95,
      brandId: 'brand-dg-closet',
      categoryIds: ['cat-hardware'],
      mechanicalSystemId: 'sys-single-swing',
      groupIds: [],
      tags: ['Best Seller'],
      isActive: true,
      shortDescription: 'Clean minimalist knurled brass and matte black door levers engineered for durable everyday use.',
      images: [{ url: IMG_HARDWARE, caption: 'Knurled Architectural Lever Handles', isPrimary: true }],
      specs: {
        acoustic: 'Silent Spring Return',
        maxHeight: 'Universal Door Thickness',
        frame: 'Round Concealed Rose',
        latches: 'Compatible with Euro Magnetic Locks',
        coreMaterial: 'Solid Brass / Matte Black Anodized',
        finishes: ['Brushed Brass Knurled', 'Matte Black Knurled', 'Satin Chrome'],
        fireRating: 'Hardware Accessory',
        leadTime: 'In Stock'
      }
    },
    {
      id: 'door-hw-locks',
      name: 'European Magnetic Lock Set (30+ Designs)',
      slug: 'european-magnetic-lock-set',
      sku: 'HW-LCK-01',
      basePrice: 85,
      brandId: 'brand-dg-closet',
      categoryIds: ['cat-hardware'],
      mechanicalSystemId: 'sys-single-swing',
      groupIds: [],
      tags: ['New Arrival'],
      isActive: true,
      shortDescription: 'European magnetic lock set for silent, smooth door closing with over 30 lock and privacy turn designs.',
      images: [{ url: IMG_HARDWARE, caption: 'European Magnetic Lock Set', isPrimary: true }],
      specs: {
        acoustic: 'Silent Magnetic Latch',
        maxHeight: 'Standard Mortise Prep',
        frame: 'Flush Strike Plate',
        latches: 'Magnetic Privacy / Passage / Keyed',
        coreMaterial: 'Hardened Steel Mechanism',
        finishes: ['Matte Black', 'Brushed Gold', 'Satin Nickel'],
        fireRating: 'Hardware Accessory',
        leadTime: 'In Stock'
      }
    },
    {
      id: 'door-hw-hinges',
      name: 'Adjustable Butterfly & Concealed 3D Hinges',
      slug: 'adjustable-butterfly-concealed-hinges',
      sku: 'HW-HNG-01',
      basePrice: 75,
      brandId: 'brand-dg-closet',
      categoryIds: ['cat-hardware'],
      mechanicalSystemId: 'sys-single-swing',
      groupIds: [],
      tags: [],
      isActive: true,
      shortDescription: 'Durable and adjustable butterfly and concealed 3D hinges for standard LV and frameless FL door installations.',
      images: [{ url: IMG_HARDWARE, caption: 'Butterfly & Concealed 3D Hinges', isPrimary: true }],
      specs: {
        acoustic: 'Maintenance-Free Bushing',
        maxHeight: 'Heavy-Duty Rated',
        frame: '3-Axis Adjustable',
        latches: 'N/A',
        coreMaterial: 'Solid Alloy Steel',
        finishes: ['Matte Black', 'Satin Gold', 'Satin Chrome'],
        fireRating: 'Hardware Accessory',
        leadTime: 'In Stock'
      }
    },

    // --- EXTERIOR DOORS (Starter Entries Editable in Admin) ---
    {
      id: 'door-ext-modern',
      name: 'Modern Architectural Exterior Door',
      slug: 'modern-architectural-exterior-door',
      sku: 'EXT-MOD-01',
      basePrice: 2450,
      brandId: 'brand-dg-yl',
      categoryIds: ['cat-exterior'],
      mechanicalSystemId: 'sys-single-swing',
      groupIds: [],
      tags: ['New Arrival'],
      isActive: true,
      shortDescription: 'Weather-sealed modern exterior entry door with multi-point security lock and insulated core.',
      images: [{ url: IMG_EXTERIOR, caption: 'Modern Architectural Exterior Door', isPrimary: true }],
      specs: {
        acoustic: 'Thermal & Acoustic Insulated',
        maxHeight: '80" / 96"',
        frame: 'Reinforced Weather-Sealed Frame',
        latches: 'Multi-Point Security Lock',
        coreMaterial: 'Insulated Exterior Composite',
        finishes: ['Matte Charcoal', 'Dark Walnut', 'Anthracite'],
        fireRating: 'Exterior Rated',
        leadTime: '4-6 Weeks'
      }
    }
  ],

  // 9. Completed Architectural Projects
  projects: [
    {
      id: 'proj-malibu-01',
      title: 'Malibu Pavilion Residence',
      slug: 'malibu-pavilion-residence',
      clientType: 'Architect',
      architectStudio: 'Olson Kundig Collaborators',
      location: 'Malibu, CA',
      scale: '40 Flush Portals • 12,000 sq ft',
      installedSystemIds: ['sys-double-pocket', 'sys-single-swing'],
      doorIds: ['door-fl1-shagreen', 'door-lv04-black'],
      clientQuote: '“Eliminated every traditional door frame across 40 openings with uniform shadow-line precision.”',
      clientName: 'Lead Project Architect',
      images: [{ url: IMG_FRAMELESS, caption: 'Modern pavilion with frameless interior portals', isPrimary: true }]
    },
    {
      id: 'proj-zurich-02',
      title: 'Beverly Hills Contemporary Villa',
      slug: 'beverly-hills-villa',
      clientType: 'Designer',
      architectStudio: 'Studio Minimal Practice',
      location: 'Beverly Hills, CA',
      scale: '22 Frameless & Custom YL Doors',
      installedSystemIds: ['sys-single-swing', 'sys-single-pocket'],
      doorIds: ['door-fl2-beige', 'door-yl-series-classic'],
      clientQuote: '“Dead-silent European magnetic latching and exact concrete texture matching elevated every room.”',
      clientName: 'Studio Principal',
      images: [{ url: IMG_MODERN_WARM, caption: 'Custom YL and frameless doors', isPrimary: true }]
    },
    {
      id: 'proj-belair-03',
      title: 'West Hollywood Penthouse',
      slug: 'west-hollywood-penthouse',
      clientType: 'Contractor',
      architectStudio: 'Ando Associates LA',
      location: 'Los Angeles, CA',
      scale: '28 Modern LV & Sliding Closet Doors',
      installedSystemIds: ['sys-single-swing', 'sys-bypass'],
      doorIds: ['door-lv18-white', 'door-closet-sliding'],
      clientQuote: '“Complete full-set packaging with jambs, locks, and handles made multi-room installation effortless.”',
      clientName: 'Project Director',
      images: [{ url: IMG_MODERN_LIGHT, caption: 'Modern LV white matte interior doors', isPrimary: true }]
    }
  ],

  // 10. Endorsements / Testimonials
  testimonials: [
    {
      id: 'test-01',
      quote: '“Doors Gallery allowed us to specify Modern LV and Frameless FL doors with all hardware included — zero surprises on site.”',
      authorTitle: 'Senior Associate',
      authorOrg: 'West Coast Architecture Studio'
    },
    {
      id: 'test-02',
      quote: '“The European magnetic lock sets close silently and feel unmistakably high-end in our residential builds.”',
      authorTitle: 'Technical Director',
      authorOrg: 'Modern Living Interiors'
    },
    {
      id: 'test-03',
      quote: '“Fast measurements, reliable delivery, and custom closet doors tailored to our exact ceiling heights.”',
      authorTitle: 'General Contractor',
      authorOrg: 'Pacific Crest Builders'
    }
  ],

  // 11. Initial Quote Requests
  inquiries: [
    {
      id: 'INQ-7821',
      createdAt: '2026-01-14T11:20:00Z',
      status: 'new',
      requestType: 'product_order',
      sourcePage: 'Product Detail Page',
      contactName: 'Elena Rostova',
      contactEmail: 'elena@rostova-arch.com',
      contactPhone: '+1 (310) 555-8921',
      items: [
        { doorId: 'door-fl1-shagreen', name: 'FL-1 Black Shagreen Frameless', sku: 'FL-1', quantity: 6, effectivePrice: 850, configSummary: 'Black Shagreen • 80" x 32" • Single Swing' }
      ],
      totalEstimate: 5100,
      additionalInfo: {
        source: 'Product Detail Page (product.html)',
        selectedProduct: 'FL-1 Black Shagreen Frameless (SKU: FL-1)',
        configuration: 'Black Shagreen • 80" x 32" • Single Swing',
        estimatedUnitPrice: 850,
        quantity: 6
      },
      notes: ''
    }
  ]
};
