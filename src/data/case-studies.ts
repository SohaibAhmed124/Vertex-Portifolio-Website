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
}

export const caseStudies: CaseStudy[] = [
  {
    slug: 'nexora-brand-transformation',
    client: 'Nexora',
    title: 'Nexora — Full Brand Transformation',
    tagline: 'How a struggling fintech startup became an enterprise-ready brand in six months.',
    excerpt: 'A complete strategic and visual reinvention that repositioned a fintech startup as an industry leader.',
    industry: 'Fintech / B2B',
    services: ['Brand Strategy', 'Visual Identity', 'Digital Design'],
    timeline: '6 Months',
    image: {
      src: 'https://images.unsplash.com/photo-1516321165247-4aa89a48be28?auto=format&fit=crop&w=1400&q=80',
      alt: 'Fintech strategy team reviewing a digital product interface in a meeting room',
    },
    featured: true,
    stats: [
      { value: '240%', label: 'Revenue increase' },
      { value: '3×',   label: 'Enterprise clients' },
      { value: '6mo',  label: 'Timeline' },
    ],
    overview: [
      { label: 'Client',   value: 'Nexora' },
      { label: 'Industry', value: 'Fintech / B2B' },
      { label: 'Timeline', value: '6 Months' },
      { label: 'Services', value: 'Brand, Design, Strategy' },
    ],
    challenge: 'Nexora had built impressive technology, but their brand told a different story. Their visual identity looked amateurish, their messaging was unclear, and enterprise prospects weren\'t taking them seriously — despite having a genuinely superior product. They had 90 days of runway and needed to close enterprise deals. The brand was getting in the way.',
    challengePoints: [
      'Brand perceived as early-stage and consumer-focused',
      'No clear differentiation from competitors',
      'Website and sales deck not converting enterprise leads',
      'Internal team lacked brand confidence and consistency',
    ],
    solution: 'We began with a three-week discovery sprint — competitor analysis, stakeholder interviews, and customer research. What emerged was a clear strategic position: Nexora wasn\'t just a fintech tool, it was the infrastructure layer for financial teams who needed to move faster without adding risk.',
    solutionItems: [
      { icon: 'brand-strategy', title: 'Brand Strategy',    desc: 'New positioning, messaging hierarchy, and brand architecture.' },
      { icon: 'visual-identity', title: 'Visual Identity',   desc: 'Complete rebrand including logo, type system, and design language.' },
      { icon: 'digital-presence', title: 'Digital Presence',  desc: 'New website, sales deck, and onboarding materials.' },
    ],
    results: [
      { num: '240%', desc: 'Revenue growth in 12 months post-launch' },
      { num: '3×',   desc: 'Enterprise deal closures within 6 months' },
      { num: '68%',  desc: 'Increase in inbound lead quality' },
    ],
    nextSlug: 'luminary-platform-launch',
    nextTitle: 'Luminary Platform Launch',
  },
  {
    slug: 'luminary-platform-launch',
    client: 'Luminary',
    title: 'Luminary — E-commerce Platform Launch',
    tagline: 'Designing and launching a premium digital experience for a sustainable luxury brand.',
    excerpt: 'Premium e-commerce experience for a sustainable luxury brand entering the digital market.',
    industry: 'E-commerce / Luxury',
    services: ['Digital Design', 'UX Strategy', 'Growth Marketing'],
    timeline: '4 Months',
    image: {
      src: 'https://images.unsplash.com/photo-1523381210434-271e8be1f52b?auto=format&fit=crop&w=1400&q=80',
      alt: 'Luxury retail storefront with refined product styling and premium merchandising',
    },
    stats: [
      { value: '180%', label: 'Traffic increase' },
      { value: '4.2×', label: 'Conversion uplift' },
      { value: '4mo',  label: 'Timeline' },
    ],
    overview: [
      { label: 'Client',   value: 'Luminary' },
      { label: 'Industry', value: 'E-commerce / Luxury' },
      { label: 'Timeline', value: '4 Months' },
      { label: 'Services', value: 'Digital, UX, Marketing' },
    ],
    challenge: 'A premium sustainable fashion brand entering direct-to-consumer digital for the first time. Their offline brand equity was strong, but translating that into a digital experience that felt equally luxurious and trustworthy was a significant challenge.',
    challengePoints: [
      'No existing digital presence or e-commerce infrastructure',
      'Brand perceived as premium but website needed to match',
      'Competitive luxury e-commerce landscape with high expectations',
      'Need to communicate sustainability credentials without greenwashing',
    ],
    solution: 'We designed a digital experience that mirrored the brand\'s physical store: curated, calm, and premium. Every micro-interaction was designed to evoke luxury while maintaining performance.',
    solutionItems: [
      { icon: 'ux-design', title: 'UX Design',        desc: 'Editorial-style layouts with rich product storytelling.' },
      { icon: 'commerce-strategy', title: 'Commerce Strategy', desc: 'Frictionless checkout with premium feel.' },
      { icon: 'launch-campaign', title: 'Launch Campaign',   desc: 'Multi-channel launch strategy driving qualified traffic.' },
    ],
    results: [
      { num: '180%', desc: 'Organic traffic growth within 3 months' },
      { num: '4.2×', desc: 'Conversion rate vs industry benchmark' },
      { num: '£2.1M', desc: 'Revenue in first 6 months of operation' },
    ],
    nextSlug: 'strata-go-to-market',
    nextTitle: 'Strata GTM Strategy',
  },
  {
    slug: 'strata-go-to-market',
    client: 'Strata',
    title: 'Strata — Go-to-Market Strategy',
    tagline: 'Comprehensive GTM strategy for a B2B SaaS company entering a competitive landscape.',
    excerpt: 'Strategic market entry and positioning that achieved 95% client retention in year one.',
    industry: 'B2B SaaS',
    services: ['Market Research', 'Growth Strategy', 'Content Strategy'],
    timeline: '3 Months',
    image: {
      src: 'https://images.unsplash.com/photo-1552664730-1f0c0cfec1b6?auto=format&fit=crop&w=1400&q=80',
      alt: 'B2B SaaS leadership team planning go-to-market strategy around a conference table',
    },
    stats: [
      { value: '95%',  label: 'Client retention' },
      { value: '40+',  label: 'Enterprise clients' },
      { value: '3mo',  label: 'Timeline' },
    ],
    overview: [
      { label: 'Client',   value: 'Strata' },
      { label: 'Industry', value: 'B2B SaaS' },
      { label: 'Timeline', value: '3 Months' },
      { label: 'Services', value: 'Research, Strategy, Content' },
    ],
    challenge: 'Entering a market with well-funded incumbents with a new approach to workflow management. The product was genuinely differentiated, but communicating that differentiation clearly to a skeptical enterprise buyer was the core challenge.',
    challengePoints: [
      'Highly competitive market with entrenched players',
      'Complex product requiring simplified messaging',
      'Long enterprise sales cycles needing content support',
      'Limited marketing budget requiring high-efficiency channels',
    ],
    solution: 'We developed a niche-first GTM strategy, identifying three high-value verticals where Strata had a clear advantage and crafting targeted messaging for each.',
    solutionItems: [
      { icon: 'market-research', title: 'Market Research',  desc: 'ICP definition, competitive positioning, and opportunity sizing.' },
      { icon: 'gtm-playbook', title: 'GTM Playbook',     desc: 'Channel strategy, messaging frameworks, and sales enablement.' },
      { icon: 'content-engine', title: 'Content Engine',   desc: 'Thought leadership content establishing authority in key verticals.' },
    ],
    results: [
      { num: '95%',  desc: 'Customer retention in year one' },
      { num: '40+',  desc: 'Enterprise clients within 12 months' },
      { num: '320%', desc: 'ROI on marketing spend in year one' },
    ],
    nextSlug: 'nexora-brand-transformation',
    nextTitle: 'Nexora Brand Transformation',
  },
];
