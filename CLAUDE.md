# Claude Code Instructions

This file contains specific instructions for Claude Code when working on this project. All AI assistants making changes to this codebase MUST follow these guidelines.

## Project Context

This is the **Evolvewater Interested Page** - a professional landing page for collecting interest in water utility digital transformation initiatives. The project combines Project 13, Effective Utility Management (EUM), and AI governance principles.

## Mandatory Guidelines

### 🚨 CRITICAL: Always Follow Project Documentation

Before making ANY changes, Claude Code must:

1. **Review Documentation First**: Always check the relevant documentation:
   - `docs/BEST_PRACTICES.md` - For all code changes
   - `docs/ARCHITECTURE.md` - For structural changes  
   - `docs/STYLE_GUIDE.md` - For UI/design changes
   - `CONTRIBUTING.md` - For workflow and standards

2. **Follow Architecture Patterns**: Maintain the established patterns documented in `docs/ARCHITECTURE.md`
   - Component-based frontend structure
   - Event-driven architecture
   - RESTful API design
   - Standardized error handling

3. **Adhere to Code Quality Standards**: Every code change must meet the standards in `docs/BEST_PRACTICES.md`
   - Input validation and sanitization
   - Proper error handling with try-catch blocks
   - Single responsibility principle
   - Security best practices

## Code Change Requirements

### JavaScript/Node.js Changes
```javascript
// ✅ ALWAYS follow this pattern for API functions
export default async function handler(req, res) {
  try {
    // 1. Method validation
    if (req.method !== 'POST') {
      return res.status(405).json({
        success: false,
        message: 'Method not allowed'
      });
    }

    // 2. Input validation
    const validation = validateInput(req.body);
    if (!validation.isValid) {
      return res.status(400).json({
        success: false,
        message: 'Missing required fields',
        error: validation.errors
      });
    }

    // 3. Process request
    const result = await processRequest(req.body);
    
    // 4. Return standardized response
    return res.status(200).json({
      success: true,
      data: result
    });
  } catch (error) {
    console.error('Error:', error);
    return res.status(500).json({
      success: false,
      message: 'Internal server error'
    });
  }
}
```

### HTML/CSS Changes
```html
<!-- ✅ ALWAYS use semantic HTML with proper accessibility -->
<section class="form-section" aria-labelledby="form-title">
  <h2 id="form-title" class="font-h2 text-space-gray">Form Title</h2>
  <form class="interest-form" role="form">
    <div class="form-field">
      <label for="input-id" class="form-label">
        Field Label <span aria-label="required">*</span>
      </label>
      <input
        type="text"
        id="input-id"
        name="fieldName"
        class="input"
        required
        aria-describedby="input-help"
      >
      <div id="input-help" class="form-help">
        Helpful description
      </div>
    </div>
  </form>
</section>
```

```css
/* ✅ ALWAYS use CSS custom properties and follow naming conventions */
.component {
  /* Use design system variables */
  padding: var(--space-8);
  background: var(--color-pure-white);
  border-radius: 12px;
  
  /* Mobile-first responsive design */
  font-size: var(--font-body);
  line-height: 1.47;
}

@media (min-width: 768px) {
  .component {
    padding: var(--space-12);
  }
}
```

## Design System Compliance

### Colors - ONLY use these defined variables:
```css
/* Primary Colors */
--color-aqua-bright: #007AFF;      /* Primary actions */
--color-ai-mint: #34D399;         /* AI/tech features */
--color-mars-coral: #FF6B6B;      /* Mars initiative */
--color-space-gray: #374151;      /* Primary text */

/* Neutrals */
--color-pure-white: #FFFFFF;      /* Backgrounds */
--color-cloud-white: #F9F9F9;     /* Light backgrounds */
--color-light-silver: #F3F4F6;    /* Subtle backgrounds */
--color-silver: #9CA3AF;          /* Secondary text */
```

### Typography - ONLY use these defined classes:
```css
.font-hero     /* 56px - Hero headlines */
.font-h1       /* 48px - Section titles */
.font-h2       /* 36px - Subsection titles */
.font-h3       /* 28px - Component titles */
.font-large    /* 19px - Lead paragraphs */
.font-body     /* 17px - Standard text */
.font-callout  /* 16px - Secondary info */
.font-subhead  /* 15px - Form labels */
```

### Spacing - ONLY use these defined variables:
```css
--space-1: 4px;    --space-2: 8px;    --space-3: 12px;   --space-4: 16px;
--space-6: 24px;   --space-8: 32px;   --space-12: 48px;  --space-16: 64px;
```

## Security Requirements

### Input Validation - ALWAYS implement:
```javascript
// ✅ REQUIRED for all user inputs
function validateInput(data) {
  const errors = [];
  
  // Required field validation
  if (!data.name?.trim()) errors.push('Name is required');
  if (!data.email?.trim()) errors.push('Email is required');
  
  // Format validation
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (data.email && !emailRegex.test(data.email)) {
    errors.push('Invalid email format');
  }
  
  // Sanitization
  const sanitized = {
    name: sanitizeString(data.name),
    email: sanitizeString(data.email)
  };
  
  return { isValid: errors.length === 0, errors, data: sanitized };
}

function sanitizeString(input) {
  if (typeof input !== 'string') return input;
  return input
    .trim()
    .replace(/<script\b[^<]*(?:(?!<\/script>)<[^<]*)*<\/script>/gi, '')
    .replace(/[<>]/g, '')
    .substring(0, 1000);
}
```

## Accessibility Requirements

### ALWAYS Include:
- Semantic HTML elements (`<section>`, `<article>`, `<nav>`, `<header>`)
- Proper ARIA labels and descriptions
- Focus management and keyboard navigation
- Alt text for images
- Proper heading hierarchy (h1 → h2 → h3)
- Color contrast ratios of 4.5:1 minimum

### Form Accessibility:
```html
<!-- ✅ REQUIRED pattern for all forms -->
<form role="form" aria-labelledby="form-title">
  <fieldset>
    <legend>Section Title</legend>
    <div class="form-field">
      <label for="field-id">
        Field Label <span aria-label="required">*</span>
      </label>
      <input
        type="text"
        id="field-id"
        name="fieldName"
        required
        aria-describedby="field-help field-error"
      >
      <div id="field-help" class="form-help">Help text</div>
      <div id="field-error" class="error-message" role="alert">Error message</div>
    </div>
  </fieldset>
</form>
```

## Performance Requirements

### ALWAYS Implement:
- Mobile-first responsive design
- Lazy loading for non-critical resources  
- Efficient CSS selectors (max 3 levels deep)
- Minimized HTTP requests
- Proper caching headers for static assets
- Image optimization with modern formats

### JavaScript Performance:
```javascript
// ✅ Use event delegation for dynamic content
document.addEventListener('click', (e) => {
  if (e.target.matches('.interest-tag')) {
    handleInterestSelection(e.target);
  }
});

// ✅ Debounce user input
const debouncedValidation = debounce(validateForm, 300);
```

## Error Handling Requirements

### Client-Side Error Handling:
```javascript
// ✅ REQUIRED pattern for all API calls
async function submitForm(data) {
  try {
    const response = await fetch('/api/interest/submit', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data)
    });
    
    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }
    
    return await response.json();
  } catch (error) {
    console.error('Submission error:', error);
    showUserFriendlyError('Unable to submit form. Please try again.');
    throw error;
  }
}
```

### Server-Side Error Handling:
```javascript
// ✅ REQUIRED pattern for all API functions
try {
  // Process request
  const result = await processSubmission(data);
  return res.status(200).json({ success: true, data: result });
} catch (error) {
  console.error('❌ Processing error:', error);
  return res.status(500).json({
    success: false,
    message: 'Internal server error',
    error: process.env.NODE_ENV === 'development' ? error.message : undefined
  });
}
```

## File Structure Requirements

### ALWAYS Maintain:
```
├── api/                    # Serverless functions only
│   └── interest/
│       └── submit.js       # Follow established pattern
├── docs/                   # Documentation (never modify without explicit request)
├── index.html             # Main application (maintain current structure)
├── package.json           # Dependencies and scripts
├── vercel.json            # Deployment config
└── README.md              # Project overview
```

## Testing Requirements

### ALWAYS Include Tests for:
- New API endpoints
- Form validation logic  
- User interaction handlers
- Error handling scenarios

```javascript
// ✅ REQUIRED test structure
describe('API Endpoint', () => {
  it('should validate required fields', async () => {
    const response = await request(app)
      .post('/api/interest/submit')
      .send({ name: 'Test' }); // Missing email
    
    expect(response.status).toBe(400);
    expect(response.body.success).toBe(false);
    expect(response.body.error).toContain('email');
  });
});
```

## GitHub Synchronization Requirements

### 🔄 MANDATORY: GitHub Repository Sync

This codebase MUST be synchronized with the GitHub repository at: https://github.com/joeblack47/evolvewater-interested-page

### GitHub Best Practices - ALWAYS Follow:

1. **Branching Strategy**:
   - NEVER commit directly to `main` branch
   - Create feature branches with descriptive names: `feature/add-validation`, `fix/form-submission`, `docs/update-readme`
   - Branch from latest `main` before starting work
   - Keep branches focused on single features/fixes

2. **Commit Standards**:
   ```bash
   # ✅ REQUIRED commit message format
   <type>: <short description>
   
   [optional body with more details]
   
   # Types: feat, fix, docs, style, refactor, test, chore
   # Examples:
   feat: add email validation to interest form
   fix: resolve form submission error handling
   docs: update API documentation
   ```

3. **Pull Request Requirements**:
   - Create PR with descriptive title and body
   - Reference any related issues
   - Ensure all checks pass before merging
   - Request review when needed
   - Use PR template if available

4. **Before Pushing Code**:
   ```bash
   # ✅ ALWAYS run these checks before pushing
   git status                    # Check changed files
   git diff                       # Review changes
   npm test                       # Run tests if available
   git pull origin main          # Get latest changes
   git push origin <branch-name> # Push to feature branch
   ```

5. **Sync Workflow**:
   ```bash
   # ✅ REQUIRED workflow for changes
   1. git checkout main
   2. git pull origin main
   3. git checkout -b feature/your-feature-name
   4. # Make your changes
   5. git add .
   6. git commit -m "type: description"
   7. git push -u origin feature/your-feature-name
   8. # Create PR on GitHub
   ```

6. **Conflict Resolution**:
   - Always pull latest `main` before creating PR
   - Resolve conflicts locally, test thoroughly
   - Never force push to shared branches
   - Communicate with team during conflict resolution

7. **Protected Files**:
   - `.github/workflows/*` - CI/CD workflows (modify with caution)
   - `vercel.json` - Deployment configuration
   - Security-sensitive files require extra review

8. **Issue Tracking**:
   - Link commits to issues using `#issue-number`
   - Close issues automatically with `Fixes #issue-number` in PR description
   - Keep issues updated with progress

9. **Code Review Checklist**:
   - [ ] Code follows project guidelines
   - [ ] Tests pass locally
   - [ ] No console errors
   - [ ] Security best practices followed
   - [ ] Documentation updated if needed
   - [ ] PR description is clear and complete

10. **Emergency Hotfix Protocol**:
    ```bash
    # For critical production fixes only
    git checkout main
    git pull origin main
    git checkout -b hotfix/critical-issue
    # Make minimal fix
    git push -u origin hotfix/critical-issue
    # Create PR marked as HOTFIX
    ```

### GitHub Actions & CI/CD:
- All pushes trigger automated checks
- PRs must pass all checks before merge
- Monitor Actions tab for build status
- Fix failing checks immediately

### Repository Maintenance:
- Keep branches clean - delete after merge
- Use GitHub Issues for tracking work
- Maintain clear PR descriptions
- Regular dependency updates via Dependabot

## Forbidden Actions

### ❌ NEVER Do These:
1. **Break existing functionality** - Always test changes thoroughly
2. **Ignore accessibility** - Every UI change must meet WCAG 2.1 AA
3. **Use inline styles** - Always use CSS classes and custom properties
4. **Skip input validation** - All user input must be validated and sanitized  
5. **Hardcode values** - Use configuration variables and design system tokens
6. **Modify documentation without permission** - Documentation changes require explicit approval
7. **Change project structure** - Maintain established file organization
8. **Remove error handling** - All functions must have proper error handling
9. **Ignore responsive design** - All changes must work on mobile/tablet/desktop
10. **Skip security measures** - Every input and API endpoint must be secured
11. **Push directly to main branch** - Always use feature branches and PRs
12. **Force push to shared branches** - Preserve commit history
13. **Commit sensitive data** - Use environment variables for secrets
14. **Ignore failing CI/CD checks** - Fix issues before merging
15. **Skip GitHub sync requirements** - All changes must go through proper Git workflow

## Code Review Self-Check

Before finalizing any changes, Claude Code must verify:

### Functionality ✅
- [ ] Code solves the intended problem
- [ ] Edge cases are handled appropriately  
- [ ] Error handling is robust and user-friendly
- [ ] No breaking changes to existing features

### Code Quality ✅
- [ ] Code is readable and maintainable
- [ ] Functions and variables are clearly named
- [ ] Code follows DRY principles
- [ ] Performance implications considered

### Design Compliance ✅
- [ ] Uses only approved colors from design system
- [ ] Typography follows defined scale
- [ ] Spacing uses defined variables
- [ ] Responsive design works on all devices

### Security ✅
- [ ] All inputs are validated and sanitized
- [ ] No sensitive data is exposed
- [ ] Proper CORS headers are set
- [ ] Authentication/authorization (when applicable)

### Accessibility ✅
- [ ] Semantic HTML is used
- [ ] ARIA labels are included where needed
- [ ] Color contrast meets 4.5:1 minimum
- [ ] Keyboard navigation works properly
- [ ] Screen reader compatibility verified

## Emergency Override

If the project documentation conflicts with user requirements, Claude Code should:

1. **Flag the conflict** explicitly in the response
2. **Recommend following documentation** unless user explicitly overrides
3. **Document the deviation** if user insists on different approach
4. **Suggest updating documentation** to reflect the change

## Updates to This File

This CLAUDE.md file should be updated when:
- Project documentation is significantly changed
- New architectural patterns are established
- Security requirements are updated
- Design system is modified

**Last Updated**: $(date)
**Version**: 1.0

---

**⚠️ IMPORTANT**: Failure to follow these guidelines may result in code that doesn't meet project standards, breaks existing functionality, or creates security vulnerabilities. When in doubt, ask the user for clarification rather than making assumptions.