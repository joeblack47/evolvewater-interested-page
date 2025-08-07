# Evolvewater.ai Interested Page

A standalone single-page website to capture interest for the collaborative water infrastructure revolution initiative.

## 🌊 Overview

This website transforms the collaborative vision from your RTF article into an engaging, conversion-optimized experience that captures interest from diverse stakeholders in the water utility industry.

## 🚀 Quick Start

### Option 1: Using the startup script
```bash
./start.sh
```

### Option 2: Manual setup
```bash
npm install
npm start
```

The website will automatically open in your browser at `http://localhost:3000`

## 📋 Features

### Content Based on Your Article
- **Hero Message**: "It's Time to Write the Future of Water Utilities Together"
- **Mission**: Collaborative integration of Project 13, EUM, and AI governance frameworks
- **Global Vision**: Bringing together voices from Brisbane to Glasgow, Singapore to Oregon

### Stakeholder Roles (From Article)
1. **Contributors** - Water professionals sharing real-world experiences
2. **Reviewers** - Industry experts ensuring technical accuracy
3. **Sponsors** - Organizations supporting collaborative approaches
4. **Partners** - Associations, regulatory bodies, research institutions
5. **Champions** - Utility leaders ready to pilot early implementations

### Interactive Form
- Name, Email, Company/Organization (required)
- Role selection with visual cards
- Interest areas (multi-select checkboxes):
  - Project 13 Enterprise Models
  - Effective Utility Management
  - AI Governance & Ethics
  - Digital Transformation
  - Mars Infrastructure
  - Emergency Response Systems
  - Environmental Sustainability
  - Community & Social Justice
- Experience level dropdown
- Optional vision/message textarea

### Design System
- **Apple-inspired design** following your brand guidelines
- **Colors**: Aqua Bright (#007AFF), AI Mint (#34D399), Mars Coral (#FF6B6B)
- **Typography**: SF Pro Display/Text family
- **Responsive**: Works perfectly on mobile, tablet, and desktop
- **Animations**: Subtle floating animations and smooth transitions

## 🛠 Technical Details

### Files Structure
```
Interested/
├── index.html          # Complete standalone website
├── server.js           # Express server for local development
├── package.json        # Node.js dependencies
├── start.sh           # Quick startup script
└── README.md          # This file
```

### Form Submission
- Form submissions are logged to the console with detailed formatting
- Validates required fields
- Displays success message with thank you page
- Includes reset functionality for multiple submissions

### Server Features
- **Port**: 3000 (configurable via PORT environment variable)
- **Auto-open**: Automatically opens browser when server starts
- **API Endpoint**: `/api/interest/submit` for form handling
- **Health Check**: `/health` endpoint for monitoring
- **Static Serving**: Serves the HTML file and any assets

## 📊 Form Submission Logging

When someone submits the form, you'll see detailed console output:
```
🌊 ================================
📝 NEW INTEREST SUBMISSION RECEIVED
🌊 ================================
👤 Name: John Smith
📧 Email: john.smith@waterutil.com
🏢 Company: Metropolitan Water Authority
🎯 Role: contributor
📍 Interests: project13,ai-governance,digital-transformation
📊 Experience: senior
💬 Message: Excited to collaborate on this initiative...
⏰ Timestamp: 2025-08-06T10:30:45.123Z
🌊 ================================
```

## 🌐 Production Deployment

This standalone website is ready to deploy to any hosting platform:

### Vercel (Recommended)
```bash
npm install -g vercel
vercel --prod
```

### Netlify
1. Drag and drop the `index.html` file to Netlify
2. Configure the form to use Netlify Forms

### Traditional Web Server
Simply upload `index.html` to any web server - it's completely self-contained.

## 🎯 Target Domain

The website is designed for deployment to `evolvewater.ai` and will capture interest for the collaborative water infrastructure transformation initiative outlined in your article.

## 🔧 Customization

### Adding New Interest Areas
Edit the interest tags in `index.html` around line 340:
```html
<button type="button" class="interest-tag" data-interest="new-area">New Interest Area</button>
```

### Changing Colors
Update the CSS custom properties at the top of the `<style>` section in `index.html`.

### Modifying Form Fields
Add new form fields in the HTML and update the JavaScript form handling around line 550.

## 📱 Mobile Responsive

The website is fully responsive and looks great on:
- Desktop computers
- Tablets (iPad, Android tablets)
- Mobile phones (iPhone, Android)

## 🤝 Support

This website captures the collaborative spirit of your water infrastructure revolution, providing a professional platform to gather the diverse expertise needed to integrate Project 13, EUM, and AI governance frameworks.

Ready to revolutionize water infrastructure through AI-powered collaboration! 🚀