# Push To-Do Calendar App to GitHub

## Quick Start - Copy and Paste These Commands

Open your **Terminal** app and run these commands one by one:

```bash
# Navigate to project directory
cd "/Users/pm/Documents/Projects AI /todo-calendar"

# Initialize git repository
git init

# Add all files
git add .

# Create initial commit
git commit -m "Initial commit: To-Do + Calendar app with drag & drop weekly view

Features:
- Task management with priority levels (Low, Medium, High)
- Weekly calendar view with time slots
- Drag and drop task scheduling
- Unscheduled tasks sidebar
- Priority-based color coding
- Week navigation controls
- Date/time/duration pickers
- Modern, responsive UI with Tailwind CSS
- Built with Next.js 16, TypeScript, shadcn/ui

🤖 Generated with Claude Code
https://claude.com/claude-code

Co-Authored-By: Claude <noreply@anthropic.com>"

# Add your GitHub repository as remote
git remote add origin https://github.com/paulmrockc/To-Do-App-.git

# Check if remote was added successfully
git remote -v

# Push to GitHub (main branch)
git branch -M main
git push -u origin main
```

---

## If You Need to Install Xcode Command Line Tools

If git asks you to install Xcode Command Line Tools, click **"Install"** in the popup dialog, or run:

```bash
xcode-select --install
```

Wait for installation to complete (may take 5-10 minutes), then run the git commands above.

---

## Alternative: Manual Setup

If you prefer to do it step-by-step:

### Step 1: Initialize Git
```bash
cd "/Users/pm/Documents/Projects AI /todo-calendar"
git init
```

### Step 2: Configure Git (if first time)
```bash
git config --global user.name "Your Name"
git config --global user.email "your.email@example.com"
```

### Step 3: Add Files
```bash
git add .
```

### Step 4: Create Commit
```bash
git commit -m "Initial commit: To-Do + Calendar app with drag & drop"
```

### Step 5: Connect to GitHub
```bash
git remote add origin https://github.com/paulmrockc/To-Do-App-.git
```

### Step 6: Push to GitHub
```bash
git branch -M main
git push -u origin main
```

---

## Verify on GitHub

After pushing, visit:
**https://github.com/paulmrockc/To-Do-App-**

You should see all your project files!

---

## What Gets Pushed

All your project files including:
- ✅ Source code (`app/`, `components/`, `types/`)
- ✅ Configuration files (`package.json`, `tsconfig.json`, etc.)
- ✅ UI components (`components/ui/`)
- ✅ Documentation (`README.md`, feature docs)
- ✅ Styling (`app/globals.css`)

**What's excluded** (via `.gitignore`):
- ❌ `node_modules/` (dependencies)
- ❌ `.next/` (build files)
- ❌ `.env` files (secrets)

---

## Troubleshooting

### Issue: "Permission denied (publickey)"
**Solution:** Set up SSH key or use HTTPS with personal access token
```bash
# Use HTTPS instead
git remote set-url origin https://github.com/paulmrockc/To-Do-App-.git
```

### Issue: "Repository not found"
**Solution:** Make sure the repository exists on GitHub
1. Go to https://github.com/paulmrockc/To-Do-App-
2. If it doesn't exist, create it on GitHub first
3. Use the exact URL provided by GitHub

### Issue: "Updates were rejected"
**Solution:** Pull first if repo already has content
```bash
git pull origin main --allow-unrelated-histories
git push -u origin main
```

### Issue: Git is slow or hanging
**Solution:** Check your internet connection and try again

---

## Update .gitignore

Your project already has a `.gitignore` file that excludes:
- `node_modules/`
- `.next/`
- `.env` files
- Build artifacts

This is automatically created by Next.js.

---

## Future Updates

To push changes after the initial commit:

```bash
cd "/Users/pm/Documents/Projects AI /todo-calendar"
git add .
git commit -m "Description of your changes"
git push
```

---

## Using GitHub Desktop (Alternative)

If you prefer a GUI:

1. Download **GitHub Desktop** from https://desktop.github.com
2. Click **Add > Add Existing Repository**
3. Select `/Users/pm/Documents/Projects AI /todo-calendar`
4. Click **Publish Repository**
5. Choose your account and repository name
6. Click **Publish**

Done! 🎉

---

## Repository Information

**Repository URL:** https://github.com/paulmrockc/To-Do-App-.git

**Project Name:** To-Do Calendar App

**Tech Stack:**
- Next.js 16
- React 19
- TypeScript
- Tailwind CSS
- shadcn/ui
- dnd-kit
- date-fns

**Key Features:**
- Task management with priorities
- Drag & drop weekly calendar
- Time-based scheduling
- Modern, responsive UI
- Dark mode support

---

## Need Help?

If you encounter any issues:
1. Check that Xcode Command Line Tools are installed
2. Verify git is working: `git --version`
3. Check GitHub repository exists and you have access
4. Try using HTTPS instead of SSH
5. Check GitHub authentication (personal access token)

---

## Success Checklist

- [ ] Xcode Command Line Tools installed (if prompted)
- [ ] Git initialized (`git init`)
- [ ] Files added (`git add .`)
- [ ] Commit created (`git commit`)
- [ ] Remote added (`git remote add origin`)
- [ ] Pushed to GitHub (`git push -u origin main`)
- [ ] Verified on GitHub website

---

**Once pushed, your code will be safely backed up on GitHub!** 🚀
