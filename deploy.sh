#!/bin/bash

# Tome Trail Portal - Build & Deploy Script
# This script prepares your project for deployment

echo "🚀 Starting Tome Trail Portal Deployment Process..."
echo ""

# Step 1: Check if dependencies are installed
echo "📦 Step 1: Checking dependencies..."
if [ ! -d "node_modules" ]; then
    echo "   Installing dependencies..."
    bun install
else
    echo "   ✅ Dependencies already installed"
fi

echo ""

# Step 2: Build the project
echo "🔨 Step 2: Building project for production..."
bun run build

if [ $? -eq 0 ]; then
    echo "   ✅ Build successful!"
else
    echo "   ❌ Build failed! Check errors above."
    exit 1
fi

echo ""

# Step 3: Check build output
echo "📂 Step 3: Checking build output..."
if [ -d "dist" ]; then
    echo "   ✅ Production files ready in 'dist' folder"
    echo "   📊 Build size:"
    du -sh dist/
else
    echo "   ❌ Build folder not found!"
    exit 1
fi

echo ""

# Step 4: Display next steps
echo "✅ Build complete! Here's what to do next:"
echo ""
echo "📋 Deployment Options:"
echo "   1. VERCEL (Recommended):"
echo "      - Go to https://vercel.com"
echo "      - Connect your GitHub repo"
echo "      - Add environment variables"
echo "      - Deploy!"
echo ""
echo "   2. NETLIFY:"
echo "      - Go to https://netlify.com"
echo "      - Connect your GitHub repo"
echo "      - Add environment variables"
echo "      - Deploy!"
echo ""
echo "   3. VERCEL CLI:"
echo "      - Run: vercel"
echo "      - Follow prompts"
echo ""
echo "🔑 Don't forget to add environment variables:"
echo "   - VITE_SUPABASE_URL"
echo "   - VITE_SUPABASE_PUBLISHABLE_KEY"
echo ""
echo "🎉 Good luck! Your website will be live soon!"
