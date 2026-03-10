export interface BlogPost {
  slug: string;
  title: string;
  excerpt: string;
  category: string;
  author: string;
  authorRole: string;
  date: string;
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
}

export const blogPosts: BlogPost[] = [
  {
    slug: 'brand-clarity-growth-lever',
    title: 'Why Brand Clarity Is the Most Underrated Growth Lever',
    excerpt: "Most companies invest in marketing before establishing a clear brand foundation. Here's why that's costly — and how to fix it.",
    category: 'Brand Strategy',
    author: 'Elara West',
    authorRole: 'Founder & CEO',
    date: 'March 5, 2025',
    readTime: '8 min read',
    image: {
      src: 'https://images.unsplash.com/photo-1552664730-d307ca884978?auto=format&fit=crop&w=1200&q=80',
      alt: 'Brand strategy workshop with a business team reviewing presentation boards',
    },
    featured: true,
    content: [
      {
        heading: 'The Problem With Putting Marketing Before Brand',
        body: 'There is a pattern we see repeatedly with growing businesses. They come to us having spent significant budget on advertising, content, and campaigns — and yet the results are inconsistent, often disappointing. The problem is rarely execution. It\'s foundation.\n\nA brand without clarity is like a building without a blueprint. You can construct walls, but they won\'t hold together. Marketing amplifies what already exists — and if what exists is unclear, marketing simply amplifies the confusion.',
      },
      {
        heading: 'What Brand Clarity Actually Means',
        body: 'Brand clarity is the ability to answer three questions without hesitation: Who are you? Who do you serve? Why does it matter? When a company can answer these with genuine conviction, everything else — the visuals, the messaging, the product decisions — flows naturally from that core.\n\nWe have worked with companies of all sizes, and the pattern holds: those with brand clarity outperform their peers consistently, often with less marketing spend.',
      },
      {
        heading: 'How to Build It',
        body: 'Brand clarity begins with honest, often uncomfortable questions. What do you believe that your competitors don\'t? Who specifically are you trying to reach? What would your customers lose if you disappeared tomorrow?\n\nThese answers form the bedrock of your brand strategy. From there, everything — your visual identity, your website copy, your product naming — should reflect and reinforce that foundation.',
      },
    ],
  },
  {
    slug: 'hidden-language-of-color',
    title: 'The Hidden Language of Color in Brand Identity',
    excerpt: 'How strategic color choices communicate brand personality before a single word is read.',
    category: 'Design',
    author: 'Marcus Reid',
    authorRole: 'Creative Director',
    date: 'February 22, 2025',
    readTime: '6 min read',
    image: {
      src: 'https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&w=1200&q=80',
      alt: 'Design workspace with color swatches, branding samples, and creative tools',
    },
    content: [
      {
        heading: 'Color Is a Language',
        body: 'Every color carries psychological weight. Blue signals trust and reliability. Red commands urgency and passion. Green evokes growth and sustainability. Before a user reads a word, their brain has already formed an emotional impression based entirely on color.\n\nThis is why color strategy is one of the highest-leverage decisions in brand identity — and one of the most misunderstood.',
      },
      {
        heading: 'Common Mistakes Brands Make',
        body: 'The most frequent mistake is choosing colors based on personal preference rather than strategic intent. A founder who loves green doesn\'t mean their fintech company should use green. Another common error is using too many colors, which dilutes brand recognition and makes the identity feel inconsistent.\n\nThe most iconic brands use one or two colors with absolute discipline and consistency.',
      },
    ],
  },
  {
    slug: 'brand-equity-metrics',
    title: 'Measuring What Matters: Brand Equity Metrics',
    excerpt: 'Moving beyond vanity metrics to track brand health and long-term equity.',
    category: 'Marketing',
    author: 'Priya Sharma',
    authorRole: 'Head of Strategy',
    date: 'February 14, 2025',
    readTime: '7 min read',
    image: {
      src: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=1200&q=80',
      alt: 'Analytics dashboard and business performance charts on a laptop screen',
    },
    content: [
      {
        heading: 'Why Vanity Metrics Mislead',
        body: 'Follower counts, impressions, and page views feel satisfying to report but reveal little about brand strength. A million impressions from the wrong audience builds neither equity nor revenue.\n\nBrand equity — the premium people are willing to pay for your brand versus a generic alternative — is the metric that actually predicts long-term business value.',
      },
    ],
  },
  {
    slug: 'lessons-from-fast-growing-clients',
    title: 'Five Lessons from Our Fastest-Growing Clients',
    excerpt: "What separates high-growth companies from the rest — a pattern we keep seeing.",
    category: 'Growth',
    author: 'Elara West',
    authorRole: 'Founder & CEO',
    date: 'January 30, 2025',
    readTime: '5 min read',
    image: {
      src: 'https://images.unsplash.com/photo-1521737604893-d14cc237f11d?auto=format&fit=crop&w=1200&q=80',
      alt: 'High-growth business team collaborating during a strategy meeting',
    },
    content: [
      {
        heading: 'Pattern Recognition Across 150+ Projects',
        body: 'After working with over 150 companies across a dozen industries, certain patterns emerge when we look at the outliers — the companies that grow 10× while their peers grow 1.5×. These aren\'t random. They share a cluster of behaviors and beliefs that others can learn from.',
      },
    ],
  },
  {
    slug: 'crafting-brand-voice',
    title: 'Crafting a Brand Voice That Connects Deeply',
    excerpt: 'Tone of voice is your brand\'s personality in text. Define it with precision.',
    category: 'Brand Strategy',
    author: 'Marcus Reid',
    authorRole: 'Creative Director',
    date: 'January 15, 2025',
    readTime: '6 min read',
    image: {
      src: 'https://images.unsplash.com/photo-1455390582262-044cdead277a?auto=format&fit=crop&w=1200&q=80',
      alt: 'Editorial writing desk with notebook, keyboard, and studio notes',
    },
  },
  {
    slug: 'web-design-trends-2025',
    title: 'Web Design Trends Redefining 2025',
    excerpt: 'From editorial layouts to kinetic typography — the trends shaping the web this year.',
    category: 'Design',
    author: 'Leo Nakamura',
    authorRole: 'Lead Developer',
    date: 'January 8, 2025',
    readTime: '5 min read',
    image: {
      src: 'https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&w=1200&q=80',
      alt: 'Modern web design and development workstation with multiple screens',
    },
  },
];
