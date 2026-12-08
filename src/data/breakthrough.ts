import type {
  CaseStudy,
  ClientLogo,
  InsightItem,
  MediaLogo,
  NavLinkItem,
  ServicePillar,
  ShowcaseTile,
  TeamMember,
  TestimonialSlide,
} from "@/types/content";

export const BREAKTHROUGH_META = {
  brandName: "Breakthrough Design Group",
  location: "Syracuse, NY",
  phoneDisplay: "(315) 233-9283",
  phoneHref: "tel:+13152339283",
  copyrightYear: 2026,
  siteUrl: "https://breakthroughdesign.com",
  social: {
    linkedin: "https://www.linkedin.com/company/breakthrough-design-group/",
    instagram: "https://www.instagram.com/breakthroughdesigngroup/",
    facebook: "https://www.facebook.com/breakthroughdesigngroup/",
  },
};

export const NAV_LINKS: NavLinkItem[] = [
  { label: "Home", href: "#hero" },
  { label: "Services", href: "#services" },
  { label: "Our Work", href: "#cases", count: 6 },
  { label: "About", href: "#about" },
  { label: "Insights", href: "#insights" },
  { label: "Contact", href: "#contact" },
];

export const HERO_CONTENT = {
  marqueeHeadline: "Web Design, Ecommerce & Digital Growth Platforms",
  tagline:
    "We help organizations grow with smarter websites, custom ecommerce and lead generation systems that pay for themselves.",
  ctaLabel: "Book your free discovery call",
  introParagraph:
    "Breakthrough is a web and digital agency based in Syracuse, NY. For over 20 years, we've helped hundreds of organizations serve millions of users — from national law firms and manufacturers to non-profits and universities.",
  scriptTagline: "We make breakthroughs",
};

export const CLIENT_LOGOS: ClientLogo[] = [
  { name: "Google", src: "/breakthrough/logos/clients/google.webp", industry: "Technology" },
  { name: "McDonald's", src: "/breakthrough/logos/clients/mcdonalds.webp", industry: "Food & Franchise" },
  { name: "Syracuse University", src: "/breakthrough/logos/clients/syracuse-university.webp", industry: "Education" },
  { name: "Stickley", src: "/breakthrough/logos/clients/stickley.webp", industry: "Manufacturing & Retail" },
  { name: "Cornell University", src: "/breakthrough/logos/clients/cornell.webp", industry: "Education" },
  { name: "NYU", src: "/breakthrough/logos/clients/nyu.webp", industry: "Education" },
  { name: "National Grid", src: "/breakthrough/logos/clients/national-grid.webp", industry: "Utilities" },
  { name: "Danaher", src: "/breakthrough/logos/clients/danaher.webp", industry: "Manufacturing" },
  { name: "Taco Bell", src: "/breakthrough/logos/clients/taco-bell.webp", industry: "Food & Franchise" },
  { name: "Hiscock Legal Aid", src: "/breakthrough/logos/clients/hiscock-legal.webp", industry: "Law & Non-Profit" },
  { name: "Century", src: "/breakthrough/logos/clients/century.webp", industry: "Financial Services" },
  { name: "Westfall Law", src: "/breakthrough/logos/clients/westfall.webp", industry: "Law Firm" },
  { name: "Rockbridge", src: "/breakthrough/logos/clients/rockbridge.webp", industry: "Financial Advisors" },
  { name: "Ritholtz Wealth", src: "/breakthrough/logos/clients/ritholtz.webp", industry: "Financial Advisors" },
  { name: "Cushman & Wakefield", src: "/breakthrough/logos/clients/cushman-wakefield.webp", industry: "Commercial Real Estate" },
  { name: "Rescue Mission", src: "/breakthrough/logos/clients/rescue-mission.webp", industry: "Non-Profit" },
  { name: "WCNY", src: "/breakthrough/logos/clients/wcny.webp", industry: "TV, Radio & Media" },
  { name: "Saab Sensis", src: "/breakthrough/logos/clients/saab-sensis.webp", industry: "Aerospace & Defense" },
  { name: "JADAK", src: "/breakthrough/logos/clients/jadak.webp", industry: "Healthcare & Tech" },
  { name: "Carie Boyd Pharmaceuticals", src: "/breakthrough/logos/clients/carie-boyd.webp", industry: "Healthcare & Pharma" },
];

export const ABOUT_CONTENT = {
  headlineBefore: "We've designed & scaled",
  headlineAfter: "digital platforms since 2003",
  paragraph:
    "We're a focused team of strategists, designers and developers. We dig into your audience, your numbers and your goals before we design a single page — then we track what's working every month and keep improving it.",
  ctaLabel: "Meet the team",
  stats: [
    { target: 450, suffix: "+", label: "projects delivered" },
    { target: 9, suffix: "M+", label: "users last year" },
    { target: 4, suffix: ":1", label: "average first-year ROI" },
  ],
};

export const TEAM_MEMBERS: TeamMember[] = [
  {
    name: "Tison Kelley",
    role: "Founder, Digital Experience Architect",
    avatar: "/breakthrough/images/team-tison-kelley.webp",
  },
  {
    name: "Ron Griffel",
    role: "Creative & Web Design Director",
    avatar: "/breakthrough/images/team-ron-griffel.webp",
  },
];

export const SHOWCASE_TILES_ROW_1: ShowcaseTile[] = [
  {
    id: "tile-pharma",
    client: "Pharma 503A/503B Portal",
    category: "Enterprise Portal",
    metric: "$0 → $1M/mo orders",
    image: "/breakthrough/images/case-pharma-clinical.jpg",
    imagePosition: "object-[center_22%]",
    bgTone: "dark",
  },
  {
    id: "tile-euclid",
    client: "Euclid Vision Group",
    category: "Global Healthcare",
    metric: "Worldwide Ortho-K SEO/AIO",
    image: "/breakthrough/images/case-euclid.webp",
    bgTone: "light",
  },
  {
    id: "tile-westfall",
    client: "Westfall Law",
    category: "National Law Firm",
    metric: "+300% engagement",
    image: "/breakthrough/images/case-westfall.webp",
    bgTone: "dark",
  },
];

export const SHOWCASE_TILES_ROW_2: ShowcaseTile[] = [
  {
    id: "tile-century",
    client: "Century",
    category: "Financial Services",
    metric: "+400% traffic & leads",
    image: "/breakthrough/images/case-century.webp",
    bgTone: "light",
  },
  {
    id: "tile-citrus",
    client: "Citrus TV",
    category: "Broadcast & Media",
    metric: "+240% monthly audience",
    image: "/breakthrough/images/case-citrus-tv.webp",
    bgTone: "dark",
  },
  {
    id: "tile-franciscorps",
    client: "FrancisCorps",
    category: "Non-Profit",
    metric: "100% volunteer spots filled",
    image: "/breakthrough/images/case-franciscorps.webp",
    bgTone: "coral",
  },
];

export const CASES_HEADER = {
  scriptLabel: "Measured in ROI",
  title: "Our cases",
  subtitle:
    "Websites, customer portals and lead generation systems built to move real numbers — orders, leads, engagement and audience.",
  ctaLabel: "Discover more cases",
};

export const CASE_STUDIES: CaseStudy[] = [
  {
    id: "pharma-portal",
    client: "Pharma 503A/503B Portal",
    title: "From regional prescription shop to national dual-model powerhouse",
    result: "$0 → $1M/month in portal orders in 2.5 years",
    summary:
      "24/7 customer registration, FDA/DEA compliant 503A & 503B ordering workflows, and deep Salesforce ERP integration that doubled the customer base to 6,500+ healthcare providers.",
    category: "Enterprise Ecommerce & Portal",
    image: "/breakthrough/images/case-pharma-clinical.jpg",
    imagePosition: "object-[center_20%]",
  },
  {
    id: "euclid-vision",
    client: "Euclid Vision Group",
    title: "From specialty lens maker to global vision corporation",
    result: "Worldwide SEO/AIO ranking for Ortho-K lenses",
    summary:
      "Unified parent digital ecosystem supporting international acquisitions, custom Ortho-K certification portals, and global eye-care practitioner growth.",
    category: "Global Healthcare Platform",
    image: "/breakthrough/images/case-euclid.webp",
  },
  {
    id: "westfall-law",
    client: "Westfall Law",
    title: "A national law practice, rebuilt for engagement",
    result: "+300% engagement in the first 6 months",
    summary:
      "Conversion-focused digital architecture and positioning overhaul for a growing legal practice, sustaining multi-year lead momentum into its third year.",
    category: "Law Firm Digital Platform",
    image: "/breakthrough/images/case-westfall.webp",
  },
  {
    id: "century",
    client: "Century",
    title: "National debt settlement, more traffic and leads",
    result: "+400% traffic & leads in 5 months",
    summary:
      "High-trust financial UX, technical SEO, and lead qualification flows built to scale organic acquisition across competitive national search terms.",
    category: "Lead Generation & SEO",
    image: "/breakthrough/images/case-century.webp",
  },
  {
    id: "citrus-tv",
    client: "Citrus TV",
    title: "University broadcast hub built for recurring viewers",
    result: "+240% monthly recurring audience",
    summary:
      "Fast, mobile-first editorial & broadcast publishing experience engineered for Syracuse University's student-run television network.",
    category: "TV, Radio & Media",
    image: "/breakthrough/images/case-citrus-tv.webp",
  },
  {
    id: "franciscorps",
    client: "FrancisCorps",
    title: "Public & alumni platforms with integrated payments",
    result: "All volunteer spots filled for the year in 2 months",
    summary:
      "Dual public and alumni websites with seamless Formstack ticketing and sponsorship flows — versatile, effortless to manage, and built to last.",
    category: "Non-Profit & Community",
    image: "/breakthrough/images/case-franciscorps.webp",
  },
];

export const APPROACH_HEADER = {
  eyebrow: "Our approach",
  title: "How we make breakthroughs",
  subtitle:
    "Every project runs on three pillars: Discover, Build and Grow. We find what's holding you back, build the platform that fixes it, and keep growing the results month after month.",
};

export const SERVICE_PILLARS: ServicePillar[] = [
  {
    id: "discover",
    label: "Strategy & Identity",
    title: "Discover",
    description:
      "We start with a diagnostic of your website, lead generation and brand. Then we define your ideal audience, sharpen your positioning and upgrade your branding and messaging.",
    ctaLabel: "More about Discover",
  },
  {
    id: "build",
    label: "Design & Development",
    title: "Build",
    description:
      "Custom websites, enterprise ecommerce and healthcare customer portals — integrated with your CRM and built to last, so your platform becomes the center of your business.",
    ctaLabel: "More about Build",
  },
  {
    id: "grow",
    label: "Growth & AI",
    title: "Grow",
    description:
      "AIO/SEO, lead generation and content strategy, plus AI integration and training for your team. We set clear KPIs, track them monthly and double down on what works.",
    ctaLabel: "More about Grow",
  },
];

export const TESTIMONIALS_HEADER = {
  scriptLabel: "What our clients say",
  title: "Stories backed by measurable results",
  paragraph:
    "We work closely with every client, from the first discovery meeting to the monthly reports. On average, our work pays for itself in about 2.5 months.",
  trustedLine: "Trusted by hundreds of organizations",
  ctaCardTitle: "Ready for a breakthrough?",
  ctaCardBody:
    "Tell us where you are and where you want to go. We'll map out a clear path backed by real ROI.",
  ctaButton: "Book a discovery call",
};

export const TESTIMONIAL_SLIDES: TestimonialSlide[] = [
  {
    id: "franciscorps-quote",
    type: "testimonial",
    heading: "A site that's easy to update and actually pays off.",
    body: "“The new site really has been working out so well the last few years. Versatile and easy to update. Jenny Rose was able to build really nice sites for both the public and alumni and integrate Formstack payment forms into both which have handled tickets and sponsorships. We've come a long way from the 20th when we didn't even have an online option for the public! Can't thank you and your team enough for it. It's been an investment that has paid huge dividends.”",
    authorName: "AJ LaPoint",
    authorRole: "Director, FrancisCorps",
    badge: "FrancisCorps",
    avatar: "/breakthrough/images/client-aj-lapoint.png",
  },
  {
    id: "pharma-result",
    type: "result",
    heading: "From $0 to $1M a month in portal orders.",
    body: "A custom dual-model 503A/503B customer portal integrated directly with Salesforce — doubling the client base to roughly 6,500 healthcare providers, clinics, and hospitals nationwide in 2.5 years.",
    authorName: "Pharma 503A/503B Portal",
    authorRole: "Enterprise Customer Portal · 20:1 Projected First-Year ROI",
    badge: "Healthcare",
    avatar: "/breakthrough/images/case-pharma-clinical.jpg",
  },
  {
    id: "westfall-result",
    type: "result",
    heading: "300% more engagement in six months.",
    body: "A national law practice rebuilt from the ground up for clarity, search visibility, and client conversion — sustaining its growth momentum cleanly into a third year on the platform.",
    authorName: "Westfall Law",
    authorRole: "National Law Practice · Verified Client Outcome",
    badge: "Westfall Law",
    avatar: "/breakthrough/images/case-westfall.webp",
  },
];

export const INSIGHTS_HEADER = {
  title: "Breakthrough Insights",
  lastAddedPrefix: "Last added",
  lastAddedValue: "February 2026",
  subtitle:
    "Ideas, research and news from our team — plus what we're up to in our community.",
};

export const INSIGHTS_ITEMS: InsightItem[] = [
  {
    id: "ai-in-browser",
    tag: "Insights",
    dotColor: "#FF8B77",
    date: "February 2026",
    title: "AI in the Browser: Zillow Searches & Formula-Free Google Sheets",
    image: "/breakthrough/images/insight-ai-browser.png",
    href: "https://breakthroughdesign.com/insights/ai-in-the-browser-zillow-searches-formula-free-google-sheets/",
  },
  {
    id: "ai-security",
    tag: "Insights",
    dotColor: "#FF8B77",
    date: "February 2026",
    title: "AI Security, Prompt Injections, & How to Protect Yourself",
    image: "/breakthrough/images/insight-ai-security.png",
    href: "https://breakthroughdesign.com/insights/ai-security-prompt-injections-how-to-protect-yourself/",
  },
  {
    id: "financial-advisor-marketing",
    tag: "Insights",
    dotColor: "#FF8B77",
    date: "Featured Research",
    title: "The Future of Financial Advisor Marketing: Well-Positioned, Human-Centered Firms",
    image: "/breakthrough/images/insight-ria-marketing.webp",
    href: "https://breakthroughdesign.com/insights/the-future-of-ria-marketing-positioning-and-human-centered-firms/",
  },
  {
    id: "hiring-2026",
    tag: "Studio",
    dotColor: "#F8CB47",
    date: "2026",
    title: "We're hiring a Web Developer / Designer",
    image: "/breakthrough/images/case-pharma-portal-ui.png",
    href: "#contact",
    badgeText: "NOW HIRING",
  },
  {
    id: "charity-websites",
    tag: "Community",
    dotColor: "#57AEFF",
    date: "Community Impact",
    title: "13 websites donated to local charities",
    image: "/breakthrough/images/community-charity-websites.webp",
    href: "#about",
  },
  {
    id: "meals-served",
    tag: "Community",
    dotColor: "#57AEFF",
    date: "Community Impact",
    title: "4,000+ meals made and served to people experiencing homelessness",
    image: "/breakthrough/images/community-meals.webp",
    href: "#about",
  },
  {
    id: "founded-2003",
    tag: "Studio",
    dotColor: "#F8CB47",
    date: "2003",
    title: "Where it all started — 20+ years of human-centered digital platforms",
    image: "/breakthrough/images/about-studio.webp",
    href: "#about",
  },
];

export const CLOSING_CTA = {
  paragraph:
    "Tell us where you are and where you want to go. We'll come back with a clear plan and an estimate for your project.",
  primaryButton: "Set up a discovery meeting",
  secondaryButton: "Call (315) 233-9283",
  headline: "It's time for a Breakthrough.",
};

export const FOOTER_COLUMNS = {
  services: [
    "Web Design",
    "Web Strategy",
    "AIO / SEO",
    "Enterprise Ecommerce",
    "Lead Generation",
    "Content Strategy",
    "Branding & Style Guides",
    "CRM Integration",
  ],
  company: [
    { label: "Our Work", href: "#cases" },
    { label: "About Us", href: "#about" },
    { label: "Careers", href: "#insights" },
    { label: "Insights", href: "#insights" },
    { label: "Contact", href: "#contact" },
  ],
  industries: [
    "Healthcare",
    "Manufacturers & Retail",
    "Non-Profits",
    "Commercial Real Estate",
    "Financial Advisors",
    "Insurance & Law Firms",
    "TV, Radio & Podcasts",
    "Environmental & Home Services",
    "Food",
    "Utilities",
  ],
};

export const FEATURED_MEDIA_LOGOS: MediaLogo[] = [
  { name: "Fox News", src: "/breakthrough/logos/media/fox.webp" },
  { name: "The New York Times", src: "/breakthrough/logos/media/nytimes.webp" },
  { name: "CNBC", src: "/breakthrough/logos/media/cnbc.webp" },
  { name: "ABC", src: "/breakthrough/logos/media/abc.webp" },
  { name: "Forbes", src: "/breakthrough/logos/media/forbes.webp" },
  { name: "PBS", src: "/breakthrough/logos/media/pbs.webp" },
];
