'use client'

import { use } from 'react'
import Link from 'next/link'
import { ArrowLeft, ExternalLink, TrendingUp, Users, DollarSign, Calendar, MapPin, Building2 } from 'lucide-react'
import { getCompanyBySlug, PortfolioCompany } from '@/lib/portfolio-data'
import { Header } from '@/components/header'
import { Footer } from '@/components/footer'
import { BubbleBackground } from '@/components/animations'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar'

interface PageProps {
  params: Promise<{ slug: string }>
}

export default function CompanyProfilePage({ params }: PageProps) {
  const { slug } = use(params)
  const company = getCompanyBySlug(slug)

  if (!company) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-[#FAFCFF] via-[#F0F7FF] to-[#E8F4FF] flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-4xl font-bold mb-4 text-[#1A1F2E]">Company Not Found</h1>
          <Link href="/#portfolio" className="text-[#088395] hover:underline">
            Return to Portfolio
          </Link>
        </div>
      </div>
    )
  }

  return (
    <main className="min-h-screen bg-gradient-to-br from-[#FAFCFF] via-[#F0F7FF] to-[#E8F4FF] relative">
      <BubbleBackground />
      <Header />
      
      <div className="pt-20 pb-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          {/* Back Button */}
          <Link
            href="/#portfolio"
            className="inline-flex items-center gap-2 text-[#64748B] hover:text-[#088395] mb-8 transition-colors"
          >
            <ArrowLeft size={20} />
            <span>Back to Portfolio</span>
          </Link>

          {/* Company Header */}
          <div className="bg-white/90 backdrop-blur-sm border border-[rgba(8,131,149,0.12)] rounded-xl p-8 mb-8 shadow-warm-lg">
            <div className="flex flex-col md:flex-row gap-6 items-start md:items-center">
              <div className="w-24 h-24 bg-gradient-to-br from-[#088395]/10 to-[#F4A261]/10 rounded-xl flex items-center justify-center border border-[rgba(8,131,149,0.2)]">
                {company.logo ? (
                  <img src={company.logo} alt={`${company.name} logo`} className="w-16 h-16 object-contain" />
                ) : (
                  <Building2 className="w-12 h-12 text-[#088395]" />
                )}
              </div>
              
              <div className="flex-1">
                <div className="flex flex-wrap items-center gap-3 mb-4">
                  <h1 className="text-4xl font-bold bg-gradient-to-r from-[#088395] to-[#05BFDB] bg-clip-text text-transparent">
                    {company.name}
                  </h1>
                  <Badge className="bg-gradient-to-r from-[rgba(8,131,149,0.1)] to-[rgba(244,162,97,0.1)] border border-[rgba(8,131,149,0.2)] text-[#088395]">
                    {company.industry}
                  </Badge>
                  <Badge variant="outline" className="border-[#F4A261] text-[#F4A261]">
                    {company.stage}
                  </Badge>
                </div>
                <p className="text-lg text-[#64748B] mb-4 leading-relaxed">{company.longDescription}</p>
                <div className="flex flex-wrap gap-4 text-sm text-[#64748B]">
                  <div className="flex items-center gap-2">
                    <MapPin size={16} className="text-[#088395]" />
                    <span>{company.location.city}, {company.location.state}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Calendar size={16} className="text-[#088395]" />
                    <span>Founded {company.founded}</span>
                  </div>
                  <a
                    href={company.website}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2 text-[#088395] hover:underline"
                  >
                    <ExternalLink size={16} />
                    <span>Visit Website</span>
                  </a>
                </div>
              </div>
            </div>
          </div>

          {/* Key Metrics */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
            <Card className="bg-white/90 backdrop-blur-sm border-[rgba(8,131,149,0.12)]">
              <CardHeader className="pb-3">
                <CardTitle className="text-sm font-medium text-[#64748B]">Revenue</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="flex items-center gap-2">
                  <DollarSign className="w-5 h-5 text-[#088395]" />
                  <span className="text-2xl font-bold bg-gradient-to-r from-[#088395] to-[#05BFDB] bg-clip-text text-transparent">
                    ${company.performance.revenue}M
                  </span>
                </div>
              </CardContent>
            </Card>
            
            <Card className="bg-white/90 backdrop-blur-sm border-[rgba(8,131,149,0.12)]">
              <CardHeader className="pb-3">
                <CardTitle className="text-sm font-medium text-[#64748B]">Growth Rate</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="flex items-center gap-2">
                  <TrendingUp className="w-5 h-5 text-[#F4A261]" />
                  <span className="text-2xl font-bold bg-gradient-to-r from-[#F4A261] to-[#E76F51] bg-clip-text text-transparent">
                    {company.performance.growthRate}%
                  </span>
                </div>
              </CardContent>
            </Card>
            
            <Card className="bg-white/90 backdrop-blur-sm border-[rgba(8,131,149,0.12)]">
              <CardHeader className="pb-3">
                <CardTitle className="text-sm font-medium text-[#64748B]">Employees</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="flex items-center gap-2">
                  <Users className="w-5 h-5 text-[#088395]" />
                  <span className="text-2xl font-bold bg-gradient-to-r from-[#088395] to-[#05BFDB] bg-clip-text text-transparent">
                    {company.performance.employees}
                  </span>
                </div>
              </CardContent>
            </Card>
            
            <Card className="bg-white/90 backdrop-blur-sm border-[rgba(8,131,149,0.12)]">
              <CardHeader className="pb-3">
                <CardTitle className="text-sm font-medium text-[#64748B]">Valuation</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="flex items-center gap-2">
                  <DollarSign className="w-5 h-5 text-[#088395]" />
                  <span className="text-2xl font-bold bg-gradient-to-r from-[#088395] to-[#05BFDB] bg-clip-text text-transparent">
                    ${company.performance.valuation}M
                  </span>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Detailed Information Tabs */}
          <Tabs defaultValue="overview" className="w-full">
            <TabsList className="bg-white/90 backdrop-blur-sm border-[rgba(8,131,149,0.12)] mb-6">
              <TabsTrigger value="overview">Overview</TabsTrigger>
              <TabsTrigger value="leadership">Leadership</TabsTrigger>
              <TabsTrigger value="technology">Technology</TabsTrigger>
              <TabsTrigger value="performance">Performance</TabsTrigger>
              <TabsTrigger value="testimonials">Testimonials</TabsTrigger>
            </TabsList>

            <TabsContent value="overview" className="space-y-6">
              <Card className="bg-white/90 backdrop-blur-sm border-[rgba(8,131,149,0.12)]">
                <CardHeader>
                  <CardTitle>Company Highlights</CardTitle>
                </CardHeader>
                <CardContent>
                  <ul className="space-y-2">
                    {company.highlights.map((highlight, index) => (
                      <li key={index} className="flex items-start gap-3 text-[#64748B]">
                        <span className="text-[#088395] mt-1">✓</span>
                        <span>{highlight}</span>
                      </li>
                    ))}
                  </ul>
                </CardContent>
              </Card>

              <Card className="bg-white/90 backdrop-blur-sm border-[rgba(8,131,149,0.12)]">
                <CardHeader>
                  <CardTitle>Market Presence</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div>
                    <h4 className="font-semibold text-[#1A1F2E] mb-2">Regions</h4>
                    <div className="flex flex-wrap gap-2">
                      {company.marketPresence.regions.map((region, index) => (
                        <Badge key={index} variant="outline" className="border-[#088395] text-[#088395]">
                          {region}
                        </Badge>
                      ))}
                    </div>
                  </div>
                  {company.marketPresence.marketShare && (
                    <div>
                      <h4 className="font-semibold text-[#1A1F2E] mb-2">Market Share</h4>
                      <p className="text-[#64748B]">{company.marketPresence.marketShare}%</p>
                    </div>
                  )}
                  <div>
                    <h4 className="font-semibold text-[#1A1F2E] mb-2">Key Competitors</h4>
                    <div className="flex flex-wrap gap-2">
                      {company.marketPresence.competitors.map((competitor, index) => (
                        <Badge key={index} variant="secondary" className="bg-[rgba(8,131,149,0.1)] text-[#64748B]">
                          {competitor}
                        </Badge>
                      ))}
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card className="bg-white/90 backdrop-blur-sm border-[rgba(8,131,149,0.12)]">
                <CardHeader>
                  <CardTitle>Cross-Portfolio Synergies</CardTitle>
                </CardHeader>
                <CardContent>
                  <ul className="space-y-2">
                    {company.synergies.map((synergy, index) => (
                      <li key={index} className="flex items-start gap-3 text-[#64748B]">
                        <span className="text-[#F4A261] mt-1">↗</span>
                        <span>{synergy}</span>
                      </li>
                    ))}
                  </ul>
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="leadership" className="space-y-4">
              <div className="grid md:grid-cols-2 gap-6">
                {company.leadership.map((leader, index) => (
                  <Card key={index} className="bg-white/90 backdrop-blur-sm border-[rgba(8,131,149,0.12)]">
                    <CardHeader>
                      <div className="flex items-center gap-4">
                        <Avatar className="w-16 h-16">
                          <AvatarImage src={leader.image} alt={leader.name} />
                          <AvatarFallback className="bg-gradient-to-br from-[#088395] to-[#F4A261] text-white">
                            {leader.name.split(' ').map(n => n[0]).join('')}
                          </AvatarFallback>
                        </Avatar>
                        <div>
                          <CardTitle className="text-xl">{leader.name}</CardTitle>
                          <CardDescription className="text-[#088395] font-medium">{leader.role}</CardDescription>
                        </div>
                      </div>
                    </CardHeader>
                    <CardContent>
                      <p className="text-[#64748B] leading-relaxed">{leader.bio}</p>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </TabsContent>

            <TabsContent value="technology" className="space-y-4">
              <Card className="bg-white/90 backdrop-blur-sm border-[rgba(8,131,149,0.12)]">
                <CardHeader>
                  <CardTitle>Technology Stack</CardTitle>
                </CardHeader>
                <CardContent className="space-y-6">
                  <div>
                    <h4 className="font-semibold text-[#1A1F2E] mb-3">Frontend</h4>
                    <div className="flex flex-wrap gap-2">
                      {company.technology.frontend.map((tech, index) => (
                        <Badge key={index} className="bg-[rgba(8,131,149,0.1)] text-[#088395] border-[rgba(8,131,149,0.2)]">
                          {tech}
                        </Badge>
                      ))}
                    </div>
                  </div>
                  <div>
                    <h4 className="font-semibold text-[#1A1F2E] mb-3">Backend</h4>
                    <div className="flex flex-wrap gap-2">
                      {company.technology.backend.map((tech, index) => (
                        <Badge key={index} className="bg-[rgba(8,131,149,0.1)] text-[#088395] border-[rgba(8,131,149,0.2)]">
                          {tech}
                        </Badge>
                      ))}
                    </div>
                  </div>
                  <div>
                    <h4 className="font-semibold text-[#1A1F2E] mb-3">Infrastructure</h4>
                    <div className="flex flex-wrap gap-2">
                      {company.technology.infrastructure.map((tech, index) => (
                        <Badge key={index} className="bg-[rgba(244,162,97,0.1)] text-[#F4A261] border-[rgba(244,162,97,0.2)]">
                          {tech}
                        </Badge>
                      ))}
                    </div>
                  </div>
                  <div>
                    <h4 className="font-semibold text-[#1A1F2E] mb-3">Tools & Services</h4>
                    <div className="flex flex-wrap gap-2">
                      {company.technology.tools.map((tech, index) => (
                        <Badge key={index} variant="outline" className="border-[#64748B] text-[#64748B]">
                          {tech}
                        </Badge>
                      ))}
                    </div>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="performance" className="space-y-4">
              <div className="grid md:grid-cols-2 gap-6">
                <Card className="bg-white/90 backdrop-blur-sm border-[rgba(8,131,149,0.12)]">
                  <CardHeader>
                    <CardTitle>Financial Metrics</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="flex justify-between items-center">
                      <span className="text-[#64748B]">Revenue</span>
                      <span className="font-bold text-[#088395]">${company.performance.revenue}M</span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-[#64748B]">Funding Raised</span>
                      <span className="font-bold text-[#088395]">${company.performance.fundingRaised}M</span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-[#64748B]">Valuation</span>
                      <span className="font-bold text-[#088395]">${company.performance.valuation}M</span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-[#64748B]">Growth Rate</span>
                      <span className="font-bold text-[#F4A261]">{company.performance.growthRate}%</span>
                    </div>
                  </CardContent>
                </Card>

                <Card className="bg-white/90 backdrop-blur-sm border-[rgba(8,131,149,0.12)]">
                  <CardHeader>
                    <CardTitle>Operational Metrics</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="flex justify-between items-center">
                      <span className="text-[#64748B]">Employees</span>
                      <span className="font-bold text-[#088395]">{company.performance.employees}</span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-[#64748B]">Customers</span>
                      <span className="font-bold text-[#088395]">{company.performance.customers.toLocaleString()}</span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-[#64748B]">Founded</span>
                      <span className="font-bold text-[#088395]">{company.founded}</span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-[#64748B]">Investment Date</span>
                      <span className="font-bold text-[#088395]">
                        {new Date(company.investmentDate).toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })}
                      </span>
                    </div>
                  </CardContent>
                </Card>
              </div>
            </TabsContent>

            <TabsContent value="testimonials" className="space-y-4">
              <div className="grid md:grid-cols-2 gap-6">
                {company.testimonials.map((testimonial, index) => (
                  <Card key={index} className="bg-white/90 backdrop-blur-sm border-[rgba(8,131,149,0.12)]">
                    <CardHeader>
                      <div className="flex items-center gap-4">
                        <Avatar>
                          <AvatarImage src={testimonial.image} alt={testimonial.name} />
                          <AvatarFallback className="bg-gradient-to-br from-[#088395] to-[#F4A261] text-white">
                            {testimonial.name.split(' ').map(n => n[0]).join('')}
                          </AvatarFallback>
                        </Avatar>
                        <div>
                          <CardTitle className="text-lg">{testimonial.name}</CardTitle>
                          <CardDescription>{testimonial.role} at {testimonial.company}</CardDescription>
                        </div>
                      </div>
                    </CardHeader>
                    <CardContent>
                      <p className="text-[#64748B] italic leading-relaxed">"{testimonial.quote}"</p>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </TabsContent>
          </Tabs>
        </div>
      </div>

      <Footer />
    </main>
  )
}

