# Contributing to Evolvewater Interested Page

Thank you for your interest in contributing to the Evolvewater Interested Page project! This document provides guidelines and information for contributors.

## Table of Contents

- [Code of Conduct](#code-of-conduct)
- [Getting Started](#getting-started)
- [Development Workflow](#development-workflow)
- [Contributing Guidelines](#contributing-guidelines)
- [Pull Request Process](#pull-request-process)
- [Issue Reporting](#issue-reporting)
- [Documentation](#documentation)
- [Testing](#testing)
- [Style Guidelines](#style-guidelines)

## Code of Conduct

### Our Pledge

We are committed to providing a welcoming and inclusive environment for all contributors, regardless of age, body size, disability, ethnicity, sex characteristics, gender identity and expression, level of experience, education, socio-economic status, nationality, personal appearance, race, religion, or sexual identity and orientation.

### Expected Behavior

- Use welcoming and inclusive language
- Be respectful of differing viewpoints and experiences
- Gracefully accept constructive criticism
- Focus on what is best for the community
- Show empathy towards other community members

### Unacceptable Behavior

- Harassment, discrimination, or exclusionary behavior
- Trolling, insulting/derogatory comments, and personal attacks
- Public or private harassment
- Publishing others' private information without permission
- Other conduct that could reasonably be considered inappropriate

## Getting Started

### Prerequisites

- Node.js 18+ 
- npm or yarn
- Git
- Code editor (VS Code recommended)

### Initial Setup

1. **Fork the repository**
   ```bash
   # Fork on GitHub, then clone your fork
   git clone https://github.com/YOUR_USERNAME/evolvewater-interested-page.git
   cd evolvewater-interested-page
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Set up environment**
   ```bash
   cp .env.example .env.local
   # Edit .env.local with your configuration
   ```

4. **Start development server**
   ```bash
   npm run dev
   ```

5. **Verify setup**
   - Visit http://localhost:3000
   - Ensure form loads and basic functionality works

### Project Structure

```
├── api/                    # Serverless API functions
├── docs/                   # Documentation
├── References/             # Project references and planning
├── index.html             # Main application file
├── package.json           # Dependencies and scripts
├── vercel.json            # Deployment configuration
└── README.md              # Project overview
```

## Development Workflow

### Branching Strategy

We use GitFlow branching model:

- `main`: Production-ready code
- `develop`: Integration branch for new features
- `feature/[issue-number]-feature-name`: Individual features
- `bugfix/[issue-number]-bug-name`: Bug fixes
- `hotfix/[issue-number]-hotfix-name`: Critical production fixes

### Workflow Steps

1. **Create a branch**
   ```bash
   git checkout develop
   git pull origin develop
   git checkout -b feature/123-add-new-role-type
   ```

2. **Make your changes**
   - Write code following our [style guidelines](#style-guidelines)
   - Add tests for new functionality
   - Update documentation as needed

3. **Test your changes**
   ```bash
   npm run test
   npm run lint
   npm run build
   ```

4. **Commit your changes**
   ```bash
   git add .
   git commit -m "feat(form): add new role type for utility managers

   - Add new role option to form selection
   - Update validation to include new role
   - Add role description and icon
   
   Closes #123"
   ```

5. **Push and create pull request**
   ```bash
   git push origin feature/123-add-new-role-type
   # Create PR on GitHub
   ```

## Contributing Guidelines

### Types of Contributions

#### 🐛 Bug Reports
- Use the bug report template
- Include steps to reproduce
- Provide system information
- Add screenshots if applicable

#### ✨ Feature Requests
- Use the feature request template
- Explain the use case clearly
- Consider alternative solutions
- Provide mockups if helpful

#### 📝 Documentation
- Fix typos and clarify explanations
- Add missing documentation
- Update outdated information
- Improve code examples

#### 🔧 Code Contributions
- Bug fixes
- New features
- Performance improvements
- Refactoring
- Test coverage improvements

### Areas Where Help Is Needed

#### High Priority
- [ ] Database integration for form submissions
- [ ] User authentication and role management
- [ ] Email notification system
- [ ] Form analytics and reporting
- [ ] Accessibility improvements

#### Medium Priority
- [ ] Multi-language support (i18n)
- [ ] Advanced form validation
- [ ] File upload capability
- [ ] Export functionality for submissions
- [ ] Integration with CRM systems

#### Low Priority
- [ ] Dark mode theme
- [ ] Progressive Web App features
- [ ] Social media sharing
- [ ] Advanced animations
- [ ] Print stylesheets

## Pull Request Process

### Before Submitting

1. **Check existing issues**: Ensure your contribution isn't duplicate
2. **Create an issue**: Discuss major changes before implementing
3. **Read documentation**: Familiarize yourself with project conventions
4. **Test thoroughly**: Ensure your changes don't break existing functionality

### PR Requirements

#### Technical Requirements
- [ ] Code follows style guidelines
- [ ] All tests pass (`npm test`)
- [ ] Linting passes (`npm run lint`)
- [ ] Build succeeds (`npm run build`)
- [ ] No console errors or warnings
- [ ] Responsive design works on mobile/tablet/desktop

#### Documentation Requirements
- [ ] README updated if needed
- [ ] API documentation updated for new endpoints
- [ ] Code comments added for complex logic
- [ ] CHANGELOG.md updated

#### PR Description Template
```markdown
## Description
Brief description of changes

## Type of Change
- [ ] Bug fix
- [ ] New feature
- [ ] Breaking change
- [ ] Documentation update
- [ ] Refactoring

## Testing
- [ ] Unit tests pass
- [ ] Integration tests pass
- [ ] Manual testing completed
- [ ] Cross-browser testing completed

## Screenshots (if applicable)
Add screenshots for UI changes

## Checklist
- [ ] Code follows style guidelines
- [ ] Self-review completed
- [ ] Documentation updated
- [ ] Tests added/updated
```

### Review Process

1. **Automated Checks**: CI/CD pipeline runs automatically
2. **Code Review**: At least one maintainer reviews the code
3. **Testing**: Changes are tested in preview environment
4. **Approval**: Maintainer approves the PR
5. **Merge**: Changes are merged to develop/main branch

### Review Criteria

#### Functionality
- Does the code solve the intended problem?
- Are edge cases handled appropriately?
- Is error handling robust?

#### Code Quality
- Is the code readable and maintainable?
- Are functions and variables named clearly?
- Is the code DRY (Don't Repeat Yourself)?
- Are there any performance concerns?

#### Testing
- Are there adequate tests?
- Do all tests pass?
- Is the test coverage sufficient?

#### Documentation
- Is the code self-documenting?
- Are complex algorithms explained?
- Is API documentation updated?

## Issue Reporting

### Bug Reports

Use the following template:

```markdown
**Bug Description**
A clear description of the bug

**Steps to Reproduce**
1. Go to '...'
2. Click on '....'
3. Scroll down to '....'
4. See error

**Expected Behavior**
What you expected to happen

**Actual Behavior**
What actually happened

**Screenshots**
If applicable, add screenshots

**Environment:**
- OS: [e.g. macOS 12.0]
- Browser: [e.g. chrome 95.0]
- Device: [e.g. iPhone 12]

**Additional Context**
Any other context about the problem
```

### Feature Requests

```markdown
**Is your feature request related to a problem?**
A clear description of what the problem is

**Describe the solution you'd like**
A clear description of what you want to happen

**Describe alternatives you've considered**
Alternative solutions or features you've considered

**Use Cases**
Specific use cases where this would be helpful

**Additional context**
Add any other context or screenshots
```

### Security Issues

**Do not create public issues for security vulnerabilities.**

Instead:
1. Email security@evolvewater.ai
2. Include detailed description
3. Provide steps to reproduce
4. Wait for response before disclosure

## Documentation

### Documentation Standards

#### Code Documentation
- Use JSDoc comments for functions
- Include parameter types and descriptions
- Provide usage examples
- Document complex algorithms

```javascript
/**
 * Validates form submission data
 * @param {Object} data - The form submission data
 * @param {string} data.name - User's full name
 * @param {string} data.email - User's email address
 * @param {string} data.role - Selected role type
 * @returns {Promise<Object>} Validation result with errors if any
 * @throws {ValidationError} When required fields are missing
 * @example
 * const result = await validateSubmission({
 *   name: 'John Doe',
 *   email: 'john@example.com',
 *   role: 'contributor'
 * });
 */
async function validateSubmission(data) {
  // Implementation
}
```

#### README Updates
- Keep installation instructions current
- Update feature descriptions
- Maintain accurate API documentation
- Include troubleshooting section

#### Architecture Documentation
- Update docs/ARCHITECTURE.md for structural changes
- Document design decisions
- Explain trade-offs and alternatives
- Include diagrams for complex flows

## Testing

### Testing Strategy

#### Unit Tests
- Test individual functions
- Mock external dependencies
- Focus on edge cases
- Maintain high coverage

```javascript
// Example unit test
describe('validateSubmission', () => {
  it('should return valid for correct data', async () => {
    const data = {
      name: 'John Doe',
      email: 'john@example.com',
      role: 'contributor'
    };
    
    const result = await validateSubmission(data);
    
    expect(result.isValid).toBe(true);
    expect(result.errors).toHaveLength(0);
  });
  
  it('should return invalid for missing email', async () => {
    const data = {
      name: 'John Doe',
      role: 'contributor'
    };
    
    const result = await validateSubmission(data);
    
    expect(result.isValid).toBe(false);
    expect(result.errors).toContain('email is required');
  });
});
```

#### Integration Tests
- Test API endpoints
- Verify database interactions
- Test complete workflows
- Use realistic test data

#### E2E Tests
- Test user workflows
- Verify UI interactions
- Test across browsers
- Include accessibility testing

### Running Tests

```bash
# Run all tests
npm test

# Run tests in watch mode
npm run test:watch

# Run tests with coverage
npm run test:coverage

# Run specific test file
npm test -- --testPathPattern=form

# Run E2E tests
npm run test:e2e
```

## Style Guidelines

### JavaScript Style

Follow our ESLint configuration:

```javascript
// ✅ Good
const submitForm = async (formData) => {
  try {
    const response = await fetch('/api/submit', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(formData),
    });
    
    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }
    
    return await response.json();
  } catch (error) {
    console.error('Form submission error:', error);
    throw error;
  }
};

// ❌ Bad
function submitForm(formData,callback) {
  fetch('/api/submit',{method:'POST',body:JSON.stringify(formData)})
    .then(response=>response.json())
    .then(data=>callback(null,data))
    .catch(err=>callback(err));
}
```

### CSS Style

Follow our style guide in `docs/STYLE_GUIDE.md`:

```css
/* ✅ Good */
.form-container {
  display: flex;
  flex-direction: column;
  gap: var(--space-4);
  padding: var(--space-8);
  background: var(--color-pure-white);
  border-radius: 12px;
  box-shadow: 0 2px 10px rgba(0, 0, 0, 0.08);
}

.form-container__field {
  display: flex;
  flex-direction: column;
}

.form-container__label {
  font-size: 15px;
  font-weight: 500;
  color: var(--color-space-gray);
  margin-bottom: var(--space-2);
}

/* ❌ Bad */
.formcontainer{
  display:flex;
  flex-direction:column;
  gap:24px;
  padding:32px;
  background:#fff;
  border-radius:12px;
  box-shadow:0 2px 10px rgba(0,0,0,.08)
}
```

### HTML Style

```html
<!-- ✅ Good -->
<form class="interest-form" role="form" aria-labelledby="form-title">
  <h2 id="form-title" class="form-title">Interest Submission</h2>
  
  <div class="form-field">
    <label for="name" class="form-label">
      Full Name <span aria-label="required">*</span>
    </label>
    <input
      type="text"
      id="name"
      name="name"
      class="form-input"
      required
      aria-describedby="name-help"
    >
    <div id="name-help" class="form-help">
      Enter your full legal name
    </div>
  </div>
</form>

<!-- ❌ Bad -->
<form>
  <h2>Interest Submission</h2>
  <label>Name*</label>
  <input type="text" name="name" required>
</form>
```

### Commit Message Style

Use conventional commits format:

```bash
# Format: type(scope): description
#
# Types: feat, fix, docs, style, refactor, test, chore
# Scope: api, form, ui, docs, build, etc.

# Examples:
feat(form): add email validation with real-time feedback
fix(api): handle missing required fields gracefully  
docs(readme): update installation instructions
style(css): improve mobile responsiveness
refactor(validation): extract validation logic to separate module
test(api): add unit tests for form submission
chore(deps): update dependencies to latest versions
```

## Getting Help

### Communication Channels

- **GitHub Issues**: Bug reports and feature requests
- **GitHub Discussions**: General questions and ideas
- **Email**: security@evolvewater.ai (security issues only)

### Resources

- [Project Documentation](docs/)
- [Style Guide](docs/STYLE_GUIDE.md)
- [Architecture Overview](docs/ARCHITECTURE.md)
- [Best Practices](docs/BEST_PRACTICES.md)
- [Deployment Guide](docs/DEPLOYMENT.md)

### Mentorship

New contributors are welcome! If you're new to open source:

1. Start with "good first issue" labeled issues
2. Ask questions in GitHub Discussions
3. Request code review feedback
4. Join contributor onboarding sessions

## Recognition

Contributors will be recognized in:

- README.md contributors section
- Release notes for significant contributions
- Annual contributor appreciation posts
- Conference speaking opportunities (when available)

## License

By contributing to this project, you agree that your contributions will be licensed under the same license as the project (MIT License).

---

Thank you for contributing to the future of water utility digital transformation! 🌊