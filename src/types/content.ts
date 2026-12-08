export interface NavLinkItem {
  label: string;
  href: string;
  count?: number;
}

export interface ClientLogo {
  name: string;
  src: string;
  industry: string;
}

export interface MediaLogo {
  name: string;
  src: string;
}

export interface ShowcaseTile {
  id: string;
  client: string;
  category: string;
  metric: string;
  image: string;
  imagePosition?: string;
  bgTone: "dark" | "light" | "coral";
}

export interface CaseStudy {
  id: string;
  client: string;
  title: string;
  result: string;
  summary: string;
  category: string;
  image: string;
  imagePosition?: string;
}

export interface ServicePillar {
  id: "discover" | "build" | "grow";
  label: string;
  title: string;
  description: string;
  ctaLabel: string;
}

export interface TestimonialSlide {
  id: string;
  type: "testimonial" | "result";
  heading: string;
  body: string;
  authorName: string;
  authorRole: string;
  badge: string;
  avatar: string;
}

export interface InsightItem {
  id: string;
  tag: "Insights" | "Studio" | "Community";
  dotColor: string;
  date: string;
  title: string;
  image: string;
  href: string;
  badgeText?: string;
}

export interface TeamMember {
  name: string;
  role: string;
  avatar: string;
}
