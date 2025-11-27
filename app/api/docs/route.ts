import { NextResponse } from 'next/server'

export async function GET() {
  const apiDocs = {
    version: '1.0.0',
    title: 'IncubateHQ API Documentation',
    description: 'RESTful API for accessing portfolio company data and metrics',
    baseUrl: process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000',
    endpoints: [
      {
        path: '/api/portfolio',
        method: 'GET',
        description: 'Get portfolio companies with optional filtering and sorting',
        parameters: [
          {
            name: 'industry',
            type: 'string',
            required: false,
            description: 'Filter by industry vertical',
            values: ['Technology', 'Healthcare', 'Finance', 'Manufacturing', 'Consumer', 'Energy', 'all'],
          },
          {
            name: 'stage',
            type: 'string',
            required: false,
            description: 'Filter by company stage',
            values: ['Seed', 'Series A', 'Series B', 'Series C', 'Growth', 'Mature', 'all'],
          },
          {
            name: 'sortBy',
            type: 'string',
            required: false,
            description: 'Sort results',
            values: ['name', 'revenue', 'growth', 'investment'],
            default: 'name',
          },
          {
            name: 'slug',
            type: 'string',
            required: false,
            description: 'Get a specific company by slug',
          },
        ],
        response: {
          single: {
            description: 'When slug parameter is provided',
            example: {
              id: 'slate',
              name: 'Slate',
              industry: 'Technology',
              stage: 'Series B',
              // ... full company object
            },
          },
          list: {
            description: 'When no slug parameter is provided',
            example: {
              companies: [
                {
                  id: 'slate',
                  name: 'Slate',
                  // ... company object
                },
              ],
              total: 4,
              filters: {
                industries: ['Technology', 'Healthcare', 'Finance', 'Consumer'],
                stages: ['Seed', 'Series A', 'Series B'],
              },
            },
          },
        },
        rateLimit: {
          requests: 100,
          window: '1 minute',
        },
      },
      {
        path: '/api/portfolio/metrics',
        method: 'GET',
        description: 'Get aggregate portfolio metrics and chart data',
        parameters: [],
        response: {
          example: {
            aggregate: {
              totalRevenue: 154.8,
              totalEmployees: 570,
              totalValuation: 1605,
              avgGrowthRate: 147.5,
              totalFunding: 282,
            },
            distributions: {
              industries: [
                { name: 'Technology', value: 1 },
                { name: 'Healthcare', value: 1 },
                // ...
              ],
              stages: [
                { name: 'Series A', value: 2 },
                { name: 'Series B', value: 2 },
                // ...
              ],
            },
            charts: {
              revenue: [
                { name: 'Slate', revenue: 45.2, valuation: 450 },
                // ...
              ],
              growth: [
                { name: 'Indexed', growth: 95, revenue: 62.8, date: 'Nov 2019' },
                // ...
              ],
            },
          },
        },
        rateLimit: {
          requests: 100,
          window: '1 minute',
        },
      },
    ],
    rateLimiting: {
      description: 'All endpoints are rate-limited to prevent abuse',
      limit: '100 requests per minute per IP address',
      headers: {
        'X-RateLimit-Remaining': 'Number of requests remaining in current window',
        'X-RateLimit-Reset': 'ISO timestamp when rate limit resets',
        'Retry-After': 'Seconds to wait before retrying (when rate limited)',
      },
      statusCode: 429,
    },
    caching: {
      description: 'Responses are cached for optimal performance',
      headers: {
        'Cache-Control': 'public, s-maxage=300, stale-while-revalidate=3600',
      },
    },
    errorHandling: {
      description: 'All errors follow a consistent format',
      format: {
        error: 'Error message',
      },
      statusCodes: {
        400: 'Bad Request - Invalid parameters',
        404: 'Not Found - Resource does not exist',
        429: 'Too Many Requests - Rate limit exceeded',
        500: 'Internal Server Error - Server-side error',
      },
    },
    examples: {
      getAllCompanies: 'GET /api/portfolio',
      getFilteredCompanies: 'GET /api/portfolio?industry=Technology&sortBy=revenue',
      getCompanyBySlug: 'GET /api/portfolio?slug=slate',
      getMetrics: 'GET /api/portfolio/metrics',
    },
  }

  return NextResponse.json(apiDocs, {
    headers: {
      'Content-Type': 'application/json',
      'Cache-Control': 'public, s-maxage=3600',
    },
  })
}

