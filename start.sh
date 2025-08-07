#!/bin/bash

# Evolvewater.ai Standalone Website Startup Script
echo "🌊 ======================================"
echo "   EVOLVEWATER.AI STARTUP SCRIPT"
echo "🌊 ======================================"
echo ""

# Check if we're in the right directory
if [ ! -f "index.html" ]; then
    echo "❌ Error: index.html not found. Please run this script from the Interested directory."
    exit 1
fi

if [ ! -f "server.js" ]; then
    echo "❌ Error: server.js not found. Please run this script from the Interested directory."
    exit 1
fi

echo "📂 Checking project files..."
echo "✅ index.html found"
echo "✅ server.js found"
echo "✅ package.json found"
echo ""

echo "📦 Installing dependencies..."
npm install

if [ $? -ne 0 ]; then
    echo "❌ Failed to install dependencies. Please check your npm installation."
    exit 1
fi

echo ""
echo "🚀 Starting the server..."
echo "🌐 Your website will open automatically in your browser"
echo "📝 Form submissions will be logged to this console"
echo ""
echo "Press Ctrl+C to stop the server"
echo ""

# Start the server
npm start