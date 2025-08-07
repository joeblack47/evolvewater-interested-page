# Vercel Deployment Guide

## 🚀 Ready to Deploy!

Your Evolvewater.ai interested page is now configured for Vercel deployment with serverless functions.

## 📁 Files Created for Vercel

- `vercel.json` - Vercel configuration
- `api/interest/submit.js` - Serverless function for form handling
- `.gitignore` - Git ignore file
- Updated `package.json` with Vercel settings

## 🛠 Deployment Options

### Option 1: Vercel CLI (Recommended)

```bash
# Install Vercel CLI if not already installed
npm install -g vercel

# Navigate to your project directory
cd "/Users/derek/Library/Mobile Documents/com~apple~CloudDocs/Arthur/Interested"

# Deploy to Vercel
vercel

# For production deployment
vercel --prod
```

### Option 2: GitHub + Vercel Dashboard

1. **Create a GitHub repository**:
   ```bash
   git init
   git add .
   git commit -m "Initial commit - Evolvewater.ai interested page"
   git branch -M main
   git remote add origin https://github.com/yourusername/evolvewater-interested.git
   git push -u origin main
   ```

2. **Connect to Vercel**:
   - Go to [vercel.com](https://vercel.com)
   - Click "New Project"
   - Import your GitHub repository
   - Deploy!

### Option 3: Drag & Drop

1. Create a zip file of your project (excluding node_modules)
2. Go to [vercel.com](https://vercel.com)
3. Drag and drop the zip file
4. Deploy!

## 🔧 Configuration Details

### Vercel.json Configuration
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
  ]
}
```

### API Routes
- **Endpoint**: `/api/interest/submit`
- **Method**: POST
- **Function**: `api/interest/submit.js`
- **Features**: Form validation, CORS support, error handling

## 🌐 Domain Configuration

### Using evolvewater.ai Domain

1. **In Vercel Dashboard**:
   - Go to your project settings
   - Click "Domains"
   - Add `evolvewater.ai` or `interested.evolvewater.ai`
   - Follow DNS configuration instructions

2. **DNS Settings** (in your domain provider):
   ```
   Type: CNAME
   Name: @  (or interested)
   Value: cname.vercel-dns.com
   ```

## 📊 Environment Variables (Optional)

For production features, you can add environment variables in Vercel:

```bash
# In Vercel Dashboard > Settings > Environment Variables
DATABASE_URL=your_database_url
EMAIL_API_KEY=your_email_service_key
WEBHOOK_URL=your_slack_webhook_url
```

## 🧪 Testing After Deployment

1. **Visit your deployed site**
2. **Test the form submission**:
   - Fill out all required fields
   - Select a role type
   - Choose interest areas
   - Submit the form
3. **Check Vercel logs**:
   - Go to Vercel Dashboard > Functions
   - Click on your function to see logs
   - Form submissions will appear in real-time

## 📈 Production Features Ready to Add

### Database Integration
```javascript
// Example: Add to api/interest/submit.js
import { PrismaClient } from '@prisma/client'
const prisma = new PrismaClient()

await prisma.interest.create({
  data: submission
})
```

### Email Notifications
```javascript
// Example: Add email service
import nodemailer from 'nodemailer'
// Send confirmation email to user
// Send notification to your team
```

### Analytics
```javascript
// Example: Add analytics tracking
await fetch('https://api.analytics.com/track', {
  method: 'POST',
  body: JSON.stringify({
    event: 'form_submission',
    properties: submission
  })
})
```

## 🔒 Security Features

- **CORS enabled** for cross-origin requests
- **Input validation** for all form fields
- **Email format validation**
- **Input sanitization** to prevent XSS
- **Rate limiting ready** (can be added with Vercel Edge Config)

## 🚀 Post-Deployment

After deployment, your water infrastructure revolution collaboration page will be live and ready to capture interested parties from around the globe!

The form submissions will be logged in Vercel's function logs, and you can easily integrate with databases, email services, and CRM systems as needed.

---

**Ready to revolutionize water infrastructure through AI-powered collaboration!** 🌊