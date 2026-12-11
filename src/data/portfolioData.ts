export type ProjectCategory =
  | 'All'
  | 'Fintech & Crypto'
  | 'E-Commerce SaaS'
  | 'Consumer Super App'
  | 'Marketplace'
  | 'Climate & Logistics';

export interface FlowStep {
  id: string;
  label: string;
  detail: string;
}

export interface WireframeModule {
  id: string;
  title: string;
  annotation: string;
  layoutHint: 'split' | 'grid' | 'rail' | 'stack';
  blocks: string[];
}

export interface ProjectCaseStudy {
  overview: string;
  problem: string;
  objectives: string[];
  roleSummary: string;
  responsibilities: string[];
  designApproach: {
    step: string;
    title: string;
    description: string;
  }[];
  userFlows: {
    flowName: string;
    steps: FlowStep[];
  }[];
  wireframes: WireframeModule[];
  importantFeatures: {
    title: string;
    description: string;
  }[];
  finalScreens: {
    title: string;
    caption: string;
    highlights: string[];
  }[];
  solutionAndLearnings: {
    solution: string;
    learnings: string[];
  };
}

export interface PortfolioProject {
  id: string;
  index: string;
  slug: string;
  name: string;
  category: Exclude<ProjectCategory, 'All'>;
  shortDescription: string;
  previewImage: string;
  previewAlt: string;
  confidential: boolean;
  confidentialNote?: string;
  role: string;
  timeline: string;
  platform: string;
  deliverables: string[];
  accentColor: string;
  caseStudy: ProjectCaseStudy;
}

export interface ExperienceEntry {
  id: string;
  order: string;
  role: string;
  organization: string;
  period: string;
  isEditablePlaceholder: boolean;
  focus: string;
  summary: string;
  highlights: string[];
}

export interface SocialLink {
  id: 'linkedin' | 'behance' | 'dribbble' | 'email';
  label: string;
  href: string;
  handle: string;
}

export const PORTFOLIO_PROFILE = {
  name: 'Nouman Imran',
  title: 'Senior UI/UX & Product Designer',
  experienceYears: '4+ years',
  availability: 'Available for select product roles and design collaborations',
  headline: 'Designing clear, tactile digital products for complex systems.',
  intro:
    'I am a Senior UI/UX & Product Designer with 4+ years of experience shaping web and mobile products across SaaS, fintech, e-commerce, and everyday consumer applications.',
  profileImage: '/assets/aistudio/Fav_75b992ae.png',
  pixelProfileImage: '/assets/aistudio/Pixel_Portrait_in_a_Blocky_Landscape_e2395957.png',
  profileImageAlt:
    'Portrait of Nouman Imran transitioning in a loop between original photograph and pixel-art portrait',
  profileCaption: 'Nouman Imran · Original & 8-bit portrait loop',
  email: 'nouman.imran@designer-portfolio.example',
  location: 'Remote / Worldwide',
  socialLinks: [
    {
      id: 'linkedin',
      label: 'LinkedIn',
      href: 'https://www.linkedin.com',
      handle: 'linkedin.com/in/nouman-imran',
    },
    {
      id: 'behance',
      label: 'Behance',
      href: 'https://www.behance.net',
      handle: 'behance.net/noumanimran',
    },
    {
      id: 'dribbble',
      label: 'Dribbble',
      href: 'https://dribbble.com',
      handle: 'dribbble.com/noumanimran',
    },
    {
      id: 'email',
      label: 'Email',
      href: 'mailto:nouman.imran@designer-portfolio.example',
      handle: 'nouman.imran@designer-portfolio.example',
    },
  ] as SocialLink[],
};

export const PROJECT_CATEGORIES: ProjectCategory[] = [
  'All',
  'Fintech & Crypto',
  'E-Commerce SaaS',
  'Consumer Super App',
  'Marketplace',
  'Climate & Logistics',
];

export const PORTFOLIO_PROJECTS: PortfolioProject[] = [
  {
    id: 'eunx',
    index: '01',
    slug: 'eunx',
    name: 'EUNX',
    category: 'Fintech & Crypto',
    shortDescription:
      'Confidential crypto and fintech trading ecosystem spanning multi-asset wallets, spot trading, P2P, OTC, and internal admin operations.',
    previewImage: '/src/assets/images/project_eunx_preview_1796135972562.jpg',
    previewAlt: 'EUNX dark trading interface and wallet architecture showcase',
    confidential: true,
    confidentialNote:
      'Confidential Engagement: Specific proprietary metrics, client identifiers, and internal operational numbers are omitted out of respect for NDA obligations.',
    role: 'Senior Product Designer',
    timeline: 'Editable Engagement Timeline',
    platform: 'Web & Operational Console',
    deliverables: [
      'Product Architecture',
      'Trading & Wallet Flows',
      'P2P / OTC Workflows',
      'Admin System UI',
      'Design System',
    ],
    accentColor: '#2563EB',
    caseStudy: {
      overview:
        'EUNX is a confidential cryptocurrency and fintech platform built to serve active traders, liquidity desks, and internal compliance teams. The product unites high-density market execution with multi-layered wallet custody, peer-to-peer escrow, over-the-counter settlement, and back-office administration.',
      problem:
        'Multi-module trading platforms often suffer from fragmented mental models—users jump between disconnected wallet views, confusing order tickets, and risky confirmation dialogs while internal operators struggle to audit transactions cleanly.',
      objectives: [
        'Unify wallet custody, spot trading, P2P, and OTC workflows under one predictable spatial layout.',
        'Reduce cognitive friction during high-stakes financial confirmations with transparent fee and state previews.',
        'Equip internal administrators with structured inspection tools for verification, settlement, and exception handling.',
      ],
      roleSummary:
        'Led end-to-end UX architecture, interaction patterns, and UI systems across trader-facing surfaces and internal operational tooling.',
      responsibilities: [
        'Mapped complex multi-role workflows across retail traders, OTC counterparties, and operations admins.',
        'Designed modular order tickets, wallet transfer states, P2P dispute checkpoints, and reconciliation tables.',
        'Established dark-first contrast tokens and tabular numeric hierarchies for dense financial displays.',
      ],
      designApproach: [
        {
          step: '01',
          title: 'Workflow Decomposition',
          description:
            'Separated high-frequency actions (spot order placement, orderbook scanning) from deliberate treasury actions (withdrawals, OTC quotes, escrow releases).',
        },
        {
          step: '02',
          title: 'Guardrailed Confirmations',
          description:
            'Introduced deterministic pre-execution summaries showing network, destination, fee breakdown, and irreversible status cues before final sign-off.',
        },
        {
          step: '03',
          title: 'Modular Token System',
          description:
            'Standardized tabular numeric styles, directional semantic states paired with explicit labels, and reusable table/drawer patterns across user and admin apps.',
        },
      ],
      userFlows: [
        {
          flowName: 'P2P Escrow & Settlement Flow',
          steps: [
            { id: 'p2p-1', label: 'Select Offer', detail: 'Filter verified counterparties by asset, payment rail, and limits' },
            { id: 'p2p-2', label: 'Lock Escrow', detail: 'Platform reserves digital asset while displaying countdown window' },
            { id: 'p2p-3', label: 'Fiat Transfer', detail: 'Buyer confirms external payment with structured reference code' },
            { id: 'p2p-4', label: 'Release / Audit', detail: 'Seller releases funds or escalates cleanly to admin resolution' },
          ],
        },
        {
          flowName: 'Multi-Network Wallet Transfer',
          steps: [
            { id: 'wal-1', label: 'Choose Asset', detail: 'Inspect available vs locked balances across spot and funding' },
            { id: 'wal-2', label: 'Verify Network', detail: 'Match destination protocol with explicit compatibility warning' },
            { id: 'wal-3', label: 'Security Check', detail: 'Two-factor verification and address whitelist validation' },
            { id: 'wal-4', label: 'Status Tracking', detail: 'Clear confirmation progress from pending to settled' },
          ],
        },
      ],
      wireframes: [
        {
          id: 'eunx-wf-1',
          title: 'Trading Terminal & Order Ticket',
          annotation: 'Three-zone workspace separating market depth, chart canvas, and risk-checked order entry.',
          layoutHint: 'split',
          blocks: ['Pair Selector & Summary', 'Candlestick Workspace', 'Orderbook Depth', 'Limit / Market Ticket'],
        },
        {
          id: 'eunx-wf-2',
          title: 'Admin Reconciliation Console',
          annotation: 'Filterable queue with expandable audit drawer for KYC, OTC desks, and transaction holds.',
          layoutHint: 'rail',
          blocks: ['Queue Filters', 'Verification Table', 'Audit Timeline Drawer', 'Action Controls'],
        },
      ],
      importantFeatures: [
        {
          title: 'Unified Wallet & Sub-Account Matrix',
          description: 'Clear visibility into available, in-order, and escrow-locked balances without navigating separate dashboards.',
        },
        {
          title: 'Structured OTC Quote Desk',
          description: 'Time-bound institutional quote request and settlement confirmation flow minimizing manual back-and-forth.',
        },
        {
          title: 'Role-Aware Admin Controls',
          description: 'Granular operational console allowing compliance teams to review flagged transfers with full contextual history.',
        },
      ],
      finalScreens: [
        {
          title: 'Spot Market & Wallet Architecture',
          caption: 'Abstracted interface preview demonstrating dark-surface hierarchy, depth clarity, and modular wallet drawers.',
          highlights: ['Tabular numeric alignment', 'Explicit state labels alongside directional hues', 'Keyboard-accessible order panels'],
        },
      ],
      solutionAndLearnings: {
        solution:
          'Delivered a cohesive, scalable product system connecting trader execution with internal administrative oversight—built around predictable states, transparent confirmations, and disciplined information density.',
        learnings: [
          'In financial tools, predictable spatial placement reduces user error far more effectively than decorative visual flourishes.',
          'Designing user flows and admin exception-handling flows together prevents operational blind spots early.',
        ],
      },
    },
  },
  {
    id: 'buildmystore',
    index: '02',
    slug: 'buildmystore',
    name: 'BuildMyStore',
    category: 'E-Commerce SaaS',
    shortDescription:
      'Modular e-commerce SaaS platform empowering independent merchants to launch, customize, and operate online storefronts without engineering overhead.',
    previewImage: '/src/assets/images/project_buildmystore_preview_1796135974941.jpg',
    previewAlt: 'BuildMyStore modular storefront builder displayed on desktop studio monitor',
    confidential: false,
    role: 'Product & UI/UX Designer',
    timeline: 'Editable Project Timeline',
    platform: 'Web SaaS & Merchant Admin',
    deliverables: [
      'Merchant Onboarding',
      'Visual Storefront Builder',
      'Catalog & Order Manager',
      'Component Library',
    ],
    accentColor: '#059669',
    caseStudy: {
      overview:
        'BuildMyStore is an e-commerce platform built for small and growing businesses that want to create and manage an online store quickly. The product combines a block-based storefront editor with everyday merchant operations—catalog, inventory, orders, and checkout settings.',
      problem:
        'First-time merchants often abandon store setup tools when faced with dense configuration trees or intimidating blank-canvas page builders.',
      objectives: [
        'Guide new merchants from sign-up to a publish-ready storefront in clear, sequential steps.',
        'Make section-based storefront editing intuitive through constrained, high-quality layout blocks.',
        'Keep daily order fulfillment and product updates effortless on a single unified dashboard.',
      ],
      roleSummary:
        'Designed the merchant onboarding sequence, drag-and-configure storefront editor, and core store management workflows.',
      responsibilities: [
        'Conducted competitive UX audits across modern store-building platforms.',
        'Created low- and high-fidelity wireframes for storefront block composition and mobile previews.',
        'Defined reusable form, table, and empty-state patterns for merchant catalog administration.',
      ],
      designApproach: [
        {
          step: '01',
          title: 'Guided First Storefront',
          description:
            'Pre-populated starter blocks with smart industry defaults so merchants edit real structure instead of staring at empty screens.',
        },
        {
          step: '02',
          title: 'Constrained Modularity',
          description:
            'Each storefront section exposes only purposeful controls (layout variant, featured collection, CTA label) to protect visual polish.',
        },
        {
          step: '03',
          title: 'Live Context Switching',
          description:
            'Allowed merchants to toggle desktop and mobile storefront previews alongside inventory settings without losing edits.',
        },
      ],
      userFlows: [
        {
          flowName: 'Store Setup to First Publish',
          steps: [
            { id: 'bms-1', label: 'Store Identity', detail: 'Enter business name, currency, and primary catalog category' },
            { id: 'bms-2', label: 'Starter Theme', detail: 'Pick a curated layout template with pre-wired section blocks' },
            { id: 'bms-3', label: 'Add Products', detail: 'Upload product photos, variants, pricing, and stock counts' },
            { id: 'bms-4', label: 'Preview & Go Live', detail: 'Inspect mobile/desktop storefront and connect domain' },
          ],
        },
      ],
      wireframes: [
        {
          id: 'bms-wf-1',
          title: 'Split Storefront Editor',
          annotation: 'Left configuration rail paired with live interactive storefront canvas.',
          layoutHint: 'split',
          blocks: ['Section Tree', 'Block Inspector', 'Live Canvas Preview', 'Viewport Toggle'],
        },
        {
          id: 'bms-wf-2',
          title: 'Product & Variant Matrix',
          annotation: 'Structured catalog table with inline stock editing and variant grouping.',
          layoutHint: 'grid',
          blocks: ['Search & Filter Bar', 'Product Rows', 'Variant Drawer', 'Bulk Actions'],
        },
      ],
      importantFeatures: [
        {
          title: 'Block-Based Section Composer',
          description: 'Add, reorder, and swap hero, catalog grid, and newsletter modules with instant visual feedback.',
        },
        {
          title: 'Unified Order Fulfillment Queue',
          description: 'Clear status progression from new order to packed, shipped, and delivered.',
        },
        {
          title: 'Responsive Preview Built In',
          description: 'One-click switching between desktop and handheld views ensures storefronts look sharp everywhere.',
        },
      ],
      finalScreens: [
        {
          title: 'Merchant Builder Workspace',
          caption: 'Clean light-mode authoring environment focusing attention directly on the merchant’s product photography.',
          highlights: ['Uncluttered left section rail', 'Direct-manipulation product grid preview', 'Clear primary publish action'],
        },
      ],
      solutionAndLearnings: {
        solution:
          'Balanced creative flexibility with structured guardrails so non-technical business owners can launch cohesive storefronts without design bottlenecks.',
        learnings: [
          'Offering fewer, better-curated section presets dramatically improves merchant confidence during setup.',
          'Empty states in SaaS tools are prime onboarding moments—each should clearly show the next step.',
        ],
      },
    },
  },
  {
    id: 'potolo',
    index: '03',
    slug: 'potolo',
    name: 'Potolo',
    category: 'Consumer Super App',
    shortDescription:
      'Everyday consumer mobile application bringing food delivery, grocery runs, retail shopping, and on-demand rides into one unified experience.',
    previewImage: '/src/assets/images/project_potolo_preview_1796135975227.jpg',
    previewAlt: 'Potolo multi-service consumer mobile app screens showing food, groceries, and rides',
    confidential: false,
    role: 'UI/UX & Mobile Product Designer',
    timeline: 'Editable Project Timeline',
    platform: 'iOS & Android Mobile App',
    deliverables: [
      'Super-App Information Architecture',
      'Multi-Vertical Checkout',
      'Live Order & Ride Tracking',
      'Mobile UI Kit',
    ],
    accentColor: '#D97706',
    caseStudy: {
      overview:
        'Potolo combines four high-frequency consumer services—food delivery, fresh groceries, local shopping, and on-demand rides—inside a single mobile application. The core design challenge was making four distinct journeys feel natural together without crowding the home screen.',
      problem:
        'Multi-service apps frequently overwhelm users with noisy promo banners, inconsistent cart behaviors across verticals, and buried tracking states.',
      objectives: [
        'Create a calm, thumb-friendly home hub that surfaces the right vertical immediately.',
        'Standardize search, address selection, and checkout patterns across food, groceries, and retail.',
        'Design reassuring, glanceable live tracking for both courier deliveries and passenger rides.',
      ],
      roleSummary:
        'Shaped the mobile navigation architecture, vertical discovery flows, unified cart/checkout, and real-time tracking UI.',
      responsibilities: [
        'Structured top-level navigation and cross-vertical intent switching.',
        'Designed restaurant menus, grocery aisle browsing, and ride pickup/dropoff selectors.',
        'Built a cohesive mobile token set optimized for one-handed thumb reach and outdoor legibility.',
      ],
      designApproach: [
        {
          step: '01',
          title: 'Intent-First Home Hub',
          description:
            'Four clear service entry points anchored at the top alongside contextual saved addresses and active order cards.',
        },
        {
          step: '02',
          title: 'Shared Checkout Grammar',
          description:
            'Unified delivery instructions, payment selection, and promo entry across food, grocery, and shopping carts.',
        },
        {
          step: '03',
          title: 'Glanceable Live Maps',
          description:
            'High-contrast route lines, clear ETA typography, and immediate driver/courier contact controls.',
        },
      ],
      userFlows: [
        {
          flowName: 'Cross-Service Discovery to Checkout',
          steps: [
            { id: 'pot-1', label: 'Pick Vertical', detail: 'Select Food, Groceries, Shopping, or Ride from unified home' },
            { id: 'pot-2', label: 'Browse & Customize', detail: 'Filter by ETA, dietary tags, or store proximity' },
            { id: 'pot-3', label: 'Unified Cart', detail: 'Review items, delivery slot, and payment method in one sheet' },
            { id: 'pot-4', label: 'Live Tracking', detail: 'Follow real-time preparation, pickup, and arrival milestones' },
          ],
        },
      ],
      wireframes: [
        {
          id: 'pot-wf-1',
          title: 'Unified Consumer Home',
          annotation: 'Address selector header, 4-service launcher, and active order status strip.',
          layoutHint: 'stack',
          blocks: ['Delivery Address Bar', '4-Tile Service Launcher', 'Saved Favorites', 'Bottom Tab Bar'],
        },
        {
          id: 'pot-wf-2',
          title: 'Ride Pickup & Fare Sheet',
          annotation: 'Map-first viewport paired with draggable vehicle tier selector.',
          layoutHint: 'stack',
          blocks: ['Route Map Canvas', 'Pickup Pin', 'Vehicle Tier Cards', 'Confirm Ride CTA'],
        },
      ],
      importantFeatures: [
        {
          title: 'Contextual Multi-Service Launcher',
          description: 'Switch seamlessly between ordering dinner, restocking groceries, or booking a ride without re-entering location.',
        },
        {
          title: 'Persistent Active Activity Card',
          description: 'Monitor an incoming grocery delivery while browsing nearby rides in parallel.',
        },
        {
          title: 'Quick Reorder & Saved Routes',
          description: 'One-tap access to frequent meals, weekly grocery staples, and home/work rides.',
        },
      ],
      finalScreens: [
        {
          title: 'Food, Groceries & Rides Trio',
          caption: 'Consistent card proportions, clear imagery, and unified bottom navigation across every consumer vertical.',
          highlights: ['44px+ mobile touch targets', 'Shared search & filter grammar', 'Clear fare and ETA hierarchy'],
        },
      ],
      solutionAndLearnings: {
        solution:
          'Unified four diverse daily utilities behind a consistent visual language and shared checkout structure, keeping mobile screens airy and effortless.',
        learnings: [
          'Super apps succeed when shared primitives (address, payment, tracking) behave identically across every service.',
          'Thumb-zone hierarchy matters more than cramming promotional carousels above the fold.',
        ],
      },
    },
  },
  {
    id: 'skillswap',
    index: '04',
    slug: 'skillswap',
    name: 'SkillSwap',
    category: 'Marketplace',
    shortDescription:
      'Peer-to-peer skill exchange marketplace where people offer expertise, request mentorship, and trade skills directly.',
    previewImage: '/src/assets/images/project_skillswap_preview_1796135974904.jpg',
    previewAlt: 'SkillSwap peer-to-peer skill marketplace displayed across laptop and tablet',
    confidential: false,
    role: 'Product Designer',
    timeline: 'Editable Project Timeline',
    platform: 'Responsive Web Platform',
    deliverables: [
      'Two-Sided Marketplace UX',
      'Matching & Proposal Flows',
      'Profile Trust Architecture',
      'Responsive UI Design',
    ],
    accentColor: '#7C3AED',
    caseStudy: {
      overview:
        'SkillSwap reimagines learning and collaboration around reciprocity. Instead of purely monetary transactions, members publish skills they can teach—such as UI design, front-end coding, or photography—alongside skills they want to learn, enabling balanced peer-to-peer exchanges.',
      problem:
        'Traditional barter and skill-sharing platforms stall because matching complementary needs is tedious and users lack clear trust signals before committing time.',
      objectives: [
        'Make bidirectional matching ("Offers" vs "Seeking") scannable at a glance.',
        'Build credible member profiles showcasing verified exchanges, availability, and session formats.',
        'Streamline proposing, scheduling, and completing a skill swap without awkward negotiation.',
      ],
      roleSummary:
        'Designed the two-sided marketplace taxonomy, match discovery feed, profile architecture, and swap proposal workflow.',
      responsibilities: [
        'Defined dual-intent profile cards balancing skills offered and skills requested.',
        'Designed search filters for skill category, experience level, timezone, and session format.',
        'Created structured swap agreements and post-session feedback loops.',
      ],
      designApproach: [
        {
          step: '01',
          title: 'Reciprocity at a Glance',
          description:
            'Every discovery card pairs what a member teaches with what they want to learn, making mutual matches immediately obvious.',
        },
        {
          step: '02',
          title: 'Low-Friction Proposals',
          description:
            'Structured proposal templates let users suggest session length, topic scope, and mutual outcomes in seconds.',
        },
        {
          step: '03',
          title: 'Trust Through History',
          description:
            'Highlighted completed swaps, peer endorsements, and response reliability rather than noisy vanity badges.',
        },
      ],
      userFlows: [
        {
          flowName: 'Discover Match to Confirmed Swap',
          steps: [
            { id: 'swp-1', label: 'Filter Matches', detail: 'Search skills wanted and filter by complementary offers' },
            { id: 'swp-2', label: 'Inspect Profile', detail: 'Review bio, portfolio snippets, and past swap reviews' },
            { id: 'swp-3', label: 'Send Proposal', detail: 'Select skill pairing, session count, and preferred time slots' },
            { id: 'swp-4', label: 'Session & Review', detail: 'Complete exchange and leave structured mutual feedback' },
          ],
        },
      ],
      wireframes: [
        {
          id: 'swp-wf-1',
          title: 'Marketplace Discovery Grid',
          annotation: 'Filterable card grid highlighting two-way skill pairing and availability.',
          layoutHint: 'grid',
          blocks: ['Skill Search & Filters', 'Mutual Match Highlights', 'Member Cards', 'Saved Bookmarks'],
        },
        {
          id: 'swp-wf-2',
          title: 'Profile & Swap Proposal Split',
          annotation: 'Detailed member credentials alongside structured exchange request action.',
          layoutHint: 'split',
          blocks: ['Profile Overview', 'Skills Offered / Wanted', 'Endorsements', 'Propose Swap Panel'],
        },
      ],
      importantFeatures: [
        {
          title: 'Bidirectional Match Scoring',
          description: 'Surfaces peers whose offered skills align with your learning goals—and vice versa.',
        },
        {
          title: 'Structured Swap Agreements',
          description: 'Clarifies expectations (e.g., two 45-minute sessions each) before messaging begins.',
        },
        {
          title: 'Session Workspace & Notes',
          description: 'Shared agenda and milestone checklist keeping both participants aligned.',
        },
      ],
      finalScreens: [
        {
          title: 'Discovery Feed & Member Profile',
          caption: 'Warm, approachable editorial layout across laptop and tablet viewports.',
          highlights: ['Clear Offered vs Wanted grouping', 'Scannable rating & completed swap history', 'Responsive two-column profile view'],
        },
      ],
      solutionAndLearnings: {
        solution:
          'Turned open-ended bartering into a structured, trustworthy marketplace where mutual value is transparent from the first card.',
        learnings: [
          'Two-sided discovery cards require strict visual restraint so users can compare profiles quickly.',
          'Giving users a lightweight structured proposal removes social awkwardness from initiating an exchange.',
        ],
      },
    },
  },
  {
    id: 'verda',
    index: '05',
    slug: 'verda',
    name: 'Verda',
    category: 'Climate & Logistics',
    shortDescription:
      'Sustainability and smart waste-management digital product uniting collection route planning, facility diversion metrics, and fleet visibility.',
    previewImage: '/src/assets/images/project_verda_preview_1796135975672.jpg',
    previewAlt: 'Verda sustainability and waste-management analytics dashboard on desktop monitor',
    confidential: false,
    role: 'Lead UI/UX Designer',
    timeline: 'Editable Project Timeline',
    platform: 'Web Operations Dashboard',
    deliverables: [
      'Operations Dashboard',
      'Route Optimization Map UI',
      'Environmental Impact Reporting',
      'Design System',
    ],
    accentColor: '#15803D',
    caseStudy: {
      overview:
        'Verda is a sustainability and waste-management digital product designed for municipal coordinators, sustainability leads, and collection fleet operators. It turns fragmented bin telemetry and haul logs into actionable route plans and transparent landfill-diversion reporting.',
      problem:
        'Waste operations teams often rely on disconnected spreadsheets and static schedules, leading to unnecessary fuel mileage, overflowing collection points, and opaque sustainability reporting.',
      objectives: [
        'Pair live collection route maps with clear fleet status and fill-level alerts.',
        'Present environmental metrics (landfill diversion, recycling rate, offset trends) in an honest, audit-ready layout.',
        'Ensure operational legibility for dispatchers working quickly across large desktop monitors.',
      ],
      roleSummary:
        'Designed the spatial map workspace, sustainability reporting views, and fleet status components.',
      responsibilities: [
        'Interviewed logistics patterns and mapped daily dispatcher triage workflows.',
        'Created map pin states, route path hierarchies, and non-hue-dependent alert indicators.',
        'Designed comparative period charts and exportable impact summaries.',
      ],
      designApproach: [
        {
          step: '01',
          title: 'Map + Metrics Side by Side',
          description:
            'Positioned the interactive route optimization canvas next to concise impact metrics so dispatchers see both operational and environmental outcomes.',
        },
        {
          step: '02',
          title: 'Accessible Telemetry Cues',
          description:
            'Paired status colors with explicit text labels and distinct geometric shapes for bin fill states and active vehicles.',
        },
        {
          step: '03',
          title: 'Calm Botanical Palette',
          description:
            'Replaced harsh neon dashboard greens with grounded sage, slate, and warm paper tones suited for all-day operational use.',
        },
      ],
      userFlows: [
        {
          flowName: 'Dispatch Route Adjustment Flow',
          steps: [
            { id: 'vrd-1', label: 'Detect Threshold', detail: 'Spot high-capacity zones flagged in route queue' },
            { id: 'vrd-2', label: 'Simulate Reroute', detail: 'Compare suggested path distance and vehicle capacity' },
            { id: 'vrd-3', label: 'Assign Fleet', detail: 'Push updated stops directly to active route schedule' },
            { id: 'vrd-4', label: 'Log Diversion', detail: 'Record material stream weights into monthly impact ledger' },
          ],
        },
      ],
      wireframes: [
        {
          id: 'vrd-wf-1',
          title: 'Split Route & Impact Workspace',
          annotation: 'Interactive city grid paired with structured sustainability KPI column.',
          layoutHint: 'split',
          blocks: ['Route Optimization Map', 'Fleet Legend & Controls', 'Diversion Trend Chart', 'Material Breakdown'],
        },
      ],
      importantFeatures: [
        {
          title: 'Dynamic Route Optimization Canvas',
          description: 'Visualizes active collection paths, priority bins, and fleet coverage without map clutter.',
        },
        {
          title: 'Material Diversion Ledger',
          description: 'Tracks organic, recyclable, and landfill streams with clear timeframe comparisons.',
        },
        {
          title: 'Exception & Overflow Triage',
          description: 'Surfaces urgent collection stops immediately so dispatchers can rebalance loads early.',
        },
      ],
      finalScreens: [
        {
          title: 'Route Planning & Environmental Overview',
          caption: 'Clean dual-panel operations view balancing geographic clarity with readable sustainability reporting.',
          highlights: ['Tabular numeric impact tables', 'Clear map legend & layer filters', 'Restrained sage & slate hierarchy'],
        },
      ],
      solutionAndLearnings: {
        solution:
          'Bridged daily fleet logistics with long-term environmental accountability inside one calm, scannable operational interface.',
        learnings: [
          'In map-heavy enterprise tools, stripping decorative map labels dramatically speeds up dispatcher comprehension.',
          'Pairing operational actions with environmental impact feedback motivates continuous route refinement.',
        ],
      },
    },
  },
];

export const ABOUT_DATA = {
  headline: 'Thoughtful systems, playful craft, and human clarity.',
  story: [
    'Over the past 4+ years, I have worked as a UI/UX and Product Designer turning intricate business logic into calm, approachable web and mobile experiences. From multi-layered crypto trading consoles to everyday consumer super apps and SaaS builders, my focus stays consistent: understand the real human workflow first, then craft interfaces that feel effortless to navigate.',
    'This portfolio reflects how I think about digital craft—structured like well-organized pixel blocks, tactile and curious on the surface, yet grounded in rigorous information architecture, accessibility, and developer-ready systems underneath.',
  ],
  philosophy: [
    {
      index: '01',
      title: 'Clarity Before Ornament',
      description:
        'Aesthetic personality should invite curiosity without ever slowing down a user’s primary task. Every visual detail earns its place through legibility and hierarchy.',
    },
    {
      index: '02',
      title: 'Systems Over One-Off Screens',
      description:
        'Great products live in states—empty, loading, edge cases, errors, and responsive breakpoints. I design reusable components and rules that scale with engineering teams.',
    },
    {
      index: '03',
      title: 'Close Collaboration With Builders',
      description:
        'Design is never finished in Figma alone. Working closely with engineers on constraints, tokens, and interaction timing ensures the shipped product matches the intent.',
    },
  ],
  problemSolvingSteps: [
    {
      step: '01',
      title: 'Frame the Core Problem',
      detail: 'Align on user goals, business constraints, and technical edge cases before sketching solutions.',
    },
    {
      step: '02',
      title: 'Map Flows & Structure',
      detail: 'Stress-test information architecture, user flows, and wireframes to resolve friction early.',
    },
    {
      step: '03',
      title: 'Craft & Prototype',
      detail: 'Build interactive prototypes, micro-interactions, and scalable UI systems tested against real scenarios.',
    },
    {
      step: '04',
      title: 'Ship & Iterate',
      detail: 'Partner closely with developers during implementation, QA visual polish, and refine from real feedback.',
    },
  ],
  focusAreas: [
    'Product Design',
    'UI/UX Design',
    'User Research',
    'Interaction Design',
    'Design Systems',
    'Wireframing & Prototyping',
    'SaaS & Fintech UX',
    'Developer Collaboration',
  ],
  tools: [
    { name: 'Figma', category: 'Interface & Systems' },
    { name: 'FigJam', category: 'Flows & Workshops' },
    { name: 'Framer', category: 'Interactive Prototyping' },
    { name: 'Design Tokens', category: 'System Architecture' },
    { name: 'Linear & Jira', category: 'Product Delivery' },
    { name: 'Notion', category: 'Research & Specs' },
    { name: 'HTML / CSS / React Literacy', category: 'Engineering Handoff' },
    { name: 'Maze & User Interviews', category: 'Validation' },
  ],
};

// Editable career timeline entries — kept free of fabricated employers, dates, or metrics.
export const EXPERIENCE_DATA: ExperienceEntry[] = [
  {
    id: 'exp-current',
    order: '01',
    role: 'Senior UI/UX & Product Designer',
    organization: 'Current / Most Recent Role [Editable Organization]',
    period: 'Present · [Editable Dates]',
    isEditablePlaceholder: true,
    focus: 'Fintech, Crypto Trading Systems & Enterprise Workflows',
    summary:
      'Leading end-to-end product design for complex trading, wallet custody, P2P, OTC, and internal administrative platforms—translating high-stakes financial workflows into predictable, human-centered interfaces.',
    highlights: [
      'Architected confidential fintech trading and multi-role operational systems (EUNX).',
      'Established component libraries, state conventions, and accessible data-dense UI patterns.',
      'Partnered directly with product managers and engineering leads from discovery through release.',
    ],
  },
  {
    id: 'exp-saas-ecommerce',
    order: '02',
    role: 'Product Designer',
    organization: 'Previous Product Engagement [Editable Employer]',
    period: '[Editable Start – End Dates]',
    isEditablePlaceholder: true,
    focus: 'SaaS Store Builders & Peer-to-Peer Marketplaces',
    summary:
      'Designed modular web applications enabling small businesses and peer communities to build storefronts, manage catalogs, and coordinate two-sided exchanges.',
    highlights: [
      'Shaped merchant onboarding and visual storefront block editing for BuildMyStore.',
      'Designed bidirectional discovery, profile trust cues, and swap flows for SkillSwap.',
      'Standardized responsive layout grids across desktop and tablet authoring experiences.',
    ],
  },
  {
    id: 'exp-consumer-climate',
    order: '03',
    role: 'UI/UX Designer',
    organization: 'Mobile & Climate Product Work [Editable Organization]',
    period: '[Editable Start – End Dates]',
    isEditablePlaceholder: true,
    focus: 'Consumer Super Apps & Sustainability Operations',
    summary:
      'Crafted multi-vertical mobile journeys and spatial operations dashboards bridging everyday consumer convenience with real-world logistics.',
    highlights: [
      'Structured food, grocery, retail, and ride-hailing journeys inside Potolo.',
      'Designed route optimization maps and diversion reporting dashboards for Verda.',
      'Produced interactive prototypes and detailed handoff specifications for mobile and web teams.',
    ],
  },
  {
    id: 'exp-freelance',
    order: '04',
    role: 'Independent & Freelance Product Designer',
    organization: 'Independent Studio Practice [Editable Client List]',
    period: '4+ Years Cumulative Practice',
    isEditablePlaceholder: true,
    focus: '0-to-1 MVP Design, UX Audits & Design Systems',
    summary:
      'Collaborated with early-stage founders and cross-functional teams to validate product concepts, refine existing user flows, and establish cohesive visual identities.',
    highlights: [
      'Delivered wireframes, clickable prototypes, and production UI kits for web and mobile launches.',
      'Conducted heuristic usability reviews to simplify onboarding and checkout drop-off points.',
      'Maintained a clean, centralized component workflow for rapid developer implementation.',
    ],
  },
];

export const DESIGN_INSPIRATION_PROMPTS: { title: string; thought: string; discipline: string }[] = [
  {
    title: 'Design the empty state first',
    thought:
      'Before polishing the filled dashboard, design what a brand-new user sees with zero records. A great empty state teaches the product in five seconds.',
    discipline: 'Product Architecture',
  },
  {
    title: 'Remove one container border',
    thought:
      'If a card already sits inside a bordered section, try replacing the inner box with generous whitespace or a subtle hairline divider.',
    discipline: 'Visual Hierarchy',
  },
  {
    title: 'Never rely on color alone',
    thought:
      'Pair every green or red state with a clear label, directional arrow, or geometric cue so critical decisions remain unambiguous for everyone.',
    discipline: 'Accessibility',
  },
  {
    title: 'Audit the unhappy path',
    thought:
      'Ask what happens when a network request stalls, an address is invalid, or a user hits Back mid-checkout. Real trust is built in recovery states.',
    discipline: 'Interaction Design',
  },
  {
    title: 'Align numbers vertically',
    thought:
      'Use tabular numerals in tables, pricing tiers, and clocks so digits never jitter horizontally when values update.',
    discipline: 'Typography',
  },
  {
    title: 'Compress choices at decision points',
    thought:
      'One unmistakable primary action per screen reduces hesitation far more effectively than three competing buttons of equal weight.',
    discipline: 'Conversion & Clarity',
  },
  {
    title: 'Prototype with real copy early',
    thought:
      'Long titles, multi-word names, and awkward edge cases expose layout flaws immediately—skip placeholder Lorem Ipsum whenever possible.',
    discipline: 'Craft & Prototyping',
  },
  {
    title: 'Respect the thumb zone',
    thought:
      'On mobile screens, anchor frequent actions within easy bottom-third reach while keeping destructive actions deliberate and separate.',
    discipline: 'Mobile UX',
  },
];
