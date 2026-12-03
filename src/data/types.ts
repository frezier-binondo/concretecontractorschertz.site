import type { InlineSegment } from "@/components/CallToAction";

export interface ContentSection {
  heading: string;
  image?: string;
  imageAlt?: string;
  paragraphs: InlineSegment[][];
}

export interface ServiceItem {
  slug: string;
  name: string;
  shortTag: string;
  category: "Residential" | "Decorative" | "Structural" | "Repair" | "Commercial";
  metaTitle: string;
  metaDescription: string;
  h1: string;
  heroSummary: string;
  heroImage: string;
  heroImageAlt: string;
  secondaryImage: string;
  secondaryImageAlt: string;
  problemHeadline: string;
  problemSummary: string;
  whenToCall: string[];
  callerChecklist: string[];
  specs: { label: string; value: string }[];
  sections: ContentSection[];
  relatedServiceSlugs: string[];
  externalAuthority: {
    label: string;
    href: string;
  };
}

export interface LocationItem {
  slug: string;
  city: string;
  state: string;
  zipCodes: string;
  county: string;
  distanceFromSchertz: string;
  metaTitle: string;
  metaDescription: string;
  h1: string;
  heroSummary: string;
  heroImage: string;
  heroImageAlt: string;
  secondaryImage: string;
  secondaryImageAlt: string;
  neighborhoods: string[];
  localHighlights: { label: string; value: string }[];
  whenToCall: string[];
  callerChecklist: string[];
  sections: ContentSection[];
  nearbyLocationSlugs: string[];
  externalAuthority: {
    label: string;
    href: string;
  };
}

export interface BlogPost {
  slug: string;
  title: string;
  metaTitle: string;
  metaDescription: string;
  category: string;
  publishedDate: string;
  readTime: string;
  excerpt: string;
  heroImage: string;
  heroImageAlt: string;
  secondaryImage: string;
  secondaryImageAlt: string;
  whenToCall: string[];
  callerChecklist: string[];
  sections: ContentSection[];
  externalAuthority: {
    label: string;
    href: string;
  };
}
