'use client'

import { useState } from 'react'
import Link from 'next/link'
import { MapPin, Clock, DollarSign, Search, Briefcase, Users, Heart, TrendingUp } from 'lucide-react'
import { jobs, testimonials, cultureValues, searchJobs, getJobsByCompany } from '@/lib/jobs-data'
import { portfolioCompanies } from '@/lib/portfolio-data'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar'
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog'
import { Textarea } from '@/components/ui/textarea'
import { Label } from '@/components/ui/label'

export function CareersPlatform() {
  const [searchQuery, setSearchQuery] = useState('')
  const [selectedCompany, setSelectedCompany] = useState<string>('all')
  const [selectedType, setSelectedType] = useState<string>('all')

  const filteredJobs = jobs.filter((job) => {
    if (selectedCompany !== 'all' && job.companySlug !== selectedCompany) return false
    if (selectedType !== 'all' && job.type !== selectedType) return false
    if (!searchQuery) return true
    return searchJobs(searchQuery).some((j) => j.id === job.id)
  })

  return (
    <div className="space-y-12">
      {/* Header */}
      <div className="text-center mb-12">
        <h1 className="text-4xl sm:text-5xl font-bold mb-4 bg-gradient-to-r from-[#1A1F2E] via-[#088395] to-[#1A1F2E] bg-clip-text text-transparent">
          Careers at IncubateHQ
        </h1>
        <p className="text-lg text-[#64748B] max-w-2xl mx-auto">
          Join our portfolio companies and be part of building the future across multiple industries
        </p>
      </div>

      {/* Culture Values */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {cultureValues.map((value) => (
          <Card
            key={value.id}
            className="bg-white/90 backdrop-blur-sm border-[rgba(8,131,149,0.12)] text-center hover:shadow-warm-lg transition-all"
          >
            <CardHeader>
              <div className="text-4xl mb-2">{value.icon}</div>
              <CardTitle className="text-lg">{value.title}</CardTitle>
            </CardHeader>
            <CardContent>
              <CardDescription>{value.description}</CardDescription>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Search and Filters */}
      <div className="space-y-4">
        <div className="relative">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-[#64748B]" />
          <Input
            placeholder="Search jobs by title, company, or location..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="pl-10 border-[rgba(8,131,149,0.2)] focus:border-[#088395]"
          />
        </div>
        <div className="flex flex-wrap gap-4">
          <Select value={selectedCompany} onValueChange={setSelectedCompany}>
            <SelectTrigger className="w-[200px] border-[rgba(8,131,149,0.2)]">
              <SelectValue placeholder="All Companies" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Companies</SelectItem>
              {portfolioCompanies.map((company) => (
                <SelectItem key={company.slug} value={company.slug}>
                  {company.name}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
          <Select value={selectedType} onValueChange={setSelectedType}>
            <SelectTrigger className="w-[200px] border-[rgba(8,131,149,0.2)]">
              <SelectValue placeholder="Job Type" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Types</SelectItem>
              <SelectItem value="full-time">Full-time</SelectItem>
              <SelectItem value="part-time">Part-time</SelectItem>
              <SelectItem value="contract">Contract</SelectItem>
              <SelectItem value="internship">Internship</SelectItem>
            </SelectContent>
          </Select>
        </div>
      </div>

      {/* Jobs List */}
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <h2 className="text-2xl font-bold text-[#1A1F2E]">
            Open Positions ({filteredJobs.length})
          </h2>
        </div>

        <div className="grid gap-6">
          {filteredJobs.map((job) => (
            <Card
              key={job.id}
              className="bg-white/90 backdrop-blur-sm border-[rgba(8,131,149,0.12)] hover:shadow-warm-lg transition-all"
            >
              <CardHeader>
                <div className="flex items-start justify-between">
                  <div className="flex-1">
                    <div className="flex items-center gap-3 mb-2">
                      <CardTitle className="text-xl">{job.title}</CardTitle>
                      {job.featured && (
                        <Badge className="bg-gradient-to-r from-[rgba(244,162,97,0.1)] to-[rgba(231,111,81,0.1)] border border-[rgba(244,162,97,0.2)] text-[#F4A261]">
                          Featured
                        </Badge>
                      )}
                    </div>
                    <div className="flex flex-wrap items-center gap-4 text-sm text-[#64748B] mb-3">
                      <div className="flex items-center gap-1">
                        <Briefcase className="w-4 h-4" />
                        <span>{job.company}</span>
                      </div>
                      <div className="flex items-center gap-1">
                        <MapPin className="w-4 h-4" />
                        <span>{job.location}</span>
                        {job.remote && <Badge variant="outline" className="ml-2 text-xs border-[#088395] text-[#088395]">Remote</Badge>}
                      </div>
                      <div className="flex items-center gap-1">
                        <Clock className="w-4 h-4" />
                        <span>{job.type.replace('-', ' ')}</span>
                      </div>
                      {job.salary && (
                        <div className="flex items-center gap-1">
                          <DollarSign className="w-4 h-4" />
                          <span>
                            ${job.salary.min.toLocaleString()} - ${job.salary.max.toLocaleString()}
                          </span>
                        </div>
                      )}
                    </div>
                    <CardDescription className="line-clamp-2">{job.description}</CardDescription>
                  </div>
                </div>
              </CardHeader>
              <CardContent>
                <div className="flex items-center justify-between">
                  <Badge variant="outline" className="border-[#088395] text-[#088395]">
                    {job.department}
                  </Badge>
                  <Dialog>
                    <DialogTrigger asChild>
                      <Button className="bg-gradient-primary text-white hover:shadow-warm-lg">
                        Apply Now
                      </Button>
                    </DialogTrigger>
                    <DialogContent className="bg-white/95 backdrop-blur-sm border-[rgba(8,131,149,0.12)] max-w-2xl">
                      <DialogHeader>
                        <DialogTitle>Apply for {job.title}</DialogTitle>
                        <DialogDescription>
                          Submit your application for this position at {job.company}
                        </DialogDescription>
                      </DialogHeader>
                      <div className="space-y-4 mt-4">
                        <div className="grid grid-cols-2 gap-4">
                          <div className="space-y-2">
                            <Label htmlFor="first-name">First Name</Label>
                            <Input id="first-name" placeholder="John" />
                          </div>
                          <div className="space-y-2">
                            <Label htmlFor="last-name">Last Name</Label>
                            <Input id="last-name" placeholder="Doe" />
                          </div>
                        </div>
                        <div className="space-y-2">
                          <Label htmlFor="email">Email</Label>
                          <Input id="email" type="email" placeholder="john.doe@example.com" />
                        </div>
                        <div className="space-y-2">
                          <Label htmlFor="resume">Resume/CV</Label>
                          <Input id="resume" type="file" accept=".pdf,.doc,.docx" />
                        </div>
                        <div className="space-y-2">
                          <Label htmlFor="cover-letter">Cover Letter</Label>
                          <Textarea
                            id="cover-letter"
                            placeholder="Tell us why you're interested in this position..."
                            rows={6}
                          />
                        </div>
                        <Button className="w-full bg-gradient-primary text-white">
                          Submit Application
                        </Button>
                      </div>
                    </DialogContent>
                  </Dialog>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>

      {/* Employee Testimonials */}
      <div>
        <h2 className="text-2xl font-bold mb-6 text-[#1A1F2E]">What Our Team Says</h2>
        <div className="grid md:grid-cols-3 gap-6">
          {testimonials.map((testimonial) => (
            <Card
              key={testimonial.id}
              className="bg-white/90 backdrop-blur-sm border-[rgba(8,131,149,0.12)] hover:shadow-warm-lg transition-all"
            >
              <CardHeader>
                <div className="flex items-center gap-4">
                  <Avatar>
                    <AvatarImage src={testimonial.image} alt={testimonial.name} />
                    <AvatarFallback className="bg-gradient-to-br from-[#088395] to-[#F4A261] text-white">
                      {testimonial.name.split(' ').map((n) => n[0]).join('')}
                    </AvatarFallback>
                  </Avatar>
                  <div>
                    <CardTitle className="text-lg">{testimonial.name}</CardTitle>
                    <CardDescription>
                      {testimonial.role} at {testimonial.company}
                    </CardDescription>
                  </div>
                </div>
              </CardHeader>
              <CardContent>
                <p className="text-[#64748B] italic leading-relaxed">"{testimonial.quote}"</p>
                <p className="text-xs text-[#64748B] mt-3">
                  {testimonial.yearsAtCompany} {testimonial.yearsAtCompany === 1 ? 'year' : 'years'} at company
                </p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>

      {/* Inter-Company Mobility */}
      <Card className="bg-white/90 backdrop-blur-sm border-[rgba(8,131,149,0.12)]">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <TrendingUp className="w-6 h-6 text-[#088395]" />
            Inter-Company Mobility
          </CardTitle>
          <CardDescription>
            Explore opportunities to grow your career across our portfolio companies
          </CardDescription>
        </CardHeader>
        <CardContent>
          <p className="text-[#64748B] mb-4">
            At IncubateHQ, we believe in fostering talent mobility across our portfolio. Our employees have the unique opportunity to explore roles and grow their careers within our ecosystem of innovative companies.
          </p>
          <div className="grid md:grid-cols-2 gap-4">
            <div className="p-4 bg-gradient-to-br from-[rgba(8,131,149,0.05)] to-[rgba(244,162,97,0.05)] rounded-lg border border-[rgba(8,131,149,0.1)]">
              <h4 className="font-semibold text-[#1A1F2E] mb-2">Internal Transfers</h4>
              <p className="text-sm text-[#64748B]">
                Seamless transitions between portfolio companies based on your career goals
              </p>
            </div>
            <div className="p-4 bg-gradient-to-br from-[rgba(8,131,149,0.05)] to-[rgba(244,162,97,0.05)] rounded-lg border border-[rgba(8,131,149,0.1)]">
              <h4 className="font-semibold text-[#1A1F2E] mb-2">Cross-Portfolio Projects</h4>
              <p className="text-sm text-[#64748B]">
                Work on exciting projects that span multiple companies and industries
              </p>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}

