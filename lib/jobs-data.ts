// Careers and jobs data structure
export interface Job {
  id: string
  title: string
  company: string
  companySlug: string
  location: string
  type: 'full-time' | 'part-time' | 'contract' | 'internship'
  department: string
  description: string
  requirements: string[]
  postedDate: string
  featured: boolean
  remote: boolean
  salary?: {
    min: number
    max: number
    currency: string
  }
}

export interface EmployeeTestimonial {
  id: string
  name: string
  role: string
  company: string
  image?: string
  quote: string
  yearsAtCompany: number
}

export interface CultureValue {
  id: string
  title: string
  description: string
  icon: string
}

export const jobs: Job[] = [
  {
    id: '1',
    title: 'Senior Software Engineer',
    company: 'Slate',
    companySlug: 'slate',
    location: 'San Francisco, CA',
    type: 'full-time',
    department: 'Engineering',
    description: 'Join our engineering team to build scalable enterprise software solutions.',
    requirements: [
      '5+ years of software development experience',
      'Strong proficiency in React and TypeScript',
      'Experience with distributed systems',
      'Excellent problem-solving skills',
    ],
    postedDate: '2024-12-15',
    featured: true,
    remote: true,
    salary: {
      min: 150000,
      max: 200000,
      currency: 'USD',
    },
  },
  {
    id: '2',
    title: 'Product Designer',
    company: 'Hooti',
    companySlug: 'hooti',
    location: 'New York, NY',
    type: 'full-time',
    department: 'Design',
    description: 'Design next-generation consumer experiences for our platform.',
    requirements: [
      '3+ years of product design experience',
      'Portfolio demonstrating UX/UI skills',
      'Experience with design systems',
      'Strong collaboration skills',
    ],
    postedDate: '2024-12-18',
    featured: true,
    remote: false,
  },
  {
    id: '3',
    title: 'Data Scientist',
    company: 'Indexed',
    companySlug: 'indexed',
    location: 'Chicago, IL',
    type: 'full-time',
    department: 'Data Science',
    description: 'Develop machine learning models for financial analytics.',
    requirements: [
      'PhD or Master\'s in Data Science or related field',
      'Experience with financial data',
      'Proficiency in Python and ML frameworks',
      'Strong statistical background',
    ],
    postedDate: '2024-12-20',
    featured: false,
    remote: true,
    salary: {
      min: 140000,
      max: 180000,
      currency: 'USD',
    },
  },
  {
    id: '4',
    title: 'Healthcare Technology Specialist',
    company: 'Resconate',
    companySlug: 'resconate',
    location: 'Boston, MA',
    type: 'full-time',
    department: 'Product',
    description: 'Work on innovative healthcare technology solutions.',
    requirements: [
      'Experience in healthcare technology',
      'Understanding of HIPAA compliance',
      'Strong product management skills',
      'Healthcare industry background preferred',
    ],
    postedDate: '2024-12-12',
    featured: false,
    remote: false,
  },
]

export const testimonials: EmployeeTestimonial[] = [
  {
    id: '1',
    name: 'Sarah Chen',
    role: 'Senior Engineer',
    company: 'Slate',
    quote: 'Working at Slate has been an incredible journey. The culture of innovation and collaboration has helped me grow both personally and professionally.',
    yearsAtCompany: 3,
  },
  {
    id: '2',
    name: 'Michael Rodriguez',
    role: 'Product Manager',
    company: 'Hooti',
    quote: 'The opportunity to work on cutting-edge consumer technology and see our impact on millions of users is truly rewarding.',
    yearsAtCompany: 2,
  },
  {
    id: '3',
    name: 'Dr. Lisa Park',
    role: 'Data Scientist',
    company: 'Indexed',
    quote: 'Indexed provides the perfect environment for data scientists to work on challenging problems with real-world impact in finance.',
    yearsAtCompany: 4,
  },
]

export const cultureValues: CultureValue[] = [
  {
    id: '1',
    title: 'Innovation First',
    description: 'We encourage bold ideas and creative problem-solving across all teams.',
    icon: '💡',
  },
  {
    id: '2',
    title: 'Collaboration',
    description: 'Cross-functional teamwork and knowledge sharing drive our success.',
    icon: '🤝',
  },
  {
    id: '3',
    title: 'Growth Mindset',
    description: 'Continuous learning and professional development are core to our culture.',
    icon: '📈',
  },
  {
    id: '4',
    title: 'Work-Life Balance',
    description: 'We support flexible work arrangements and prioritize employee well-being.',
    icon: '⚖️',
  },
]

// Helper functions
export function getJobsByCompany(companySlug: string): Job[] {
  return jobs.filter((job) => job.companySlug === companySlug)
}

export function getFeaturedJobs(): Job[] {
  return jobs.filter((job) => job.featured)
}

export function searchJobs(query: string): Job[] {
  const lowerQuery = query.toLowerCase()
  return jobs.filter(
    (job) =>
      job.title.toLowerCase().includes(lowerQuery) ||
      job.company.toLowerCase().includes(lowerQuery) ||
      job.department.toLowerCase().includes(lowerQuery) ||
      job.location.toLowerCase().includes(lowerQuery)
  )
}

