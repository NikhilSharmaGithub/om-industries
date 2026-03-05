export type NavItem = {
  label: string;
  href: string;
};

export type Project = {
  slug: string;
  title: string;
  location: string;
  year: string;
  summary: string;
  scope: string[];
  challenge: string;
  outcome: string;
  heroImage: string;
  gallery: string[];
};

export type ArticleCategory = "architecture" | "construction" | "inspiration";

export type Article = {
  slug: string;
  title: string;
  category: ArticleCategory;
  date: string;
  excerpt: string;
  heroImage: string;
  body: string[];
};

export const primaryNav: NavItem[] = [
  { label: "Home", href: "/" },
  {
    label: "About",
    href: "/about-luxury-home-builder-coffs-harbour",
  },
  {
    label: "Services",
    href: "/services-jdg-coffs-harbour-luxury-home-builder",
  },
  {
    label: "Projects",
    href: "/projects-menu-jdg-constructions",
  },
  {
    label: "Articles",
    href: "/articles-menu-builder-coffs-harbour",
  },
  {
    label: "Suppliers",
    href: "/suppliers-jdg-constructions-coffs-harbour-luxury-home-builder",
  },
  {
    label: "Gallery",
    href: "/gallery-jdg-constructions-coffs-harbour-premium-builder",
  },
  {
    label: "Contact",
    href: "/contact-luxury-home-builder-premium-renovations-coffs-harbour",
  },
];

export const homeHighlights = [
  {
    title: "Design-led delivery",
    points: ["Early estimator support", "Consultant coordination", "Clear milestone reviews"],
  },
  {
    title: "Open communication",
    points: ["Weekly site updates", "Transparent variation tracking", "Single project lead"],
  },
  {
    title: "Trusted trade network",
    points: ["Licensed specialists", "Consistent quality checks", "Safety-first site culture"],
  },
  {
    title: "Precision in finish",
    points: ["Detailed QA walkthroughs", "Defect close-out process", "Post-handover support"],
  },
];

export const serviceCards = [
  {
    title: "Custom New Homes",
    description:
      "From concept through handover, this service is structured for architecturally complex homes with high-detail outcomes.",
    tags: ["Design collaboration", "Buildability reviews", "Premium delivery"],
  },
  {
    title: "Major Renovations",
    description:
      "Comprehensive home transformations including structural modifications, layout reconfiguration, and high-end interior upgrades.",
    tags: ["Liveable staging", "Structural works", "Quality trades"],
  },
  {
    title: "Kitchen and Bathroom",
    description:
      "Targeted wet-area and kitchen renovations with careful planning around services, finishes, and construction sequencing.",
    tags: ["Detailed joinery", "Fixture coordination", "Clean site process"],
  },
  {
    title: "Project Planning",
    description:
      "Pre-construction planning to reduce surprises: scope definition, timeline planning, and risk-aware budget preparation.",
    tags: ["Scope workshops", "Pre-site checks", "Procurement advice"],
  },
];

export const projects: Project[] = [
  {
    slug: "18-ocean-front-drive-new-build-coffs-harbour",
    title: "Ocean Front Drive Residence",
    location: "Coffs Harbour",
    year: "2025",
    summary:
      "A modern coastal home delivered with a focus on natural light, material restraint, and seamless indoor-outdoor flow.",
    scope: ["New build", "Architect collaboration", "Custom detailing"],
    challenge:
      "Balancing privacy and ocean-facing openness while meeting strict site constraints and weather exposure requirements.",
    outcome:
      "A calm, durable family home with refined finishes and highly functional zoning across shared and private spaces.",
    heroImage: "/placeholders/project-01.svg",
    gallery: ["/placeholders/project-01.svg", "/placeholders/project-02.svg", "/placeholders/project-03.svg"],
  },
  {
    slug: "buchanans-road-coffs-harbour-renovation",
    title: "Buchanans Road Renovation",
    location: "Coffs Harbour",
    year: "2024",
    summary:
      "A staged renovation that modernized circulation, improved storage, and upgraded core living zones for long-term use.",
    scope: ["Renovation", "Staged program", "Interior refresh"],
    challenge:
      "Maintaining livability during construction while completing structural and finish upgrades on a tight sequence.",
    outcome:
      "A cleaner layout, better natural ventilation, and elevated finishes that materially improved daily functionality.",
    heroImage: "/placeholders/project-02.svg",
    gallery: ["/placeholders/project-02.svg", "/placeholders/project-04.svg", "/placeholders/project-05.svg"],
  },
  {
    slug: "ocean-front-drive-builder-coffs-harbour",
    title: "Ocean Front Drive Extension",
    location: "Sandy Beach",
    year: "2023",
    summary:
      "A premium extension project integrating new living spaces with an existing structure and matching finish language.",
    scope: ["Extension", "Façade integration", "Services upgrade"],
    challenge:
      "Aligning old and new build tolerances while retaining continuity in material palette and detailing standards.",
    outcome:
      "A cohesive addition that reads as a single home and significantly improves flexibility for entertaining and family living.",
    heroImage: "/placeholders/project-03.svg",
    gallery: ["/placeholders/project-03.svg", "/placeholders/project-04.svg", "/placeholders/project-01.svg"],
  },
  {
    slug: "old-coast-road-coffs-harbour-kitchen-renovation",
    title: "Old Coast Road Kitchen",
    location: "Northern Beaches",
    year: "2023",
    summary:
      "A full kitchen renovation centered on workflow efficiency, upgraded appliances, and material durability.",
    scope: ["Kitchen renovation", "Joinery", "Lighting update"],
    challenge:
      "Reworking existing services and improving usable bench depth without expanding the original room footprint.",
    outcome:
      "A high-performing kitchen with cleaner circulation, robust finishes, and improved day-to-day usability.",
    heroImage: "/placeholders/project-04.svg",
    gallery: ["/placeholders/project-04.svg", "/placeholders/project-05.svg", "/placeholders/project-02.svg"],
  },
  {
    slug: "sapphire-crescent-building-renovation-project",
    title: "Sapphire Crescent Renewal",
    location: "Coffs Harbour",
    year: "2022",
    summary:
      "A whole-home renovation blending contemporary detailing with practical family-first planning.",
    scope: ["Whole-home renovation", "Bathroom upgrades", "External works"],
    challenge:
      "Sequencing wet-area upgrades and exterior works while minimizing downtime for key household functions.",
    outcome:
      "A durable and modernized home with improved comfort, stronger street presence, and better room-to-room flow.",
    heroImage: "/placeholders/project-05.svg",
    gallery: ["/placeholders/project-05.svg", "/placeholders/project-01.svg", "/placeholders/project-03.svg"],
  },
];

export const articleCategories: Record<ArticleCategory, { title: string; description: string }> = {
  architecture: {
    title: "Architecture",
    description: "Ideas for spatial planning, façade strategy, and architectural decision-making.",
  },
  construction: {
    title: "Construction",
    description: "Build process insights, sequencing guidance, and quality control essentials.",
  },
  inspiration: {
    title: "Inspiration",
    description: "Material, styling, and layout ideas for your next new build or renovation.",
  },
};

export const articles: Article[] = [
  {
    slug: "3-important-tips-before-you-build-your-new-home",
    title: "Three Planning Checks Before You Build",
    category: "construction",
    date: "2025-01-22",
    excerpt: "A simple framework to align scope, timeline, and contingency before your project starts.",
    heroImage: "/placeholders/article-01.svg",
    body: [
      "Clarify decisions that must be fixed before tender: functional goals, finish level, and preferred timeline.",
      "Build a shortlist of non-negotiables and identify what can flex if budget pressure appears later.",
      "Ask your builder for staged approvals so program and costs stay transparent from week one.",
    ],
  },
  {
    slug: "4-ways-to-tell-if-your-kitchen-needs-a-renovation",
    title: "Four Signs a Kitchen Needs Renewal",
    category: "inspiration",
    date: "2024-11-08",
    excerpt: "When flow, storage, and service access break down, a targeted renovation can transform daily use.",
    heroImage: "/placeholders/article-02.svg",
    body: [
      "Observe bottlenecks around preparation and cleanup. Repeated friction is often a layout issue, not a habit issue.",
      "Review storage depth and accessibility; poor visibility usually drives clutter and wasted space.",
      "Audit power and lighting placement against your current appliance and cooking needs.",
    ],
  },
  {
    slug: "5-exterior-cladding-options-to-bring-instant-street-appeal",
    title: "Cladding Directions for Strong Street Presence",
    category: "architecture",
    date: "2024-10-03",
    excerpt: "Material pairing, tonal contrast, and maintenance planning are key when selecting external finishes.",
    heroImage: "/placeholders/article-03.svg",
    body: [
      "Choose cladding based on climate exposure and maintenance capacity, not trend cycles alone.",
      "Use material transitions deliberately at corners, entries, and volume shifts.",
      "Test colour and texture in natural light before locking in final specification.",
    ],
  },
  {
    slug: "bathroom-trends-youll-want-to-incorporate-in-your-bathroom-renovation",
    title: "Bathroom Planning Ideas for Modern Homes",
    category: "inspiration",
    date: "2024-08-17",
    excerpt: "A practical look at finish durability, fixture spacing, and lighting hierarchy in bathrooms.",
    heroImage: "/placeholders/article-04.svg",
    body: [
      "Start with layout proportions, then layer fixtures and finishes to avoid expensive late-stage changes.",
      "Specify slip resistance and cleaning requirements as part of material selection.",
      "Use layered lighting for task areas, mirror zones, and ambient evening use.",
    ],
  },
  {
    slug: "dont-forget-the-fireplace-4-trends-to-consider",
    title: "Fireplace Design Notes for Contemporary Interiors",
    category: "architecture",
    date: "2024-06-20",
    excerpt: "How to integrate feature heating elements without compromising room balance or circulation.",
    heroImage: "/placeholders/article-05.svg",
    body: [
      "Define the fireplace role early: visual anchor, heating source, or both.",
      "Resolve flue and ventilation implications before finalizing furniture layout.",
      "Coordinate adjoining joinery and shelving as part of a single elevation.",
    ],
  },
  {
    slug: "hardwood-flooring-vs-engineered-timber-floors",
    title: "Hardwood vs Engineered Timber",
    category: "construction",
    date: "2024-05-11",
    excerpt: "A practical comparison focused on stability, appearance, and long-term maintenance.",
    heroImage: "/placeholders/article-06.svg",
    body: [
      "Evaluate substrate condition and moisture movement before selecting a flooring system.",
      "Match board format and finish sheen to room scale and light conditions.",
      "Confirm restoration and re-coating options before procurement.",
    ],
  },
  {
    slug: "how-to-prepare-for-renovation",
    title: "Renovation Readiness Checklist",
    category: "construction",
    date: "2024-03-01",
    excerpt: "A clear checklist to prepare your household, budget, and decision schedule before work begins.",
    heroImage: "/placeholders/article-07.svg",
    body: [
      "Complete key finish decisions early to avoid approval bottlenecks during procurement.",
      "Set communication cadence, escalation contacts, and decision response windows.",
      "Plan temporary living or staging arrangements where high-impact work is involved.",
    ],
  },
  {
    slug: "let-there-be-light-what-lights-will-work-best-in-your-new-home",
    title: "Lighting Strategy for New Homes",
    category: "architecture",
    date: "2024-01-19",
    excerpt: "Layered lighting plans improve comfort, usability, and material expression throughout a home.",
    heroImage: "/placeholders/article-08.svg",
    body: [
      "Map lighting by activity, not room names, to avoid over-lighting and dead zones.",
      "Control glare with beam angle and fixture position, especially in reflective material palettes.",
      "Include dimming logic early so switch layouts align with real usage patterns.",
    ],
  },
  {
    slug: "natural-stone-versus-ceramic-tiles",
    title: "Natural Stone and Ceramic: How to Choose",
    category: "inspiration",
    date: "2023-11-25",
    excerpt: "Choose surface materials based on lifecycle, maintenance effort, and visual character.",
    heroImage: "/placeholders/article-09.svg",
    body: [
      "Review sealing, cleaning, and wear characteristics before committing to premium materials.",
      "Order physical samples and test them in both daylight and warm artificial light.",
      "Coordinate grout colour and joint spacing to support the intended finish aesthetic.",
    ],
  },
  {
    slug: "picking-your-internal-doors-for-your-new-build-or-renovation",
    title: "Selecting Internal Doors with Intent",
    category: "inspiration",
    date: "2023-09-10",
    excerpt: "Door profiles, hardware, and finish continuity have a bigger visual impact than most homeowners expect.",
    heroImage: "/placeholders/article-10.svg",
    body: [
      "Choose door type and swing direction with furniture layout and circulation in mind.",
      "Unify hardware finishes to reduce visual noise across connected spaces.",
      "Match paint and edge details for cleaner transitions between joinery and doors.",
    ],
  },
  {
    slug: "why-decorative-timber-panelling-is-making-a-comeback",
    title: "Decorative Timber Panelling Today",
    category: "architecture",
    date: "2023-07-02",
    excerpt: "A practical guide to using timber panelling for warmth and rhythm without visual overload.",
    heroImage: "/placeholders/article-11.svg",
    body: [
      "Use panelling to frame feature zones and guide movement through larger rooms.",
      "Balance texture with quieter adjoining surfaces to maintain visual hierarchy.",
      "Coordinate edge trim and lighting reveals early in the joinery package.",
    ],
  },
  {
    slug: "window-types-for-your-new-home",
    title: "Window Typologies for Coastal Conditions",
    category: "construction",
    date: "2023-05-14",
    excerpt: "A quick comparison of common window systems for ventilation, durability, and view capture.",
    heroImage: "/placeholders/article-12.svg",
    body: [
      "Pair opening type with prevailing breezes and furniture constraints.",
      "Specify hardware and frame finishes for coastal durability requirements.",
      "Coordinate sill heights and sight lines with both interior and exterior design priorities.",
    ],
  },
];

export const suppliers = [
  { name: "North Coast Joinery Collective", specialty: "Custom joinery + cabinetry" },
  { name: "Harbour Stone + Tile", specialty: "Tiles + natural stone" },
  { name: "Coastal Electrical Group", specialty: "Lighting + smart controls" },
  { name: "Precision Plumbing Works", specialty: "Plumbing + wet-area systems" },
  { name: "Anchor Aluminium", specialty: "Windows + external screens" },
  { name: "Summit Metal Studio", specialty: "Balustrades + custom metalwork" },
];

export const staticPageRoutes = [
  "/",
  "/about-luxury-home-builder-coffs-harbour",
  "/services-jdg-coffs-harbour-luxury-home-builder",
  "/projects-menu-jdg-constructions",
  "/articles-menu-builder-coffs-harbour",
  "/gallery-jdg-constructions-coffs-harbour-premium-builder",
  "/suppliers-jdg-constructions-coffs-harbour-luxury-home-builder",
  "/contact-luxury-home-builder-premium-renovations-coffs-harbour",
] as const;
