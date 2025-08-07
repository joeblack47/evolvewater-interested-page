const express = require('express');
const cors = require('cors');
const path = require('path');
const open = require('open');

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Serve static files from the current directory
app.use(express.static(__dirname));

// Health check endpoint
app.get('/health', (req, res) => {
  res.json({ 
    status: 'OK', 
    message: 'Evolvewater.ai Standalone Website Running',
    timestamp: new Date().toISOString()
  });
});

// API endpoint for interest form submissions
app.post('/api/interest/submit', (req, res) => {
  console.log('🌊 ================================');
  console.log('📝 NEW INTEREST SUBMISSION RECEIVED');
  console.log('🌊 ================================');
  console.log('👤 Name:', req.body.name);
  console.log('📧 Email:', req.body.email);
  console.log('🏢 Company:', req.body.company);
  console.log('🎯 Role:', req.body.role);
  console.log('📍 Interests:', req.body.interests);
  console.log('📊 Experience:', req.body.experience);
  console.log('💬 Message:', req.body.message || 'No message provided');
  console.log('⏰ Timestamp:', new Date().toISOString());
  console.log('🌊 ================================');
  console.log('');

  // Validate required fields
  if (!req.body.name || !req.body.email || !req.body.company || !req.body.role) {
    return res.status(400).json({
      success: false,
      message: 'Missing required fields',
      error: 'Name, email, company, and role are required'
    });
  }

  // Simulate successful submission
  res.json({
    success: true,
    message: 'Interest submitted successfully! Thank you for joining the water revolution.',
    data: {
      ...req.body,
      timestamp: new Date().toISOString()
    }
  });
});

// Serve the main page
app.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, 'index.html'));
});

// Error handling middleware
app.use((err, req, res, next) => {
  console.error('❌ Server Error:', err);
  res.status(500).json({ 
    success: false, 
    message: 'Internal server error',
    error: err.message 
  });
});

// Start server
app.listen(PORT, () => {
  console.log('🌊 ======================================');
  console.log('   EVOLVEWATER.AI STANDALONE WEBSITE   ');
  console.log('🌊 ======================================');
  console.log('');
  console.log(`✅ Server running at: http://localhost:${PORT}`);
  console.log('📱 Mobile responsive design included');
  console.log('🎨 Apple-inspired brand design system');
  console.log('📝 Form submissions logged to console');
  console.log('🚀 Ready for production deployment!');
  console.log('');
  console.log('🌊 ======================================');
  console.log('   WATER INFRASTRUCTURE REVOLUTION     ');
  console.log('🌊 ======================================');
  
  // Automatically open browser after a short delay
  setTimeout(() => {
    console.log('🌐 Opening browser...');
    open(`http://localhost:${PORT}`);
  }, 1000);
});