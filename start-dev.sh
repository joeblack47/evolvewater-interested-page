#!/bin/bash

# Evolvewater.ai Development Server Startup Script
echo "🌊 Starting Evolvewater.ai Development Environment"
echo "=================================================="

# Check if we're in the right directory
if [ ! -f "package.json" ]; then
    echo "❌ Error: package.json not found. Please run this script from the Interested directory."
    exit 1
fi

# Check if evolvewater-web exists
if [ ! -d "../evolvewater-web" ]; then
    echo "❌ Error: evolvewater-web directory not found. Please ensure the project structure is correct."
    exit 1
fi

echo "📦 Installing local server dependencies..."
npm install

echo "📦 Installing evolvewater-web dependencies..."
cd "../evolvewater-web"
npm install

echo "🔧 Building the project..."
npm run build

echo "🚀 Starting development server..."
npm run dev &

# Store the PID of the background process
DEV_PID=$!

# Wait a moment for the server to start
sleep 3

echo "✅ Development server started!"
echo "🌐 Visit: http://localhost:3000"
echo "📍 Your new page: http://localhost:3000/interested"
echo ""
echo "Press Ctrl+C to stop the server"

# Wait for the background process
wait $DEV_PID