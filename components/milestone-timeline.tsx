'use client'

import { Calendar, TrendingUp, Building2, Users, Award } from 'lucide-react'
import { Card, CardContent } from '@/components/ui/card'

interface Milestone {
  id: string
  date: string
  title: string
  description: string
  type: 'funding' | 'acquisition' | 'milestone' | 'award' | 'expansion'
  icon: typeof Calendar
}

const milestones: Milestone[] = [
  {
    id: '1',
    date: '2024-12',
    title: 'Portfolio Reaches $1.6B Valuation',
    description: 'Combined portfolio valuation reaches $1.6 billion milestone',
    type: 'milestone',
    icon: TrendingUp,
  },
  {
    id: '2',
    date: '2024-12',
    title: 'Slate Series B Funding',
    description: 'Slate completes $50M Series B funding round',
    type: 'funding',
    icon: TrendingUp,
  },
  {
    id: '3',
    date: '2024-11',
    title: 'Indexed Partnership',
    description: 'Strategic partnership with major financial institution',
    type: 'acquisition',
    icon: Building2,
  },
  {
    id: '4',
    date: '2024-10',
    title: 'Hooti User Milestone',
    description: 'Hooti reaches 3M active users',
    type: 'milestone',
    icon: Users,
  },
  {
    id: '5',
    date: '2024-09',
    title: 'Industry Recognition',
    description: 'IncubateHQ recognized as top portfolio company',
    type: 'award',
    icon: Award,
  },
  {
    id: '6',
    date: '2024-08',
    title: 'Resconate Expansion',
    description: 'Resconate expands to 5 new markets',
    type: 'expansion',
    icon: Building2,
  },
]

const getTypeColor = (type: string) => {
  const colors: Record<string, string> = {
    funding: '#088395',
    acquisition: '#05BFDB',
    milestone: '#F4A261',
    award: '#E76F51',
    expansion: '#7CB342',
  }
  return colors[type] || '#64748B'
}

export function MilestoneTimeline() {
  return (
    <div className="relative">
      {/* Timeline Line */}
      <div className="absolute left-8 top-0 bottom-0 w-0.5 bg-gradient-to-b from-[#088395] via-[#05BFDB] to-[#F4A261] opacity-30"></div>

      <div className="space-y-8">
        {milestones.map((milestone, index) => {
          const Icon = milestone.icon
          const color = getTypeColor(milestone.type)

          return (
            <div key={milestone.id} className="relative flex items-start gap-6">
              {/* Timeline Dot */}
              <div
                className="relative z-10 flex-shrink-0 w-16 h-16 rounded-full bg-white border-4 flex items-center justify-center shadow-warm-lg"
                style={{ borderColor: color }}
              >
                <Icon className="w-6 h-6" style={{ color }} />
              </div>

              {/* Content Card */}
              <Card className="flex-1 bg-white/90 backdrop-blur-sm border-[rgba(8,131,149,0.12)] hover:shadow-warm-lg transition-all">
                <CardContent className="p-6">
                  <div className="flex items-start justify-between mb-2">
                    <div className="flex-1">
                      <div className="flex items-center gap-3 mb-2">
                        <h3 className="text-xl font-bold text-[#1A1F2E]">{milestone.title}</h3>
                        <span
                          className="px-2 py-1 rounded text-xs font-medium"
                          style={{
                            backgroundColor: `${color}20`,
                            color: color,
                          }}
                        >
                          {milestone.type}
                        </span>
                      </div>
                      <p className="text-[#64748B] mb-3">{milestone.description}</p>
                    </div>
                    <div className="flex items-center gap-2 text-sm text-[#64748B]">
                      <Calendar className="w-4 h-4" />
                      <span>{milestone.date}</span>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          )
        })}
      </div>
    </div>
  )
}

