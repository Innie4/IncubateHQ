// Portfolio company onboarding data structure
export interface OnboardingStep {
  id: string
  title: string
  description: string
  category: 'data' | 'compliance' | 'integration' | 'profile' | 'review'
  status: 'pending' | 'in-progress' | 'completed' | 'blocked'
  required: boolean
  estimatedTime: string
  dependencies?: string[]
  checklist?: string[]
}

export interface OnboardingTemplate {
  id: string
  name: string
  description: string
  industry: string
  steps: OnboardingStep[]
}

export interface ComplianceItem {
  id: string
  title: string
  description: string
  category: 'legal' | 'financial' | 'operational' | 'technical'
  required: boolean
  status: 'pending' | 'completed' | 'verified'
  dueDate?: string
  documents?: string[]
}

export const defaultOnboardingSteps: OnboardingStep[] = [
  {
    id: '1',
    title: 'Company Information Collection',
    description: 'Gather basic company information and documentation',
    category: 'data',
    status: 'pending',
    required: true,
    estimatedTime: '2 hours',
    checklist: [
      'Company name and legal entity information',
      'Business registration documents',
      'Tax identification numbers',
      'Organizational structure',
      'Key personnel information',
    ],
  },
  {
    id: '2',
    title: 'Financial Data Integration',
    description: 'Connect financial systems and import historical data',
    category: 'integration',
    status: 'pending',
    required: true,
    estimatedTime: '4 hours',
    dependencies: ['1'],
    checklist: [
      'Connect accounting system (QuickBooks/NetSuite)',
      'Import financial statements',
      'Set up chart of accounts mapping',
      'Configure reporting templates',
      'Validate data accuracy',
    ],
  },
  {
    id: '3',
    title: 'Compliance Documentation',
    description: 'Complete required compliance and legal documentation',
    category: 'compliance',
    status: 'pending',
    required: true,
    estimatedTime: '6 hours',
    dependencies: ['1'],
    checklist: [
      'Legal entity verification',
      'Regulatory compliance check',
      'Insurance documentation',
      'Data privacy compliance (GDPR/CCPA)',
      'Industry-specific certifications',
    ],
  },
  {
    id: '4',
    title: 'Profile Generation',
    description: 'Automatically generate company profile from collected data',
    category: 'profile',
    status: 'pending',
    required: true,
    estimatedTime: '1 hour',
    dependencies: ['1', '2'],
    checklist: [
      'Generate company overview',
      'Create leadership team profiles',
      'Compile performance metrics',
      'Generate technology stack information',
      'Create market presence data',
    ],
  },
  {
    id: '5',
    title: 'System Integrations',
    description: 'Set up integrations with portfolio management systems',
    category: 'integration',
    status: 'pending',
    required: false,
    estimatedTime: '3 hours',
    dependencies: ['2'],
    checklist: [
      'CRM integration (Salesforce/HubSpot)',
      'Communication tools (Slack/Teams)',
      'Analytics platform connection',
      'Marketing automation setup',
      'Document management system',
    ],
  },
  {
    id: '6',
    title: 'Final Review & Approval',
    description: 'Review all collected data and approve onboarding',
    category: 'review',
    status: 'pending',
    required: true,
    estimatedTime: '2 hours',
    dependencies: ['1', '2', '3', '4'],
    checklist: [
      'Data accuracy verification',
      'Compliance confirmation',
      'Integration testing',
      'Profile review and approval',
      'Onboarding completion sign-off',
    ],
  },
]

export const complianceChecklist: ComplianceItem[] = [
  {
    id: 'legal-1',
    title: 'Corporate Entity Verification',
    description: 'Verify legal entity status and registration',
    category: 'legal',
    required: true,
    status: 'pending',
    documents: ['Certificate of Incorporation', 'Articles of Organization'],
  },
  {
    id: 'legal-2',
    title: 'Tax Compliance',
    description: 'Verify tax registration and compliance status',
    category: 'legal',
    required: true,
    status: 'pending',
    documents: ['Tax ID Certificate', 'Tax Returns'],
  },
  {
    id: 'financial-1',
    title: 'Financial Statements',
    description: 'Provide audited financial statements',
    category: 'financial',
    required: true,
    status: 'pending',
    documents: ['Balance Sheet', 'Income Statement', 'Cash Flow Statement'],
  },
  {
    id: 'financial-2',
    title: 'Bank Account Verification',
    description: 'Verify company bank accounts',
    category: 'financial',
    required: true,
    status: 'pending',
    documents: ['Bank Statements', 'Account Verification Letter'],
  },
  {
    id: 'operational-1',
    title: 'Insurance Coverage',
    description: 'Verify required insurance coverage',
    category: 'operational',
    required: true,
    status: 'pending',
    documents: ['General Liability', 'Professional Liability', 'Cyber Insurance'],
  },
  {
    id: 'technical-1',
    title: 'Data Security Assessment',
    description: 'Complete data security and privacy assessment',
    category: 'technical',
    required: true,
    status: 'pending',
    documents: ['Security Audit Report', 'Privacy Policy', 'Data Processing Agreement'],
  },
]

// Helper functions
export function getOnboardingProgress(steps: OnboardingStep[]): number {
  const completed = steps.filter((s) => s.status === 'completed').length
  return Math.round((completed / steps.length) * 100)
}

export function getNextStep(steps: OnboardingStep[]): OnboardingStep | null {
  return (
    steps.find(
      (step) =>
        step.status === 'pending' &&
        (!step.dependencies ||
          step.dependencies.every((dep) =>
            steps.find((s) => s.id === dep)?.status === 'completed'
          ))
    ) || null
  )
}

