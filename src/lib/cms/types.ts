import type { CombinedPageData } from 'studiocms:sdk/types';

export interface BlogPost {
  slug: string;
  title: string;
  excerpt: string;
  category: string;
  author: string;
  authorRole: string;
  authorImage?: string;
  authorBio?: string;
  date: string;
  sortDate: string;
  readTime: string;
  image: {
    src: string;
    alt: string;
  };
  featured?: boolean;
  content?: {
    heading: string;
    body: string;
  }[];
  pageData?: CombinedPageData;
}

export interface CaseStudy {
  slug: string;
  client: string;
  title: string;
  tagline: string;
  excerpt: string;
  industry: string;
  services: string[];
  timeline: string;
  image: {
    src: string;
    alt: string;
  };
  featured?: boolean;
  stats: { value: string; label: string }[];
  overview?: { label: string; value: string }[];
  challenge?: string;
  challengePoints?: string[];
  solution?: string;
  solutionItems?: { icon: string; title: string; desc: string }[];
  results?: { num: string; desc: string }[];
  nextSlug?: string;
  nextTitle?: string;
  sortDate: string;
  pageData?: CombinedPageData;
}
