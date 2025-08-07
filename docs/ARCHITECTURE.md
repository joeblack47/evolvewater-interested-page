# Project Architecture & Code Structure

## Overview

The Evolvewater Interested Page is a modern, serverless web application built for collecting interest submissions for water utility digital transformation initiatives. The architecture follows JAMstack principles with static frontend hosting and serverless API functions.

## Technology Stack

### Frontend
- **HTML5**: Semantic markup with accessibility considerations
- **CSS3**: Modern CSS with custom properties, grid, and flexbox
- **Vanilla JavaScript**: No framework dependencies for lightweight performance
- **Design System**: Apple-inspired design language with custom components

### Backend
- **Vercel Functions**: Serverless Node.js functions for API endpoints
- **Node.js**: Runtime environment with ES modules
- **Express.js**: Minimal server framework for local development

### Hosting & Deployment
- **Vercel**: Static site hosting with serverless functions
- **GitHub**: Version control and source code management
- **Vercel CLI**: Deployment automation and management

## Project Structure

```
evolvewater-interested-page/
├── api/                          # Serverless functions
│   └── interest/
│       └── submit.js             # Form submission handler
├── docs/                         # Documentation
│   ├── ARCHITECTURE.md           # This file
│   ├── BEST_PRACTICES.md         # Development guidelines
│   ├── STYLE_GUIDE.md            # Design system documentation
│   └── DEPLOYMENT.md             # Deployment instructions
├── References/                   # Project references
│   ├── PROJECT_PLAN.md           # Initial project planning
│   ├── bosphorus_brand_guide.md  # Brand guidelines
│   └── evolvewater_about_page.html # Reference design
├── node_modules/                 # Dependencies
├── .git/                         # Git repository
├── .vercel/                      # Vercel deployment config
├── index.html                    # Main application entry point
├── package.json                  # Project configuration
├── package-lock.json             # Dependency lock file
├── server.js                     # Local development server
├── vercel.json                   # Vercel deployment configuration
├── start.sh                      # Production start script
├── start-dev.sh                  # Development start script
└── README.md                     # Project overview
```

## Architecture Patterns

### Frontend Architecture

#### Component-Based Structure
The frontend follows a component-based architecture using vanilla JavaScript:

```javascript
// Component structure example
class InterestForm {
  constructor(element) {
    this.element = element;
    this.state = {
      selectedRole: '',
      selectedInterests: []
    };
    this.init();
  }
  
  init() {
    this.bindEvents();
    this.setupValidation();
  }
  
  bindEvents() {
    // Event handling logic
  }
}
```

#### State Management
- **Local State**: Component-level state management
- **Form State**: Centralized form validation and submission
- **UI State**: Visual feedback and loading states

#### Event-Driven Architecture
```javascript
// Event delegation pattern
document.addEventListener('click', (e) => {
  if (e.target.matches('.role-card')) {
    handleRoleSelection(e.target);
  }
  
  if (e.target.matches('.interest-tag')) {
    handleInterestToggle(e.target);
  }
});
```

### API Architecture

#### RESTful Design
The API follows RESTful principles with clear resource endpoints:

```
POST /api/interest/submit    # Submit interest form
GET  /api/health            # Health check (future)
GET  /api/stats             # Submission statistics (future)
```

#### Request/Response Pattern
```javascript
// Standardized API response format
{
  "success": true|false,
  "message": "Human readable message",
  "data": {}, // Response payload
  "error": "Error details if success=false"
}
```

#### Validation Pipeline
```javascript
// Multi-layer validation
export default async function handler(req, res) {
  // 1. Method validation
  if (req.method !== 'POST') return methodNotAllowed(res);
  
  // 2. Input validation
  const validation = validateInput(req.body);
  if (!validation.isValid) return badRequest(res, validation.errors);
  
  // 3. Business logic validation
  const businessValidation = await validateBusinessRules(req.body);
  if (!businessValidation.isValid) return businessError(res);
  
  // 4. Process request
  return await processSubmission(req, res);
}
```

## Data Flow

### Form Submission Flow

```mermaid
graph TD
    A[User fills form] --> B[Client-side validation]
    B --> C{Valid?}
    C -->|No| D[Show validation errors]
    C -->|Yes| E[Show loading state]
    E --> F[Submit to API]
    F --> G[Server-side validation]
    G --> H{Valid?}
    H -->|No| I[Return error response]
    H -->|Yes| J[Process submission]
    J --> K[Log submission]
    K --> L[Return success response]
    L --> M[Show thank you page]
    I --> N[Show error message]
```

### Component Communication

```javascript
// Event-based communication pattern
class FormComponent {
  onRoleSelected(role) {
    this.emit('role-selected', { role });
    this.updateUI(role);
  }
}

class FormValidator {
  constructor() {
    this.on('role-selected', this.validateRole.bind(this));
  }
  
  validateRole(data) {
    // Validation logic
  }
}
```

## Security Architecture

### Input Validation
```javascript
// Multi-layer input validation
function validateSubmission(data) {
  // 1. Schema validation
  const schema = {
    name: { required: true, type: 'string', maxLength: 100 },
    email: { required: true, type: 'email' },
    role: { required: true, enum: VALID_ROLES }
  };
  
  // 2. Sanitization
  const sanitized = sanitizeInput(data);
  
  // 3. Business rule validation
  const businessRules = validateBusinessRules(sanitized);
  
  return { isValid: true, data: sanitized };
}
```

### XSS Prevention
```javascript
// Input sanitization
function sanitizeInput(input) {
  if (typeof input !== 'string') return input;
  
  return input
    .trim()
    .replace(/<script\b[^<]*(?:(?!<\/script>)<[^<]*)*<\/script>/gi, '')
    .replace(/[<>]/g, '')
    .substring(0, 1000);
}
```

### CORS Configuration
```javascript
// CORS headers for API security
res.setHeader('Access-Control-Allow-Origin', '*');
res.setHeader('Access-Control-Allow-Methods', 'GET,POST,OPTIONS');
res.setHeader('Access-Control-Allow-Headers', 'Content-Type');
```

## Performance Architecture

### Frontend Optimization
- **Critical CSS**: Inlined critical styles for faster first paint
- **Resource Hints**: Preload and prefetch for better performance
- **Image Optimization**: Responsive images with modern formats
- **JavaScript Optimization**: Minified and compressed code

### Backend Optimization
- **Serverless Functions**: Auto-scaling based on demand
- **Cold Start Optimization**: Minimal dependencies for faster startup
- **Response Caching**: Appropriate cache headers
- **Error Handling**: Graceful degradation for better UX

## Deployment Architecture

### Vercel Configuration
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

### Environment Management
```javascript
// Environment-specific configuration
const config = {
  development: {
    apiUrl: 'http://localhost:3000/api',
    logLevel: 'debug'
  },
  production: {
    apiUrl: '/api',
    logLevel: 'error'
  }
};
```

## Error Handling Architecture

### Client-Side Error Handling
```javascript
// Centralized error handling
class ErrorHandler {
  static handleAPIError(error) {
    console.error('API Error:', error);
    
    if (error.status === 400) {
      this.showValidationError(error.message);
    } else if (error.status >= 500) {
      this.showServerError();
    } else {
      this.showGenericError();
    }
  }
  
  static showValidationError(message) {
    // Show user-friendly validation error
  }
}
```

### Server-Side Error Handling
```javascript
// Structured error responses
function createErrorResponse(status, message, details = null) {
  return {
    success: false,
    message,
    error: details,
    timestamp: new Date().toISOString()
  };
}
```

## Testing Architecture

### Test Structure (Future Implementation)
```
tests/
├── unit/              # Unit tests
│   ├── api/           # API function tests
│   └── frontend/      # Frontend component tests
├── integration/       # Integration tests
│   └── api.test.js    # API integration tests
├── e2e/              # End-to-end tests
│   └── form.test.js   # Form submission flow
└── fixtures/         # Test data
```

### Testing Strategy
1. **Unit Tests**: Test individual functions and components
2. **Integration Tests**: Test API endpoints and data flow
3. **E2E Tests**: Test complete user workflows
4. **Visual Regression Tests**: Ensure UI consistency

## Monitoring & Observability

### Logging Strategy
```javascript
// Structured logging
const logger = {
  info: (message, context = {}) => {
    console.log(JSON.stringify({
      level: 'info',
      message,
      timestamp: new Date().toISOString(),
      ...context
    }));
  },
  
  error: (message, error, context = {}) => {
    console.error(JSON.stringify({
      level: 'error',
      message,
      error: error.stack,
      timestamp: new Date().toISOString(),
      ...context
    }));
  }
};
```

### Performance Monitoring
- **Core Web Vitals**: Monitor LCP, FID, CLS
- **API Response Times**: Track function execution duration
- **Error Rates**: Monitor error frequency and types
- **User Analytics**: Track form completion and abandonment rates

## Scalability Considerations

### Current Limitations
- No database for submission storage
- No authentication/authorization system
- No rate limiting implementation
- Basic error handling and monitoring

### Future Scalability Plans
1. **Database Integration**: Add database for submission storage
2. **User Management**: Implement user accounts and roles
3. **Rate Limiting**: Add API rate limiting and abuse prevention
4. **Caching Layer**: Implement Redis for session management
5. **CDN Integration**: Add CDN for global performance
6. **Load Balancing**: Implement load balancing for high availability

## Security Considerations

### Current Security Measures
- Input validation and sanitization
- CORS configuration
- HTTPS enforcement
- Environment variable protection

### Future Security Enhancements
1. **Authentication**: JWT-based authentication system
2. **Authorization**: Role-based access control
3. **Rate Limiting**: API throttling and abuse prevention
4. **Security Headers**: CSP, HSTS, and other security headers
5. **Vulnerability Scanning**: Regular security audits
6. **Data Encryption**: Encrypt sensitive data at rest and in transit