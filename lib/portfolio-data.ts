// Portfolio company data structure with comprehensive information
export type IndustryVertical = 
  | 'Technology' 
  | 'Healthcare' 
  | 'Finance' 
  | 'Manufacturing' 
  | 'Consumer' 
  | 'Energy'

export type CompanyStage = 
  | 'Seed' 
  | 'Series A' 
  | 'Series B' 
  | 'Series C' 
  | 'Growth' 
  | 'Mature'

export interface PerformanceMetrics {
  revenue: number // in millions
  growthRate: number // percentage
  employees: number
  customers: number
  fundingRaised: number // in millions
  valuation: number // in millions
}

export interface LeadershipTeam {
  name: string
  role: string
  bio: string
  image?: string
}

export interface TechnologyStack {
  frontend: string[]
  backend: string[]
  infrastructure: string[]
  tools: string[]
}

export interface CustomerTestimonial {
  name: string
  company: string
  role: string
  quote: string
  image?: string
}

export interface PortfolioCompany {
  id: string
  name: string
  slug: string
  industry: IndustryVertical
  stage: CompanyStage
  description: string
  longDescription: string
  logo?: string
  website: string
  founded: string
  investmentDate: string
  location: {
    city: string
    state: string
    country: string
    coordinates?: {
      lat: number
      lng: number
    }
  }
  performance: PerformanceMetrics
  leadership: LeadershipTeam[]
  technology: TechnologyStack
  marketPresence: {
    regions: string[]
    marketShare?: number
    competitors: string[]
  }
  testimonials: CustomerTestimonial[]
  highlights: string[]
  challenges: string[]
  synergies: string[] // Cross-portfolio synergies
}

export const portfolioCompanies: PortfolioCompany[] = [
  {
    id: 'slate',
    name: 'Slate',
    slug: 'slate',
    industry: 'Technology',
    stage: 'Series B',
    description: 'Enterprise software solutions for data-driven organizations',
    longDescription: 'Slate is a leading provider of enterprise software solutions that empower data-driven organizations to make better decisions. Our platform integrates seamlessly with existing infrastructure, providing real-time analytics, predictive insights, and automated workflows that drive operational efficiency and competitive advantage.',
    logo: '/placeholder-logo.svg',
    website: 'https://slate.example.com',
    founded: '2018',
    investmentDate: '2020-03-15',
    location: {
      city: 'San Francisco',
      state: 'California',
      country: 'United States',
      coordinates: { lat: 37.7749, lng: -122.4194 }
    },
    performance: {
      revenue: 45.2,
      growthRate: 125,
      employees: 180,
      customers: 320,
      fundingRaised: 85,
      valuation: 450
    },
    leadership: [
      {
        name: 'Sarah Chen',
        role: 'CEO & Co-Founder',
        bio: 'Former VP of Engineering at Microsoft with 15+ years in enterprise software.',
        image: '/placeholder-user.jpg'
      },
      {
        name: 'Michael Rodriguez',
        role: 'CTO & Co-Founder',
        bio: 'Ex-Google engineer specializing in distributed systems and data infrastructure.',
        image: '/placeholder-user.jpg'
      }
    ],
    technology: {
      frontend: ['React', 'TypeScript', 'Next.js', 'Tailwind CSS'],
      backend: ['Node.js', 'Python', 'PostgreSQL', 'Redis'],
      infrastructure: ['AWS', 'Docker', 'Kubernetes', 'Terraform'],
      tools: ['GitHub Actions', 'Datadog', 'Sentry', 'Stripe']
    },
    marketPresence: {
      regions: ['North America', 'Europe', 'Asia-Pacific'],
      marketShare: 8.5,
      competitors: ['Salesforce', 'Tableau', 'Looker']
    },
    testimonials: [
      {
        name: 'David Kim',
        company: 'TechCorp Inc.',
        role: 'VP of Data Analytics',
        quote: 'Slate transformed how we analyze and act on our data. The ROI was evident within the first quarter.',
        image: '/placeholder-user.jpg'
      }
    ],
    highlights: [
      '150% YoY revenue growth',
      'Fortune 500 customer acquisition',
      'Industry-leading NPS score of 72',
      'ISO 27001 certified'
    ],
    challenges: [
      'Scaling infrastructure for enterprise clients',
      'Competing with established players',
      'Talent acquisition in competitive market'
    ],
    synergies: [
      'Shared data infrastructure with Indexed',
      'Cross-selling opportunities with Hooti',
      'Technology transfer from Resconate'
    ]
  },
  {
    id: 'hooti',
    name: 'Hooti',
    slug: 'hooti',
    industry: 'Consumer',
    stage: 'Series A',
    description: 'Next-generation consumer platform reimagining digital experiences',
    longDescription: 'Hooti is revolutionizing the consumer digital experience landscape with an innovative platform that combines social engagement, e-commerce, and content creation. Our AI-powered recommendation engine and seamless user interface have created a new category in consumer technology, driving unprecedented user engagement and retention.',
    logo: '/placeholder-logo.svg',
    website: 'https://hooti.example.com',
    founded: '2019',
    investmentDate: '2021-06-20',
    location: {
      city: 'New York',
      state: 'New York',
      country: 'United States',
      coordinates: { lat: 40.7128, lng: -74.0060 }
    },
    performance: {
      revenue: 28.5,
      growthRate: 210,
      employees: 95,
      customers: 125000,
      fundingRaised: 42,
      valuation: 280
    },
    leadership: [
      {
        name: 'Jessica Martinez',
        role: 'CEO & Founder',
        bio: 'Serial entrepreneur with 2 successful exits. Former product lead at Instagram.',
        image: '/placeholder-user.jpg'
      },
      {
        name: 'Alex Thompson',
        role: 'CPO',
        bio: 'Design expert with 10+ years at Apple and Airbnb, focused on user experience.',
        image: '/placeholder-user.jpg'
      }
    ],
    technology: {
      frontend: ['React Native', 'Swift', 'Kotlin', 'Flutter'],
      backend: ['Node.js', 'Go', 'MongoDB', 'Elasticsearch'],
      infrastructure: ['Google Cloud', 'Cloudflare', 'CDN'],
      tools: ['Firebase', 'Amplitude', 'Mixpanel', 'Stripe']
    },
    marketPresence: {
      regions: ['North America', 'Europe', 'Latin America'],
      competitors: ['TikTok', 'Instagram', 'Pinterest']
    },
    testimonials: [
      {
        name: 'Emily Johnson',
        company: 'Creative Agency',
        role: 'Content Creator',
        quote: 'Hooti has become my primary platform. The engagement and monetization features are unmatched.',
        image: '/placeholder-user.jpg'
      }
    ],
    highlights: [
      '2.5M+ active users',
      'Top 10 app in lifestyle category',
      'Viral growth through word-of-mouth',
      'Strong creator economy ecosystem'
    ],
    challenges: [
      'Content moderation at scale',
      'Monetization optimization',
      'International expansion'
    ],
    synergies: [
      'Consumer insights shared with portfolio',
      'Technology partnerships with Slate',
      'Marketing collaboration with Resconate'
    ]
  },
  {
    id: 'indexed',
    name: 'Indexed',
    slug: 'indexed',
    industry: 'Finance',
    stage: 'Series B',
    description: 'Financial analytics and indexing solutions for modern markets',
    longDescription: 'Indexed provides cutting-edge financial analytics and indexing solutions that empower institutional investors, wealth managers, and financial advisors to make data-driven investment decisions. Our proprietary algorithms and real-time market intelligence platform deliver actionable insights that drive superior returns.',
    logo: '/placeholder-logo.svg',
    website: 'https://indexed.example.com',
    founded: '2017',
    investmentDate: '2019-11-10',
    location: {
      city: 'Chicago',
      state: 'Illinois',
      country: 'United States',
      coordinates: { lat: 41.8781, lng: -87.6298 }
    },
    performance: {
      revenue: 62.8,
      growthRate: 95,
      employees: 220,
      customers: 450,
      fundingRaised: 120,
      valuation: 680
    },
    leadership: [
      {
        name: 'Robert Williams',
        role: 'CEO',
        bio: 'Former Managing Director at Goldman Sachs with 20+ years in quantitative finance.',
        image: '/placeholder-user.jpg'
      },
      {
        name: 'Dr. Lisa Park',
        role: 'Chief Data Scientist',
        bio: 'PhD in Financial Engineering from MIT. Expert in machine learning for finance.',
        image: '/placeholder-user.jpg'
      }
    ],
    technology: {
      frontend: ['React', 'TypeScript', 'D3.js', 'WebSocket'],
      backend: ['Python', 'Java', 'PostgreSQL', 'Apache Kafka'],
      infrastructure: ['AWS', 'Snowflake', 'Redis Cluster'],
      tools: ['Jupyter', 'TensorFlow', 'Airflow', 'Databricks']
    },
    marketPresence: {
      regions: ['North America', 'Europe', 'Asia'],
      marketShare: 12.3,
      competitors: ['Bloomberg', 'FactSet', 'Refinitiv']
    },
    testimonials: [
      {
        name: 'James Anderson',
        company: 'Global Asset Management',
        role: 'Portfolio Manager',
        quote: 'Indexed has become essential to our investment process. The insights are consistently ahead of the market.',
        image: '/placeholder-user.jpg'
      }
    ],
    highlights: [
      '$2B+ assets under management using platform',
      'Regulatory compliance (SEC, FINRA)',
      'Real-time market data processing',
      'Industry-leading accuracy metrics'
    ],
    challenges: [
      'Regulatory compliance complexity',
      'Data latency requirements',
      'Competing with Bloomberg terminals'
    ],
    synergies: [
      'Data sharing infrastructure with Slate',
      'Financial analytics for portfolio companies',
      'Cross-selling to enterprise clients'
    ]
  },
  {
    id: 'resconate',
    name: 'Resconate',
    slug: 'resconate',
    industry: 'Healthcare',
    stage: 'Series A',
    description: 'Healthcare technology empowering patient outcomes and wellness',
    longDescription: 'Resconate is transforming healthcare delivery through innovative technology solutions that improve patient outcomes, reduce costs, and enhance the provider experience. Our platform integrates electronic health records, telemedicine, and AI-powered diagnostics to create a comprehensive healthcare ecosystem that serves patients, providers, and payers.',
    logo: '/placeholder-logo.svg',
    website: 'https://resconate.example.com',
    founded: '2020',
    investmentDate: '2021-09-05',
    location: {
      city: 'Boston',
      state: 'Massachusetts',
      country: 'United States',
      coordinates: { lat: 42.3601, lng: -71.0589 }
    },
    performance: {
      revenue: 18.3,
      growthRate: 180,
      employees: 75,
      customers: 85,
      fundingRaised: 35,
      valuation: 195
    },
    leadership: [
      {
        name: 'Dr. Amanda Foster',
        role: 'CEO & Co-Founder',
        bio: 'MD from Harvard Medical School. Former Chief Medical Officer at major hospital system.',
        image: '/placeholder-user.jpg'
      },
      {
        name: 'Kevin Lee',
        role: 'CTO & Co-Founder',
        bio: 'Healthcare technology veteran with expertise in HIPAA compliance and medical device integration.',
        image: '/placeholder-user.jpg'
      }
    ],
    technology: {
      frontend: ['React', 'TypeScript', 'React Native'],
      backend: ['Python', 'Django', 'PostgreSQL', 'HL7 FHIR'],
      infrastructure: ['HIPAA-compliant AWS', 'Azure', 'Docker'],
      tools: ['Epic Integration', 'Cerner API', 'TensorFlow Medical']
    },
    marketPresence: {
      regions: ['North America'],
      competitors: ['Epic', 'Cerner', 'Athenahealth']
    },
    testimonials: [
      {
        name: 'Dr. Mark Stevens',
        company: 'Regional Medical Center',
        role: 'Chief Medical Officer',
        quote: 'Resconate has streamlined our operations and improved patient satisfaction scores by 40%.',
        image: '/placeholder-user.jpg'
      }
    ],
    highlights: [
      'HIPAA and HITECH compliant',
      '40% improvement in patient outcomes',
      'Integration with major EHR systems',
      'FDA clearance for diagnostic tools'
    ],
    challenges: [
      'Healthcare regulatory compliance',
      'EHR system integration complexity',
      'Long sales cycles in healthcare'
    ],
    synergies: [
      'Healthcare data insights for portfolio',
      'Technology transfer to other companies',
      'Shared compliance expertise'
    ]
  }
]

// Helper functions
export function getCompanyBySlug(slug: string): PortfolioCompany | undefined {
  return portfolioCompanies.find(company => company.slug === slug)
}

export function getCompaniesByIndustry(industry: IndustryVertical): PortfolioCompany[] {
  return portfolioCompanies.filter(company => company.industry === industry)
}

export function getCompaniesByStage(stage: CompanyStage): PortfolioCompany[] {
  return portfolioCompanies.filter(company => company.stage === stage)
}

export function getAllIndustries(): IndustryVertical[] {
  return Array.from(new Set(portfolioCompanies.map(c => c.industry))) as IndustryVertical[]
}

export function getAllStages(): CompanyStage[] {
  return Array.from(new Set(portfolioCompanies.map(c => c.stage))) as CompanyStage[]
}

