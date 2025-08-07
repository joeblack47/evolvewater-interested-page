// Vercel serverless function for handling interest form submissions
export default async function handler(req, res) {
  // Set CORS headers
  res.setHeader('Access-Control-Allow-Credentials', true);
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'GET,OPTIONS,PATCH,DELETE,POST,PUT');
  res.setHeader('Access-Control-Allow-Headers', 'X-CSRF-Token, X-Requested-With, Accept, Accept-Version, Content-Length, Content-MD5, Content-Type, Date, X-Api-Version');

  // Handle OPTIONS request for CORS
  if (req.method === 'OPTIONS') {
    return res.status(200).end();
  }

  // Only allow POST requests
  if (req.method !== 'POST') {
    return res.status(405).json({
      success: false,
      message: 'Method not allowed',
      error: 'Only POST requests are accepted'
    });
  }

  try {
    const { name, email, company, role, interests, experience, message } = req.body;

    // Validate required fields
    if (!name || !email || !company || !role) {
      return res.status(400).json({
        success: false,
        message: 'Missing required fields',
        error: 'Name, email, company, and role are required'
      });
    }

    // Validate email format
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      return res.status(400).json({
        success: false,
        message: 'Invalid email format',
        error: 'Please provide a valid email address'
      });
    }

    // Validate role
    const validRoles = ['contributor', 'reviewer', 'sponsor', 'partner', 'champion'];
    if (!validRoles.includes(role)) {
      return res.status(400).json({
        success: false,
        message: 'Invalid role selection',
        error: 'Please select a valid role type'
      });
    }

    // Create submission object
    const submission = {
      name: name.trim(),
      email: email.trim().toLowerCase(),
      company: company.trim(),
      role,
      interests: Array.isArray(interests) ? interests : (typeof interests === 'string' ? interests.split(',') : []),
      experience: experience || '',
      message: message || '',
      timestamp: new Date().toISOString(),
      userAgent: req.headers['user-agent'] || '',
      ip: req.headers['x-forwarded-for'] || req.connection.remoteAddress || 'unknown'
    };

    // Log the submission (in production, you would save to database)
    console.log('🌊 ================================');
    console.log('📝 NEW INTEREST SUBMISSION RECEIVED');
    console.log('🌊 ================================');
    console.log('👤 Name:', submission.name);
    console.log('📧 Email:', submission.email);
    console.log('🏢 Company:', submission.company);
    console.log('🎯 Role:', submission.role);
    console.log('📍 Interests:', submission.interests.join(', '));
    console.log('📊 Experience:', submission.experience || 'Not specified');
    console.log('💬 Message:', submission.message || 'No message provided');
    console.log('⏰ Timestamp:', submission.timestamp);
    console.log('🌍 IP:', submission.ip);
    console.log('🌊 ================================');

    // In production, you would:
    // 1. Save to database (Vercel KV, PlanetScale, Supabase, etc.)
    // 2. Send confirmation email
    // 3. Add to mailing list
    // 4. Trigger notifications to team
    // 5. Store in CRM system
    
    // For now, we'll just return success
    return res.status(200).json({
      success: true,
      message: 'Interest submitted successfully! Thank you for joining the water revolution.',
      data: {
        name: submission.name,
        email: submission.email,
        company: submission.company,
        role: submission.role,
        timestamp: submission.timestamp
      }
    });

  } catch (error) {
    console.error('❌ Error processing interest submission:', error);
    
    return res.status(500).json({
      success: false,
      message: 'Internal server error',
      error: 'Failed to process submission. Please try again.'
    });
  }
}

// Helper function to sanitize input
function sanitizeInput(input) {
  if (typeof input !== 'string') return input;
  
  return input
    .trim()
    .replace(/<script\b[^<]*(?:(?!<\/script>)<[^<]*)*<\/script>/gi, '') // Remove script tags
    .replace(/[<>]/g, '') // Remove angle brackets
    .substring(0, 1000); // Limit length
}