# Deployment & Maintenance Guide

## Overview

This document covers deployment procedures, environment management, monitoring, and maintenance practices for the Evolvewater Interested Page project.

## Deployment Environments

### Development Environment

#### Local Development Setup
```bash
# Clone the repository
git clone https://github.com/joeblack47/evolvewater-interested-page.git
cd evolvewater-interested-page

# Install dependencies
npm install

# Start development server
npm run dev
# or
./start-dev.sh

# View at http://localhost:3000
```

#### Environment Variables (Development)
```bash
# .env.local (create this file for local development)
NODE_ENV=development
PORT=3000
API_BASE_URL=http://localhost:3000/api
LOG_LEVEL=debug
```

### Production Environment (Vercel)

#### Automatic Deployment
The project is configured for automatic deployment from GitHub:

1. **Push to main branch** → Automatic production deployment
2. **Push to feature branch** → Preview deployment
3. **Pull request** → Preview deployment with unique URL

#### Manual Deployment
```bash
# Install Vercel CLI
npm i -g vercel

# Login to Vercel
vercel login

# Deploy to production
vercel --prod

# Deploy preview
vercel
```

#### Production Environment Variables
Configure these in Vercel Dashboard → Project → Settings → Environment Variables:

```bash
NODE_ENV=production
API_BASE_URL=/api
LOG_LEVEL=error

# Future variables (when adding database/auth)
DATABASE_URL=your_database_url
JWT_SECRET=your_jwt_secret
SENDGRID_API_KEY=your_sendgrid_key
```

## Vercel Configuration

### vercel.json Structure
```json
{
  "version": 2,
  "builds": [
    {
      "src": "index.html",
      "use": "@vercel/static"
    },
    {
      "src": "api/**/*.js",
      "use": "@vercel/node"
    }
  ],
  "routes": [
    {
      "src": "/api/(.*)",
      "dest": "/api/$1"
    },
    {
      "src": "/(.*)",
      "dest": "/index.html"
    }
  ]
}
```

### Function Configuration
```json
{
  "functions": {
    "api/interest/submit.js": {
      "maxDuration": 10
    }
  }
}
```

### Custom Domains (Future)
```json
{
  "domains": [
    "interest.evolvewater.ai",
    "www.interest.evolvewater.ai"
  ]
}
```

## CI/CD Pipeline

### GitHub Actions Workflow
Create `.github/workflows/deploy.yml`:

```yaml
name: Deploy to Vercel
on:
  push:
    branches: [main, develop]
  pull_request:
    branches: [main]

jobs:
  deploy:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v3
      
      - name: Setup Node.js
        uses: actions/setup-node@v3
        with:
          node-version: '18'
          cache: 'npm'
      
      - name: Install dependencies
        run: npm ci
      
      - name: Run tests
        run: npm test
        env:
          CI: true
      
      - name: Deploy to Vercel
        uses: amondnet/vercel-action@v25
        with:
          vercel-token: ${{ secrets.VERCEL_TOKEN }}
          vercel-org-id: ${{ secrets.ORG_ID }}
          vercel-project-id: ${{ secrets.PROJECT_ID }}
          working-directory: ./
```

### Pre-deployment Checks
```bash
# Run before deployment
npm run lint      # Code linting
npm run test      # Unit tests
npm run build     # Build verification
npm audit        # Security audit
```

## Database Integration (Future)

### Database Options
1. **Vercel KV**: Redis-compatible for session storage
2. **PlanetScale**: MySQL-compatible with branching
3. **Supabase**: PostgreSQL with real-time features
4. **MongoDB Atlas**: NoSQL document database

### Example PlanetScale Setup
```bash
# Install PlanetScale CLI
curl -fsSL https://get.planetscale.com/psctl | sh

# Create database
pscale database create evolvewater-interests

# Create schema
pscale shell evolvewater-interests main
```

```sql
-- Example schema
CREATE TABLE interest_submissions (
  id INT AUTO_INCREMENT PRIMARY KEY,
  name VARCHAR(255) NOT NULL,
  email VARCHAR(255) NOT NULL UNIQUE,
  company VARCHAR(255) NOT NULL,
  role ENUM('contributor', 'reviewer', 'sponsor', 'partner', 'champion') NOT NULL,
  interests JSON,
  experience VARCHAR(50),
  message TEXT,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);
```

### Environment Variables for Database
```bash
# Add to Vercel environment variables
DATABASE_URL=mysql://username:password@host/database
DATABASE_HOST=host
DATABASE_USER=username  
DATABASE_PASSWORD=password
DATABASE_NAME=database
```

## Monitoring & Observability

### Error Tracking with Sentry (Future)
```bash
# Install Sentry
npm install @sentry/node @sentry/browser

# Configure in api functions
import * as Sentry from '@sentry/node';

Sentry.init({
  dsn: process.env.SENTRY_DSN,
});
```

### Analytics Integration
```javascript
// Google Analytics 4 (example)
gtag('config', 'GA_MEASUREMENT_ID', {
  // Enhanced measurement
  enhanced_measurement: true,
  // Custom events
  custom_map: {
    'form_submit': 'interest_submission',
    'role_select': 'role_selection'
  }
});
```

### Uptime Monitoring
- **Vercel**: Built-in uptime monitoring
- **UptimeRobot**: External uptime monitoring
- **Pingdom**: Advanced monitoring with alerts

### Performance Monitoring
```javascript
// Core Web Vitals tracking
function trackWebVitals() {
  getCLS(console.log);
  getFID(console.log);
  getLCP(console.log);
}
```

## Backup & Recovery

### Code Backup
- **Primary**: GitHub repository
- **Backup**: Regular GitHub exports
- **Local**: Developer machine backups

### Data Backup (Future)
```bash
# Example PlanetScale backup
pscale backup create evolvewater-interests main

# Automated daily backups
pscale backup policy create evolvewater-interests \
  --retention-period=7d \
  --frequency=daily
```

### Recovery Procedures
1. **Code Recovery**: Restore from GitHub
2. **Data Recovery**: Restore from database backups
3. **DNS Recovery**: Update DNS if needed
4. **SSL Recovery**: Re-issue certificates if needed

## Security Maintenance

### SSL Certificates
- **Vercel**: Automatic SSL certificate management
- **Custom Domain**: Let's Encrypt integration
- **Renewal**: Automatic renewal process

### Security Updates
```bash
# Regular security audits
npm audit
npm audit fix

# Update dependencies
npm update
npm outdated

# Security scanning
snyk test
```

### Environment Security
```bash
# Rotate API keys regularly
# Update Vercel tokens
# Review access permissions
# Monitor for suspicious activity
```

## Performance Optimization

### Frontend Optimization
```bash
# Image optimization
imagemin src/images/* --out-dir=dist/images

# CSS optimization  
npm run build:css

# JavaScript optimization
npm run build:js
```

### API Optimization
```javascript
// Response caching
res.setHeader('Cache-Control', 'public, max-age=300');

// Compression
app.use(compression());

// Rate limiting
app.use(rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutes
  max: 100 // limit each IP to 100 requests per windowMs
}));
```

### CDN Configuration
```json
{
  "headers": [
    {
      "source": "/(.*)",
      "headers": [
        {
          "key": "Cache-Control",
          "value": "public, max-age=31536000, immutable"
        }
      ]
    }
  ]
}
```

## Maintenance Schedule

### Daily Tasks
- Monitor error logs
- Check uptime status
- Review performance metrics
- Monitor form submissions

### Weekly Tasks
- Review security alerts
- Update dependencies (patch versions)
- Performance audit with Lighthouse
- Backup verification

### Monthly Tasks
- Security audit and penetration testing
- Update dependencies (minor versions)
- Review analytics and usage patterns
- Capacity planning review

### Quarterly Tasks
- Major dependency updates
- Infrastructure review
- Disaster recovery testing
- Security policy review

## Troubleshooting Guide

### Common Issues

#### Deployment Failures
```bash
# Check deployment logs
vercel logs your-deployment-url

# Common fixes
rm -rf .vercel node_modules
npm install
vercel --prod
```

#### API Errors
```bash
# Check function logs
vercel logs --follow

# Debug locally
vercel dev
# Test API endpoint at localhost:3000/api/interest/submit
```

#### Performance Issues
```bash
# Lighthouse audit
npm install -g lighthouse
lighthouse https://your-site.vercel.app

# Bundle analysis
npm install -g webpack-bundle-analyzer
npx webpack-bundle-analyzer
```

### Error Resolution

#### 500 Internal Server Error
1. Check function logs in Vercel dashboard
2. Verify environment variables are set
3. Test locally with `vercel dev`
4. Check for syntax errors in API functions

#### Form Submission Failures
1. Verify CORS headers are correct
2. Check request payload format
3. Validate input sanitization
4. Test with different browsers

#### SSL/DNS Issues
1. Check domain configuration in Vercel
2. Verify DNS records point to Vercel
3. Force SSL certificate renewal
4. Check for mixed content warnings

## Scaling Considerations

### Traffic Scaling
- **Vercel**: Automatic scaling for serverless functions
- **CDN**: Global edge caching
- **Database**: Connection pooling and read replicas

### Cost Optimization
```bash
# Monitor usage
vercel usage

# Optimize function duration
# Reduce bundle size
# Implement caching strategies
```

### Performance Scaling
1. **Database Optimization**: Indexing, query optimization
2. **Caching Layer**: Redis for session management  
3. **CDN**: Static asset optimization
4. **Code Splitting**: Lazy loading for large features

## Rollback Procedures

### Vercel Rollback
```bash
# List deployments
vercel ls

# Promote previous deployment
vercel promote [deployment-id]
```

### Database Rollback (Future)
```bash
# Create database branch for rollback
pscale branch create evolvewater-interests rollback-$(date +%Y%m%d)

# Restore from backup
pscale backup restore backup-id --into-branch rollback-branch
```

### DNS Rollback
1. Update DNS records to previous IP
2. Wait for propagation (up to 48 hours)
3. Monitor traffic and errors
4. Verify functionality

## Emergency Procedures

### Site Down Emergency
1. **Check Status**: Verify if issue is widespread
2. **Quick Fix**: Attempt immediate resolution
3. **Rollback**: Revert to last known good deployment
4. **Communication**: Update status page/users
5. **Investigation**: Root cause analysis
6. **Post-Mortem**: Document lessons learned

### Security Incident
1. **Isolate**: Disconnect affected systems
2. **Assess**: Determine scope of breach
3. **Contain**: Prevent further damage
4. **Recover**: Restore from clean backups
5. **Learn**: Update security procedures

### Contact Information
```bash
# Emergency contacts
DEVELOPER: derek@example.com
DEVOPS: ops@example.com  
SECURITY: security@example.com
BUSINESS: business@example.com

# External services
VERCEL_SUPPORT: support@vercel.com
DNS_PROVIDER: support@your-dns-provider.com
```

## Documentation Updates

### When to Update Documentation
- Before major deployments
- After architecture changes
- When adding new features
- After incident resolution

### Documentation Review Schedule
- **Monthly**: Review accuracy
- **Quarterly**: Comprehensive update
- **Annually**: Complete restructure if needed

This deployment guide should be updated regularly to reflect current practices and infrastructure changes.