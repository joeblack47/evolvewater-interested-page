# Design System & Style Guide

## Overview

The Evolvewater design system is inspired by Apple's Human Interface Guidelines, emphasizing clarity, deference, and depth. It creates a cohesive visual language that supports the water utility industry's professional needs while maintaining modern, accessible design standards.

## Brand Identity

### Mission
To create intuitive, professional interfaces that help water utility professionals collaborate effectively on digital transformation initiatives.

### Design Principles
1. **Clarity**: Content is paramount, visual elements support understanding
2. **Accessibility**: Inclusive design that works for everyone
3. **Consistency**: Unified experience across all touchpoints
4. **Professionalism**: Trustworthy, industry-appropriate visual design
5. **Performance**: Lightweight, fast-loading experiences

## Color System

### Primary Palette

```css
:root {
  /* Core Brand Colors */
  --color-aqua-bright: #007AFF;      /* Primary action color */
  --color-ai-mint: #34D399;         /* AI/technology accent */
  --color-mars-coral: #FF6B6B;      /* Mars initiative accent */
  --color-space-gray: #374151;      /* Primary text color */
  
  /* Neutral Colors */
  --color-pure-white: #FFFFFF;      /* Pure background */
  --color-cloud-white: #F9F9F9;     /* Light background */
  --color-light-silver: #F3F4F6;    /* Subtle backgrounds */
  --color-silver: #9CA3AF;          /* Secondary text */
  
  /* Functional Colors */
  --color-success: #10B981;         /* Success states */
  --color-warning: #F59E0B;         /* Warning states */
  --color-error: #EF4444;           /* Error states */
  --color-info: #3B82F6;            /* Information states */
}
```

### Color Usage Guidelines

#### Primary Colors
- **Aqua Bright (`#007AFF`)**: Primary CTAs, links, active states, focus indicators
- **AI Mint (`#34D399`)**: Technology features, AI-related content, success states
- **Mars Coral (`#FF6B6B`)**: Mars initiative content, premium features, highlights
- **Space Gray (`#374151`)**: Body text, headings, primary content

#### Neutral Colors
- **Pure White (`#FFFFFF`)**: Card backgrounds, modal overlays, primary surfaces
- **Cloud White (`#F9F9F9`)**: Page backgrounds, subtle section separators
- **Light Silver (`#F3F4F6`)**: Input backgrounds, disabled states, borders
- **Silver (`#9CA3AF`)**: Secondary text, placeholder text, inactive states

### Gradients

```css
/* Primary Gradients */
.gradient-hero {
  background: linear-gradient(135deg, #FFFFFF 0%, #F9F9F9 100%);
}

.gradient-section {
  background: linear-gradient(135deg, #F9F9F9 0%, #E3F2FD 100%);
}

.gradient-mars {
  background: linear-gradient(135deg, #FF6B6B 0%, #8B5CF6 100%);
}

/* Text Gradients */
.text-gradient-ai {
  background: linear-gradient(135deg, #34D399, #007AFF);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
}

.text-gradient-mars {
  background: linear-gradient(135deg, #FF6B6B, #8B5CF6);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
}
```

## Typography

### Font Family

```css
body {
  font-family: -apple-system, 'SF Pro Text', 'Inter', sans-serif;
}

/* Display Text */
.display-text {
  font-family: -apple-system, 'SF Pro Display', 'Inter', sans-serif;
}
```

### Type Scale

```css
/* Typography Scale */
.font-hero     { font-size: 56px; line-height: 1.1; font-weight: 300; }  /* 56px */
.font-h1       { font-size: 48px; line-height: 1.1; font-weight: 500; }  /* 48px */
.font-h2       { font-size: 36px; line-height: 1.17; font-weight: 400; } /* 36px */
.font-h3       { font-size: 28px; line-height: 1.21; font-weight: 500; } /* 28px */
.font-large    { font-size: 19px; line-height: 1.47; font-weight: 400; } /* 19px */
.font-body     { font-size: 17px; line-height: 1.47; font-weight: 400; } /* 17px */
.font-callout  { font-size: 16px; line-height: 1.5; font-weight: 400; }  /* 16px */
.font-subhead  { font-size: 15px; line-height: 1.47; font-weight: 500; } /* 15px */
.font-caption  { font-size: 14px; line-height: 1.43; font-weight: 400; } /* 14px */

/* Responsive Typography */
@media (max-width: 768px) {
  .font-hero { font-size: 36px; }
  .font-h1   { font-size: 32px; }
  .font-h2   { font-size: 28px; }
}
```

### Typography Usage

#### Headings
- **Hero (56px)**: Landing page primary headlines
- **H1 (48px)**: Section headlines, page titles
- **H2 (36px)**: Subsection titles, card headers
- **H3 (28px)**: Component titles, form sections

#### Body Text
- **Large (19px)**: Lead paragraphs, important descriptions
- **Body (17px)**: Standard paragraph text, form labels
- **Callout (16px)**: Secondary information, captions
- **Subhead (15px)**: Form labels, metadata
- **Caption (14px)**: Fine print, timestamps

## Spacing System

### Spacing Scale

```css
:root {
  /* Spacing Scale (8px base unit) */
  --space-1: 4px;    /* 0.25rem */
  --space-2: 8px;    /* 0.5rem */
  --space-3: 12px;   /* 0.75rem */
  --space-4: 16px;   /* 1rem */
  --space-6: 24px;   /* 1.5rem */
  --space-8: 32px;   /* 2rem */
  --space-12: 48px;  /* 3rem */
  --space-16: 64px;  /* 4rem */
  --space-20: 80px;  /* 5rem */
}
```

### Spacing Usage

#### Margin Utilities
```css
.mb-2  { margin-bottom: var(--space-2); }   /* 8px */
.mb-3  { margin-bottom: var(--space-3); }   /* 12px */
.mb-4  { margin-bottom: var(--space-4); }   /* 16px */
.mb-6  { margin-bottom: var(--space-6); }   /* 24px */
.mb-8  { margin-bottom: var(--space-8); }   /* 32px */
.mb-12 { margin-bottom: var(--space-12); }  /* 48px */
```

#### Padding System
- **Component Padding**: 16px mobile, 32px desktop
- **Section Padding**: 60px mobile, 80px desktop
- **Container Padding**: 16px mobile, 24px desktop

## Layout System

### Grid System

```css
/* Container */
.container {
  max-width: 1200px;
  margin: 0 auto;
  padding: 0 var(--space-6); /* 24px */
}

/* Grid Layouts */
.grid {
  display: grid;
  gap: var(--space-6); /* 24px */
}

.grid-2 { grid-template-columns: repeat(2, 1fr); }
.grid-3 { grid-template-columns: repeat(3, 1fr); }

/* Responsive Grid */
@media (max-width: 768px) {
  .container { padding: 0 var(--space-4); } /* 16px */
  .grid-2, .grid-3 { grid-template-columns: 1fr; }
}
```

### Breakpoints

```css
/* Mobile First Breakpoints */
:root {
  --bp-sm: 640px;   /* Small tablets */
  --bp-md: 768px;   /* Tablets */
  --bp-lg: 1024px;  /* Small laptops */
  --bp-xl: 1280px;  /* Desktop */
  --bp-2xl: 1536px; /* Large desktop */
}

/* Usage */
@media (min-width: 768px) {
  /* Tablet and up styles */
}

@media (min-width: 1024px) {
  /* Desktop and up styles */
}
```

## Components

### Buttons

```css
/* Base Button */
.btn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  padding: var(--space-4) var(--space-8); /* 16px 32px */
  border-radius: 8px;
  font-size: 17px;
  font-weight: 500;
  text-decoration: none;
  transition: all 0.2s ease;
  border: none;
  cursor: pointer;
}

/* Button Variants */
.btn-primary {
  background: var(--color-aqua-bright);
  color: var(--color-pure-white);
}

.btn-primary:hover {
  background: #0056CC;
  transform: translateY(-1px);
}

.btn-secondary {
  background: var(--color-light-silver);
  color: var(--color-space-gray);
}

.btn-secondary:hover {
  background: #E3F2FD;
}

/* Button States */
.btn:disabled {
  opacity: 0.5;
  cursor: not-allowed;
}

.btn:focus {
  outline: 2px solid var(--color-aqua-bright);
  outline-offset: 2px;
}
```

### Cards

```css
.card {
  background: var(--color-pure-white);
  border-radius: 12px;
  padding: var(--space-8); /* 32px */
  box-shadow: 0 2px 10px rgba(0, 0, 0, 0.08);
  border: 1px solid rgba(243, 244, 246, 0.5);
  transition: all 0.2s ease;
}

.card:hover {
  transform: translateY(-4px);
  box-shadow: 0 8px 30px rgba(0, 0, 0, 0.12);
}

.card.selected {
  border: 2px solid var(--color-aqua-bright);
  background: #E3F2FD;
}

/* Responsive Cards */
@media (max-width: 768px) {
  .card {
    padding: var(--space-4); /* 16px */
    border-radius: 8px;
  }
}
```

### Form Elements

```css
/* Input Fields */
.input {
  width: 100%;
  padding: var(--space-3) var(--space-4); /* 12px 16px */
  border: 1px solid var(--color-light-silver);
  border-radius: 8px;
  font-size: 17px;
  background: var(--color-cloud-white);
  transition: border-color 0.2s ease, background-color 0.2s ease;
}

.input:focus {
  outline: none;
  border-color: var(--color-aqua-bright);
  background: var(--color-pure-white);
}

/* Textarea */
.textarea {
  width: 100%;
  padding: var(--space-4); /* 16px */
  border: 1px solid var(--color-light-silver);
  border-radius: 8px;
  font-size: 17px;
  background: var(--color-cloud-white);
  resize: vertical;
  min-height: 120px;
  font-family: inherit;
  transition: border-color 0.2s ease, background-color 0.2s ease;
}

/* Select */
.select {
  width: 100%;
  padding: var(--space-3) var(--space-4); /* 12px 16px */
  border: 1px solid var(--color-light-silver);
  border-radius: 8px;
  font-size: 17px;
  background: var(--color-cloud-white);
  transition: border-color 0.2s ease, background-color 0.2s ease;
}

/* Form Labels */
.label {
  font-size: 15px;
  font-weight: 500;
  color: var(--color-space-gray);
  display: block;
  margin-bottom: var(--space-2); /* 8px */
}
```

### Interactive Elements

```css
/* Interest Tags */
.interest-tag {
  padding: var(--space-2) var(--space-4); /* 8px 16px */
  background: var(--color-light-silver);
  border-radius: 20px;
  font-size: 14px;
  color: var(--color-silver);
  cursor: pointer;
  transition: all 0.2s ease;
  border: none;
  display: inline-block;
  margin: var(--space-1); /* 4px */
}

.interest-tag.selected {
  background: var(--color-aqua-bright);
  color: var(--color-pure-white);
}

.interest-tag:hover:not(.selected) {
  background: var(--color-ai-mint);
  color: var(--color-pure-white);
}

/* Role Icons */
.role-icon {
  width: 48px;
  height: 48px;
  margin: 0 auto var(--space-4); /* 0 auto 16px */
  background: linear-gradient(135deg, var(--color-aqua-bright), var(--color-ai-mint));
  border-radius: 12px;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 24px;
}

.role-icon.mars {
  background: linear-gradient(135deg, var(--color-mars-coral), #8B5CF6);
}
```

## Animation System

### Transitions

```css
/* Standard Transitions */
:root {
  --transition-fast: 0.15s ease;
  --transition-base: 0.2s ease;
  --transition-slow: 0.3s ease;
}

/* Hover Effects */
.hover-lift {
  transition: transform var(--transition-base);
}

.hover-lift:hover {
  transform: translateY(-2px);
}

/* Focus Effects */
.focus-ring:focus {
  outline: 2px solid var(--color-aqua-bright);
  outline-offset: 2px;
}
```

### Loading States

```css
/* Loading Spinner */
.loading-spinner {
  width: 20px;
  height: 20px;
  border: 2px solid var(--color-light-silver);
  border-top: 2px solid var(--color-aqua-bright);
  border-radius: 50%;
  animation: spin 1s linear infinite;
  margin-right: var(--space-2); /* 8px */
}

@keyframes spin {
  0% { transform: rotate(0deg); }
  100% { transform: rotate(360deg); }
}

/* Float Animation */
.animate-float {
  animation: float 3s ease-in-out infinite;
}

@keyframes float {
  0%, 100% { transform: translateY(0px); }
  50% { transform: translateY(-10px); }
}
```

## Accessibility Guidelines

### Color Accessibility

#### Contrast Ratios
- **Normal text**: 4.5:1 minimum contrast ratio
- **Large text (18px+)**: 3:1 minimum contrast ratio
- **UI components**: 3:1 minimum contrast ratio

#### Color-blind Considerations
- Never rely solely on color to convey information
- Use icons, patterns, or text alongside color
- Test with color-blind simulators

### Focus Management

```css
/* Focus Indicators */
.focus-visible {
  outline: 2px solid var(--color-aqua-bright);
  outline-offset: 2px;
}

/* Skip Links */
.skip-link {
  position: absolute;
  top: -40px;
  left: 6px;
  background: var(--color-aqua-bright);
  color: var(--color-pure-white);
  padding: 8px;
  border-radius: 4px;
  text-decoration: none;
  z-index: 1000;
}

.skip-link:focus {
  top: 6px;
}
```

### Semantic HTML

```html
<!-- ✅ Good: Semantic structure -->
<main>
  <section aria-labelledby="hero-title">
    <h1 id="hero-title">Page Title</h1>
    <p>Description content</p>
  </section>
  
  <section aria-labelledby="form-title">
    <h2 id="form-title">Contact Form</h2>
    <form role="form">
      <fieldset>
        <legend>Personal Information</legend>
        <!-- Form fields -->
      </fieldset>
    </form>
  </section>
</main>
```

## Responsive Design

### Mobile-First Approach

```css
/* Mobile styles (default) */
.component {
  padding: var(--space-4);
  font-size: 16px;
}

/* Tablet and up */
@media (min-width: 768px) {
  .component {
    padding: var(--space-8);
    font-size: 17px;
  }
}

/* Desktop and up */
@media (min-width: 1024px) {
  .component {
    padding: var(--space-12);
    font-size: 19px;
  }
}
```

### Touch Targets

```css
/* Minimum touch target size */
.touch-target {
  min-height: 44px;
  min-width: 44px;
  padding: var(--space-3) var(--space-4);
}
```

## Icon System

### Icon Guidelines
- Use system icons when possible (SF Symbols on Apple platforms)
- Maintain consistent icon sizes: 16px, 20px, 24px, 32px
- Ensure icons have proper contrast ratios
- Include text alternatives for screen readers

```css
/* Icon Sizes */
.icon-sm { width: 16px; height: 16px; }
.icon-md { width: 20px; height: 20px; }
.icon-lg { width: 24px; height: 24px; }
.icon-xl { width: 32px; height: 32px; }
```

## Performance Guidelines

### CSS Optimization
- Use CSS custom properties for theming
- Minimize the number of @import statements
- Combine selectors where appropriate
- Avoid deep nesting (max 3 levels)

### Image Guidelines
- Use modern image formats (WebP, AVIF)
- Implement responsive images with srcset
- Optimize image file sizes
- Use appropriate alt text for accessibility

```html
<!-- ✅ Good: Responsive image -->
<img 
  src="hero-image.webp" 
  srcset="hero-image-sm.webp 640w, hero-image-md.webp 1024w, hero-image-lg.webp 1280w"
  sizes="(max-width: 768px) 100vw, 50vw"
  alt="Water treatment facility with modern digital displays"
  loading="lazy"
>
```

## Error States

### Form Validation

```css
/* Error States */
.input-error {
  border-color: var(--color-error);
  background: #FEF2F2;
}

.error-message {
  color: var(--color-error);
  font-size: 14px;
  margin-top: var(--space-1);
}

/* Success States */
.input-success {
  border-color: var(--color-success);
  background: #F0FDF4;
}
```

## Print Styles

```css
@media print {
  * {
    background: transparent !important;
    color: black !important;
    box-shadow: none !important;
  }
  
  .no-print {
    display: none !important;
  }
  
  .page-break {
    page-break-before: always;
  }
}
```

## Browser Support

### Supported Browsers
- Chrome 90+
- Safari 14+
- Firefox 88+
- Edge 90+

### Progressive Enhancement
- Base functionality works in all browsers
- Enhanced features for modern browsers
- Graceful degradation for older browsers

### CSS Feature Queries

```css
/* Progressive Enhancement */
@supports (backdrop-filter: blur(20px)) {
  .header {
    backdrop-filter: blur(20px);
  }
}

@supports (display: grid) {
  .layout {
    display: grid;
  }
}
```