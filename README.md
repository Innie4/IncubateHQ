# IncubateHQ Website

A comprehensive platform for managing a portfolio of innovative companies across multiple industries.

## 🚀 Features

### Phase 1: Core Functionality
- ✅ Portfolio company showcase with advanced filtering
- ✅ Individual company profile pages
- ✅ Interactive data visualizations
- ✅ Portfolio metrics dashboard
- ✅ Performance optimizations

### Phase 2: Technical Architecture
- ✅ RESTful API endpoints
- ✅ React Query integration
- ✅ Security headers and CSP
- ✅ Rate limiting
- ✅ Error boundaries
- ✅ Service worker (offline support)
- ✅ API documentation

### Phase 3: Advanced Features
- ✅ Authentication system (NextAuth.js)
- ✅ Investor Relations Portal
- ✅ Cross-Portfolio Synergies Platform
- ✅ Acquisition Pipeline Management
- ✅ Analytics & Business Intelligence

### Phase 4: Content & User Experience
- ✅ News & Thought Leadership platform
- ✅ Careers & Talent Platform
- ✅ Media coverage aggregator
- ✅ Event calendar
- ✅ Interactive ROI calculator
- ✅ Corporate milestone timeline
- ✅ Social sharing integration

### Phase 5: Automation & Integration
- ✅ Portfolio company onboarding workflow
- ✅ Third-party integration management
- ✅ CI/CD pipeline (GitHub Actions)
- ✅ Automated testing (Jest)
- ✅ Monitoring and health checks
- ✅ Performance metrics dashboard

## 🛠️ Tech Stack

- **Framework**: Next.js 16 (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **UI Components**: Radix UI
- **Data Fetching**: React Query (@tanstack/react-query)
- **Authentication**: NextAuth.js v5
- **Charts**: Recharts
- **Testing**: Jest, React Testing Library
- **CI/CD**: GitHub Actions

## 📦 Installation

```bash
# Install dependencies
npm install

# Run development server
npm run dev

# Build for production
npm run build

# Start production server
npm start

# Run tests
npm test

# Run tests with coverage
npm test:coverage
```

## 🔐 Demo Credentials

### Investor Portal
- Email: `demo@incubatehq.com`
- Password: `demo123`

### Admin Portal
- Email: `admin@incubatehq.com`
- Password: `admin123`

## 📁 Project Structure

```
app/
├── api/                    # API routes
├── auth/                   # Authentication pages
├── investor/               # Investor portal
├── portfolio/              # Portfolio pages
├── news/                   # News platform
├── careers/                # Careers platform
├── synergies/              # Synergies platform
├── acquisitions/           # Acquisition pipeline
├── analytics/              # Analytics dashboard
├── integrations/           # Integration management
├── onboarding/            # Onboarding workflow
└── monitoring/            # System monitoring

components/
├── ui/                     # Reusable UI components
└── [feature]/              # Feature-specific components

lib/
├── portfolio-data.ts       # Portfolio data
├── content-data.ts         # Content data
├── jobs-data.ts           # Jobs data
├── onboarding-data.ts     # Onboarding data
├── auth.ts                # Auth configuration
├── api-client.ts          # API client
└── react-query.tsx        # React Query provider
```

## 🔌 API Endpoints

### Portfolio
- `GET /api/portfolio` - Get portfolio companies
- `GET /api/portfolio/metrics` - Get portfolio metrics

### Integrations
- `GET /api/integrations` - List integrations
- `POST /api/integrations` - Connect integration
- `DELETE /api/integrations` - Disconnect integration

### Monitoring
- `GET /api/monitoring/health` - Health check
- `GET /api/monitoring/metrics` - Performance metrics

### Documentation
- `GET /api/docs` - API documentation

## 🧪 Testing

```bash
# Run all tests
npm test

# Watch mode
npm test:watch

# Coverage report
npm test:coverage
```

## 🚢 Deployment

The project includes GitHub Actions workflows for CI/CD:

- **Lint & Test**: Automated code quality checks
- **Build**: Production build verification
- **Security Scan**: Vulnerability assessment
- **Deploy**: Automated deployment to preview/production

## 📊 Monitoring

Access the monitoring dashboard at `/monitoring` to view:
- System health status
- Performance metrics
- Resource usage
- API statistics

## 🎨 Design System

The platform uses a consistent design system:
- **Primary Colors**: Deep Teal (#088395), Gold (#F4A261)
- **Typography**: Outfit (headings), DM Sans (body)
- **Components**: Radix UI primitives
- **Animations**: Custom CSS animations

## 📝 Documentation

- [API Documentation](docs/API.md)
- [Phase 2 Implementation](docs/PHASE2_IMPLEMENTATION.md)
- [Phase 3 Implementation](docs/PHASE3_IMPLEMENTATION.md)
- [Phase 4 Implementation](docs/PHASE4_IMPLEMENTATION.md)
- [Phase 5 Implementation](docs/PHASE5_IMPLEMENTATION.md)

## 🔒 Security

- Security headers (CSP, HSTS, etc.)
- Rate limiting on API endpoints
- Authentication and authorization
- Input validation
- XSS and CSRF protection

## 📈 Performance

- Code splitting and lazy loading
- Image optimization (WebP/AVIF)
- Service worker for offline support
- React Query caching
- Bundle optimization

## 🤝 Contributing

1. Create a feature branch
2. Make your changes
3. Run tests and linting
4. Submit a pull request

## 📄 License

Private - IncubateHQ

## 🆘 Support

For support, please contact the development team.

