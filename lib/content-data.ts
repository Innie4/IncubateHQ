// Content management data structure
export interface PressRelease {
  id: string
  title: string
  slug: string
  excerpt: string
  content: string
  publishedDate: string
  author: string
  category: 'announcement' | 'funding' | 'partnership' | 'milestone' | 'award'
  featured: boolean
  image?: string
  tags: string[]
}

export interface BlogPost {
  id: string
  title: string
  slug: string
  excerpt: string
  content: string
  publishedDate: string
  author: {
    name: string
    role: string
    image?: string
  }
  category: 'industry-analysis' | 'thought-leadership' | 'company-update' | 'insights'
  featured: boolean
  image?: string
  tags: string[]
  readTime: number
}

export interface MediaCoverage {
  id: string
  title: string
  source: string
  url: string
  publishedDate: string
  type: 'article' | 'video' | 'podcast' | 'interview'
  company?: string
  image?: string
  excerpt: string
}

export interface Event {
  id: string
  title: string
  description: string
  startDate: string
  endDate: string
  location: string
  type: 'conference' | 'webinar' | 'networking' | 'workshop'
  status: 'upcoming' | 'past' | 'cancelled'
  registrationUrl?: string
  image?: string
}

export const pressReleases: PressRelease[] = [
  {
    id: '1',
    title: 'IncubateHQ Portfolio Reaches $1.6B Combined Valuation',
    slug: 'portfolio-reaches-1-6b-valuation',
    excerpt: 'IncubateHQ announces milestone achievement as portfolio companies reach combined valuation of $1.6 billion.',
    content: 'Full press release content...',
    publishedDate: '2024-12-20',
    author: 'IncubateHQ Communications',
    category: 'milestone',
    featured: true,
    tags: ['valuation', 'milestone', 'portfolio'],
  },
  {
    id: '2',
    title: 'Slate Completes $50M Series B Funding Round',
    slug: 'slate-series-b-funding',
    excerpt: 'Slate secures $50 million in Series B funding led by top-tier venture capital firms.',
    content: 'Full press release content...',
    publishedDate: '2024-12-15',
    author: 'IncubateHQ Communications',
    category: 'funding',
    featured: true,
    tags: ['funding', 'slate', 'series-b'],
  },
  {
    id: '3',
    title: 'Indexed Partners with Major Financial Institution',
    slug: 'indexed-partnership',
    excerpt: 'Indexed announces strategic partnership with leading financial institution to expand market reach.',
    content: 'Full press release content...',
    publishedDate: '2024-12-10',
    author: 'IncubateHQ Communications',
    category: 'partnership',
    featured: false,
    tags: ['partnership', 'indexed', 'finance'],
  },
]

export const blogPosts: BlogPost[] = [
  {
    id: '1',
    title: 'The Future of Enterprise Software: Trends and Predictions',
    slug: 'future-enterprise-software-trends',
    excerpt: 'Exploring the evolving landscape of enterprise software and key trends shaping the industry.',
    content: 'Full blog post content...',
    publishedDate: '2024-12-18',
    author: {
      name: 'Sarah Chen',
      role: 'CEO, Slate',
      image: '/placeholder-user.jpg',
    },
    category: 'thought-leadership',
    featured: true,
    tags: ['enterprise', 'software', 'trends'],
    readTime: 8,
  },
  {
    id: '2',
    title: 'Healthcare Technology: Transforming Patient Outcomes',
    slug: 'healthcare-technology-transformation',
    excerpt: 'How innovative healthcare technology is improving patient care and outcomes.',
    content: 'Full blog post content...',
    publishedDate: '2024-12-12',
    author: {
      name: 'Dr. Amanda Foster',
      role: 'CEO, Resconate',
      image: '/placeholder-user.jpg',
    },
    category: 'industry-analysis',
    featured: true,
    tags: ['healthcare', 'technology', 'innovation'],
    readTime: 6,
  },
  {
    id: '3',
    title: 'Building a Diverse Portfolio: Lessons Learned',
    slug: 'building-diverse-portfolio',
    excerpt: 'Insights on managing a diverse portfolio across multiple industries.',
    content: 'Full blog post content...',
    publishedDate: '2024-12-05',
    author: {
      name: 'Executive Team',
      role: 'IncubateHQ',
      image: '/placeholder-user.jpg',
    },
    category: 'insights',
    featured: false,
    tags: ['portfolio', 'strategy', 'diversity'],
    readTime: 10,
  },
]

export const mediaCoverage: MediaCoverage[] = [
  {
    id: '1',
    title: 'IncubateHQ Featured in TechCrunch',
    source: 'TechCrunch',
    url: 'https://techcrunch.com/example',
    publishedDate: '2024-12-19',
    type: 'article',
    company: 'IncubateHQ',
    excerpt: 'Coverage of IncubateHQ\'s portfolio growth and strategic vision.',
  },
  {
    id: '2',
    title: 'Slate CEO Interview on Enterprise Software',
    source: 'Forbes',
    url: 'https://forbes.com/example',
    publishedDate: '2024-12-14',
    type: 'interview',
    company: 'Slate',
    excerpt: 'Exclusive interview with Slate CEO on the future of enterprise software.',
  },
  {
    id: '3',
    title: 'Indexed Featured in Financial Times',
    source: 'Financial Times',
    url: 'https://ft.com/example',
    publishedDate: '2024-12-08',
    type: 'article',
    company: 'Indexed',
    excerpt: 'Financial Times coverage of Indexed\'s innovative financial analytics platform.',
  },
]

export const events: Event[] = [
  {
    id: '1',
    title: 'Tech Innovation Summit 2025',
    description: 'Annual technology innovation conference featuring portfolio companies.',
    startDate: '2025-03-15',
    endDate: '2025-03-17',
    location: 'San Francisco, CA',
    type: 'conference',
    status: 'upcoming',
    registrationUrl: 'https://example.com/register',
  },
  {
    id: '2',
    title: 'Healthcare Tech Webinar Series',
    description: 'Monthly webinar series on healthcare technology trends.',
    startDate: '2025-01-20',
    endDate: '2025-01-20',
    location: 'Online',
    type: 'webinar',
    status: 'upcoming',
    registrationUrl: 'https://example.com/webinar',
  },
  {
    id: '3',
    title: 'Portfolio Company Showcase',
    description: 'Showcasing innovations from across the IncubateHQ portfolio.',
    startDate: '2024-11-10',
    endDate: '2024-11-10',
    location: 'New York, NY',
    type: 'networking',
    status: 'past',
  },
]

// Helper functions
export function getPressReleaseBySlug(slug: string): PressRelease | undefined {
  return pressReleases.find((pr) => pr.slug === slug)
}

export function getBlogPostBySlug(slug: string): BlogPost | undefined {
  return blogPosts.find((post) => post.slug === slug)
}

export function getUpcomingEvents(): Event[] {
  return events.filter((e) => e.status === 'upcoming')
}

export function getFeaturedContent() {
  return {
    pressReleases: pressReleases.filter((pr) => pr.featured),
    blogPosts: blogPosts.filter((post) => post.featured),
  }
}

