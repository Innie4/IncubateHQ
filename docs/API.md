# IncubateHQ API Documentation

## Overview

The IncubateHQ API provides RESTful endpoints for accessing portfolio company data, metrics, and analytics. All endpoints are rate-limited and include comprehensive caching for optimal performance.

## Base URL

```
Production: https://incubatehq.com/api
Development: http://localhost:3000/api
```

## Authentication

Currently, the API is publicly accessible. Future versions may require authentication for sensitive endpoints.

## Rate Limiting

All endpoints are rate-limited to **100 requests per minute per IP address**.

Rate limit information is included in response headers:
- `X-RateLimit-Remaining`: Number of requests remaining in the current window
- `X-RateLimit-Reset`: ISO timestamp when the rate limit resets
- `Retry-After`: Seconds to wait before retrying (when rate limited)

When rate limited, the API returns a `429 Too Many Requests` status code.

## Caching

Responses are cached for optimal performance:
- Portfolio data: 5 minutes (stale-while-revalidate: 1 hour)
- Metrics: 5 minutes (stale-while-revalidate: 1 hour)
- Individual companies: 1 hour (stale-while-revalidate: 24 hours)

Cache headers are included in all responses.

## Endpoints

### Get Portfolio Companies

Retrieve a list of portfolio companies with optional filtering and sorting.

**Endpoint:** `GET /api/portfolio`

**Query Parameters:**

| Parameter | Type | Required | Description | Values |
|-----------|------|----------|-------------|--------|
| `industry` | string | No | Filter by industry vertical | Technology, Healthcare, Finance, Manufacturing, Consumer, Energy, all |
| `stage` | string | No | Filter by company stage | Seed, Series A, Series B, Series C, Growth, Mature, all |
| `sortBy` | string | No | Sort results | name, revenue, growth, investment (default: name) |
| `slug` | string | No | Get a specific company by slug | slate, hooti, indexed, resconate |

**Response (List):**

```json
{
  "companies": [
    {
      "id": "slate",
      "name": "Slate",
      "industry": "Technology",
      "stage": "Series B",
      "description": "Enterprise software solutions...",
      "performance": {
        "revenue": 45.2,
        "growthRate": 125,
        "employees": 180,
        "customers": 320,
        "fundingRaised": 85,
        "valuation": 450
      },
      // ... full company object
    }
  ],
  "total": 4,
  "filters": {
    "industries": ["Technology", "Healthcare", "Finance", "Consumer"],
    "stages": ["Seed", "Series A", "Series B"]
  }
}
```

**Response (Single Company):**

When `slug` parameter is provided, returns a single company object:

```json
{
  "id": "slate",
  "name": "Slate",
  // ... full company object
}
```

**Example Requests:**

```bash
# Get all companies
GET /api/portfolio

# Filter by industry
GET /api/portfolio?industry=Technology

# Filter and sort
GET /api/portfolio?industry=Technology&sortBy=revenue

# Get specific company
GET /api/portfolio?slug=slate
```

### Get Portfolio Metrics

Retrieve aggregate portfolio metrics and chart data.

**Endpoint:** `GET /api/portfolio/metrics`

**Response:**

```json
{
  "aggregate": {
    "totalRevenue": 154.8,
    "totalEmployees": 570,
    "totalValuation": 1605,
    "avgGrowthRate": 147.5,
    "totalFunding": 282
  },
  "distributions": {
    "industries": [
      { "name": "Technology", "value": 1 },
      { "name": "Healthcare", "value": 1 },
      { "name": "Finance", "value": 1 },
      { "name": "Consumer", "value": 1 }
    ],
    "stages": [
      { "name": "Series A", "value": 2 },
      { "name": "Series B", "value": 2 }
    ]
  },
  "charts": {
    "revenue": [
      {
        "name": "Slate",
        "revenue": 45.2,
        "valuation": 450
      }
    ],
    "growth": [
      {
        "name": "Indexed",
        "growth": 95,
        "revenue": 62.8,
        "date": "Nov 2019"
      }
    ]
  }
}
```

**Example Request:**

```bash
GET /api/portfolio/metrics
```

### API Documentation

Get interactive API documentation.

**Endpoint:** `GET /api/docs`

**Response:**

Returns a JSON object containing complete API documentation, including all endpoints, parameters, examples, and rate limiting information.

## Error Handling

All errors follow a consistent format:

```json
{
  "error": "Error message description"
}
```

**Status Codes:**

- `200 OK`: Request successful
- `400 Bad Request`: Invalid parameters
- `404 Not Found`: Resource does not exist
- `429 Too Many Requests`: Rate limit exceeded
- `500 Internal Server Error`: Server-side error

## Best Practices

1. **Use Caching**: Leverage the cache headers to reduce API calls
2. **Respect Rate Limits**: Implement exponential backoff when rate limited
3. **Handle Errors**: Always check response status codes
4. **Use React Query**: For React applications, use the provided hooks for automatic caching and refetching

## React Integration

Use the provided React Query hooks for optimal data fetching:

```typescript
import { usePortfolioCompanies, usePortfolioCompany, usePortfolioMetrics } from '@/hooks/use-portfolio'

// Get all companies
const { data, isLoading, error } = usePortfolioCompanies({
  industry: 'Technology',
  sortBy: 'revenue'
})

// Get single company
const { data: company } = usePortfolioCompany('slate')

// Get metrics
const { data: metrics } = usePortfolioMetrics()
```

## Support

For API support or questions, please contact the development team.

