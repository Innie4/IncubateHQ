'use client'

import { useState } from 'react'
import Link from 'next/link'
import { Calendar, User, Clock, ExternalLink, Newspaper, BookOpen, Video, Mic } from 'lucide-react'
import { pressReleases, blogPosts, mediaCoverage, events, getUpcomingEvents } from '@/lib/content-data'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Search } from 'lucide-react'

export function NewsPlatform() {
  const [searchQuery, setSearchQuery] = useState('')
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null)

  const filteredPressReleases = pressReleases.filter((pr) => {
    if (selectedCategory && pr.category !== selectedCategory) return false
    if (!searchQuery) return true
    return (
      pr.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      pr.excerpt.toLowerCase().includes(searchQuery.toLowerCase())
    )
  })

  const filteredBlogPosts = blogPosts.filter((post) => {
    if (selectedCategory && post.category !== selectedCategory) return false
    if (!searchQuery) return true
    return (
      post.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      post.excerpt.toLowerCase().includes(searchQuery.toLowerCase())
    )
  })

  const upcomingEvents = getUpcomingEvents()

  const getCategoryColor = (category: string) => {
    const colors: Record<string, string> = {
      announcement: '#088395',
      funding: '#F4A261',
      partnership: '#05BFDB',
      milestone: '#E76F51',
      'thought-leadership': '#088395',
      'industry-analysis': '#F4A261',
      'company-update': '#05BFDB',
      insights: '#E76F51',
    }
    return colors[category] || '#64748B'
  }

  const getMediaIcon = (type: string) => {
    switch (type) {
      case 'video':
        return Video
      case 'podcast':
        return Mic
      default:
        return Newspaper
    }
  }

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="text-center mb-12">
        <h1 className="text-4xl sm:text-5xl font-bold mb-4 bg-gradient-to-r from-[#1A1F2E] via-[#088395] to-[#1A1F2E] bg-clip-text text-transparent">
          News & Thought Leadership
        </h1>
        <p className="text-lg text-[#64748B] max-w-2xl mx-auto">
          Stay updated with the latest news, insights, and thought leadership from IncubateHQ and our portfolio companies
        </p>
      </div>

      {/* Search */}
      <div className="relative">
        <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-[#64748B]" />
        <Input
          placeholder="Search news, articles, and press releases..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          className="pl-10 border-[rgba(8,131,149,0.2)] focus:border-[#088395]"
        />
      </div>

      {/* Tabs */}
      <Tabs defaultValue="all" className="w-full">
        <TabsList className="bg-white/90 backdrop-blur-sm border-[rgba(8,131,149,0.12)]">
          <TabsTrigger value="all">All</TabsTrigger>
          <TabsTrigger value="press">Press Releases</TabsTrigger>
          <TabsTrigger value="blog">Blog</TabsTrigger>
          <TabsTrigger value="media">Media Coverage</TabsTrigger>
          <TabsTrigger value="events">Events</TabsTrigger>
        </TabsList>

        <TabsContent value="all" className="space-y-8 mt-6">
          {/* Featured Content */}
          <div className="grid md:grid-cols-2 gap-6">
            {pressReleases
              .filter((pr) => pr.featured)
              .slice(0, 2)
              .map((pr) => (
                <Card
                  key={pr.id}
                  className="bg-white/90 backdrop-blur-sm border-[rgba(8,131,149,0.12)] hover:shadow-warm-lg transition-all"
                >
                  <CardHeader>
                    <div className="flex items-center justify-between mb-2">
                      <Badge
                        className="text-xs"
                        style={{
                          backgroundColor: `${getCategoryColor(pr.category)}20`,
                          color: getCategoryColor(pr.category),
                          borderColor: `${getCategoryColor(pr.category)}40`,
                        }}
                      >
                        Press Release
                      </Badge>
                      <span className="text-xs text-[#64748B]">{pr.publishedDate}</span>
                    </div>
                    <CardTitle className="text-xl">{pr.title}</CardTitle>
                    <CardDescription>{pr.excerpt}</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <Link href={`/news/press/${pr.slug}`}>
                      <Button
                        variant="outline"
                        className="w-full border-[rgba(8,131,149,0.2)] text-[#088395] hover:bg-[#088395] hover:text-white"
                      >
                        Read More
                      </Button>
                    </Link>
                  </CardContent>
                </Card>
              ))}
          </div>

          {/* Blog Posts */}
          <div>
            <h2 className="text-2xl font-bold mb-4 text-[#1A1F2E]">Latest Blog Posts</h2>
            <div className="grid md:grid-cols-2 gap-6">
              {blogPosts.slice(0, 4).map((post) => (
                <Card
                  key={post.id}
                  className="bg-white/90 backdrop-blur-sm border-[rgba(8,131,149,0.12)] hover:shadow-warm-lg transition-all"
                >
                  <CardHeader>
                    <div className="flex items-center justify-between mb-2">
                      <Badge
                        className="text-xs"
                        style={{
                          backgroundColor: `${getCategoryColor(post.category)}20`,
                          color: getCategoryColor(post.category),
                          borderColor: `${getCategoryColor(post.category)}40`,
                        }}
                      >
                        {post.category.replace('-', ' ')}
                      </Badge>
                      <div className="flex items-center gap-2 text-xs text-[#64748B]">
                        <Clock className="w-3 h-3" />
                        {post.readTime} min
                      </div>
                    </div>
                    <CardTitle className="text-xl">{post.title}</CardTitle>
                    <CardDescription>{post.excerpt}</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <User className="w-4 h-4 text-[#64748B]" />
                        <span className="text-sm text-[#64748B]">{post.author.name}</span>
                      </div>
                      <Link href={`/news/blog/${post.slug}`}>
                        <Button
                          variant="outline"
                          size="sm"
                          className="border-[rgba(8,131,149,0.2)] text-[#088395] hover:bg-[#088395] hover:text-white"
                        >
                          Read
                        </Button>
                      </Link>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </TabsContent>

        <TabsContent value="press" className="space-y-6 mt-6">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredPressReleases.map((pr) => (
              <Card
                key={pr.id}
                className="bg-white/90 backdrop-blur-sm border-[rgba(8,131,149,0.12)] hover:shadow-warm-lg transition-all"
              >
                <CardHeader>
                  <div className="flex items-center justify-between mb-2">
                    <Badge
                      className="text-xs"
                      style={{
                        backgroundColor: `${getCategoryColor(pr.category)}20`,
                        color: getCategoryColor(pr.category),
                        borderColor: `${getCategoryColor(pr.category)}40`,
                      }}
                    >
                      {pr.category}
                    </Badge>
                    <span className="text-xs text-[#64748B]">{pr.publishedDate}</span>
                  </div>
                  <CardTitle className="text-lg">{pr.title}</CardTitle>
                  <CardDescription className="line-clamp-2">{pr.excerpt}</CardDescription>
                </CardHeader>
                <CardContent>
                  <Link href={`/news/press/${pr.slug}`}>
                    <Button
                      variant="outline"
                      className="w-full border-[rgba(8,131,149,0.2)] text-[#088395] hover:bg-[#088395] hover:text-white"
                    >
                      Read More
                    </Button>
                  </Link>
                </CardContent>
              </Card>
            ))}
          </div>
        </TabsContent>

        <TabsContent value="blog" className="space-y-6 mt-6">
          <div className="grid md:grid-cols-2 gap-6">
            {filteredBlogPosts.map((post) => (
              <Card
                key={post.id}
                className="bg-white/90 backdrop-blur-sm border-[rgba(8,131,149,0.12)] hover:shadow-warm-lg transition-all"
              >
                <CardHeader>
                  <div className="flex items-center justify-between mb-2">
                    <Badge
                      className="text-xs"
                      style={{
                        backgroundColor: `${getCategoryColor(post.category)}20`,
                        color: getCategoryColor(post.category),
                        borderColor: `${getCategoryColor(post.category)}40`,
                      }}
                    >
                      {post.category.replace('-', ' ')}
                    </Badge>
                    <div className="flex items-center gap-2 text-xs text-[#64748B]">
                      <Clock className="w-3 h-3" />
                      {post.readTime} min
                    </div>
                  </div>
                  <CardTitle className="text-xl">{post.title}</CardTitle>
                  <CardDescription>{post.excerpt}</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <User className="w-4 h-4 text-[#64748B]" />
                      <span className="text-sm text-[#64748B]">{post.author.name}</span>
                    </div>
                    <Link href={`/news/blog/${post.slug}`}>
                      <Button
                        variant="outline"
                        size="sm"
                        className="border-[rgba(8,131,149,0.2)] text-[#088395] hover:bg-[#088395] hover:text-white"
                      >
                        Read
                      </Button>
                    </Link>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </TabsContent>

        <TabsContent value="media" className="space-y-6 mt-6">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {mediaCoverage.map((media) => {
              const MediaIcon = getMediaIcon(media.type)
              return (
                <Card
                  key={media.id}
                  className="bg-white/90 backdrop-blur-sm border-[rgba(8,131,149,0.12)] hover:shadow-warm-lg transition-all"
                >
                  <CardHeader>
                    <div className="flex items-center justify-between mb-2">
                      <div className="flex items-center gap-2">
                        <MediaIcon className="w-4 h-4 text-[#088395]" />
                        <Badge variant="outline" className="border-[#088395] text-[#088395] text-xs">
                          {media.type}
                        </Badge>
                      </div>
                      <span className="text-xs text-[#64748B]">{media.publishedDate}</span>
                    </div>
                    <CardTitle className="text-lg">{media.title}</CardTitle>
                    <CardDescription className="text-sm">{media.source}</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <p className="text-sm text-[#64748B] mb-4 line-clamp-2">{media.excerpt}</p>
                    <a
                      href={media.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 text-sm text-[#088395] hover:underline"
                    >
                      Read Article <ExternalLink className="w-4 h-4" />
                    </a>
                  </CardContent>
                </Card>
              )
            })}
          </div>
        </TabsContent>

        <TabsContent value="events" className="space-y-6 mt-6">
          <div className="grid md:grid-cols-2 gap-6">
            {upcomingEvents.map((event) => (
              <Card
                key={event.id}
                className="bg-white/90 backdrop-blur-sm border-[rgba(8,131,149,0.12)] hover:shadow-warm-lg transition-all"
              >
                <CardHeader>
                  <div className="flex items-center justify-between mb-2">
                    <Badge
                      variant="outline"
                      className="border-[#088395] text-[#088395]"
                    >
                      {event.type}
                    </Badge>
                    <Badge
                      className={
                        event.status === 'upcoming'
                          ? 'bg-[rgba(8,131,149,0.1)] text-[#088395] border-[rgba(8,131,149,0.2)]'
                          : 'bg-[rgba(100,116,139,0.1)] text-[#64748B] border-[rgba(100,116,139,0.2)]'
                      }
                    >
                      {event.status}
                    </Badge>
                  </div>
                  <CardTitle className="text-xl">{event.title}</CardTitle>
                  <CardDescription>{event.description}</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    <div className="flex items-center gap-2 text-sm text-[#64748B]">
                      <Calendar className="w-4 h-4" />
                      <span>
                        {new Date(event.startDate).toLocaleDateString('en-US', {
                          year: 'numeric',
                          month: 'long',
                          day: 'numeric',
                        })}
                      </span>
                    </div>
                    <div className="flex items-center gap-2 text-sm text-[#64748B]">
                      <span className="w-4 h-4">📍</span>
                      <span>{event.location}</span>
                    </div>
                    {event.registrationUrl && (
                      <a href={event.registrationUrl} target="_blank" rel="noopener noreferrer">
                        <Button className="w-full bg-gradient-primary text-white hover:shadow-warm-lg">
                          Register Now
                        </Button>
                      </a>
                    )}
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </TabsContent>
      </Tabs>
    </div>
  )
}

