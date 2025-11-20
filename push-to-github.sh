#!/bin/bash

# Push To-Do Calendar App to GitHub
# Run this script to automatically push your project

set -e  # Exit on error

echo "🚀 Pushing To-Do Calendar App to GitHub..."
echo ""

# Navigate to project directory
cd "/Users/pm/Documents/Projects AI /todo-calendar"
echo "✓ In project directory"

# Check if git is initialized
if [ ! -d .git ]; then
    echo "📦 Initializing git repository..."
    git init
    echo "✓ Git initialized"
else
    echo "✓ Git already initialized"
fi

# Add all files
echo "📝 Adding files to git..."
git add .
echo "✓ Files added"

# Create commit
echo "💾 Creating commit..."
git commit -m "Initial commit: To-Do + Calendar app with drag & drop weekly view

Features:
- Task management with priority levels (Low, Medium, High)
- Weekly calendar view with time slots (8 AM - 10 PM)
- Drag and drop task scheduling
- Unscheduled tasks sidebar
- Priority-based color coding (Blue/Yellow/Red)
- Week navigation controls (prev/next/today)
- Date/time/duration pickers for task creation
- Modern, responsive UI with Tailwind CSS + shadcn/ui
- Dark mode support
- Built with Next.js 16, React 19, TypeScript

Tech Stack:
- Next.js 16 (App Router)
- TypeScript
- Tailwind CSS
- shadcn/ui components
- @dnd-kit for drag & drop
- date-fns for date handling
- lucide-react for icons

🤖 Generated with Claude Code
https://claude.com/claude-code

Co-Authored-By: Claude <noreply@anthropic.com>"
echo "✓ Commit created"

# Add remote (skip if already exists)
echo "🔗 Adding GitHub remote..."
if git remote | grep -q origin; then
    echo "✓ Remote already exists"
else
    git remote add origin https://github.com/paulmrockc/To-Do-App-.git
    echo "✓ Remote added"
fi

# Show remote
echo ""
echo "Remote repository:"
git remote -v

# Rename branch to main
echo ""
echo "🌿 Setting branch to main..."
git branch -M main
echo "✓ Branch set to main"

# Push to GitHub
echo ""
echo "🚀 Pushing to GitHub..."
git push -u origin main

echo ""
echo "✅ Successfully pushed to GitHub!"
echo "🌐 View your repository at: https://github.com/paulmrockc/To-Do-App-"
echo ""
echo "🎉 Done!"
