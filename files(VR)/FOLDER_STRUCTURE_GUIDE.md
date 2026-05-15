# Folder Structure & File Organization Guide

## Final Project Structure

```
your-next-js-project/
├── 📁 app/
│   ├── 📄 layout.tsx                           (Next.js default - don't modify)
│   ├── 📄 page.tsx                             ← COPY FROM OUTPUT
│   ├── 📄 globals.css                          ← COPY FROM OUTPUT
│   └── 📁 components/
│       └── 📄 AureliaScrollExperience.tsx      ← COPY FROM OUTPUT
│
├── 📁 public/
│   └── 📁 frames/                              ← CREATE THIS FOLDER
│       ├── 📄 ezgif-frame-001.png
│       ├── 📄 ezgif-frame-002.png
│       ├── 📄 ezgif-frame-003.png
│       ├── 📄 ezgif-frame-004.png
│       ├── 📄 ezgif-frame-005.png
│       ├── 📄 ezgif-frame-006.png
│       ├── 📄 ezgif-frame-007.png
│       ├── 📄 ezgif-frame-008.png
│       ├── 📄 ezgif-frame-009.png
│       ├── 📄 ezgif-frame-010.png
│       ├── 📄 ezgif-frame-011.png
│       ├── 📄 ezgif-frame-012.png
│       ├── 📄 ezgif-frame-013.png
│       ├── 📄 ezgif-frame-014.png
│       ├── 📄 ezgif-frame-015.png
│       ├── 📄 ezgif-frame-016.png
│       ├── 📄 ezgif-frame-017.png
│       ├── 📄 ezgif-frame-018.png
│       ├── 📄 ezgif-frame-019.png
│       ├── 📄 ezgif-frame-020.png
│       ├── 📄 ezgif-frame-021.png
│       ├── 📄 ezgif-frame-022.png
│       ├── 📄 ezgif-frame-023.png
│       ├── 📄 ezgif-frame-024.png
│       ├── 📄 ezgif-frame-025.png
│       ├── 📄 ezgif-frame-026.png
│       ├── 📄 ezgif-frame-027.png
│       ├── 📄 ezgif-frame-028.png
│       ├── 📄 ezgif-frame-029.png
│       ├── 📄 ezgif-frame-030.png
│       ├── 📄 ezgif-frame-031.png
│       ├── 📄 ezgif-frame-032.png
│       ├── 📄 ezgif-frame-033.png
│       ├── 📄 ezgif-frame-034.png
│       ├── 📄 ezgif-frame-035.png
│       ├── 📄 ezgif-frame-036.png
│       ├── 📄 ezgif-frame-037.png
│       ├── 📄 ezgif-frame-038.png
│       ├── 📄 ezgif-frame-039.png
│       └── 📄 ezgif-frame-040.png              ← Must have all 40!
│
├── 📄 tailwind.config.ts                       (Next.js default)
├── 📄 next.config.js                           (Next.js default)
├── 📄 tsconfig.json                            (Next.js default)
├── 📄 package.json                             (Next.js default)
└── 📄 .gitignore                               (Next.js default)
```

---

## What To Copy From Output Folder

### ✅ Must Copy (3 files)

| File | From | To |
|------|------|-----|
| `page.tsx` | `outputs/page.tsx` | `app/page.tsx` |
| `AureliaScrollExperience.tsx` | `outputs/AureliaScrollExperience.tsx` | `app/components/AureliaScrollExperience.tsx` |
| `globals.css` | `outputs/globals.css` | `app/globals.css` |

### 📖 Must Read (4 guides)

| File | Purpose |
|------|---------|
| `README.md` | Executive summary (start here!) |
| `CORRECTED_PROMPT_AURELIA_XR.md` | Use this prompt next time |
| `SETUP_GUIDE.md` | Detailed integration steps |
| `TECHNICAL_IMPLEMENTATION.md` | Deep dive + debugging |

### 📊 Reference Files (2 docs)

| File | Purpose |
|------|---------|
| `BEFORE_AFTER_ANALYSIS.md` | Why it failed, what was fixed |
| `TECHNICAL_IMPLEMENTATION.md` | Code explanations |

---

## Frame Files Extraction

### From Your Zip

You have this file:
```
ezgif-41257cd63cf305e8-png-split.zip  (14.9 MB)
```

Extract it:
```bash
unzip ezgif-41257cd63cf305e8-png-split.zip
```

This gives you 40 frames:
```
ezgif-frame-001.png  ✓
ezgif-frame-002.png  ✓
ezgif-frame-003.png  ✓
...
ezgif-frame-040.png  ✓
```

Move them to project:
```bash
mkdir -p public/frames
mv ezgif-frame-*.png public/frames/
```

Verify all 40 are there:
```bash
ls public/frames/ | wc -l
# Should output: 40
```

---

## File Organization Checklist

### ✅ Code Files (3 total)

After copying from output folder, verify:

```bash
# Check these files exist
✓ app/page.tsx
✓ app/components/AureliaScrollExperience.tsx
✓ app/globals.css

# File sizes (approximate)
-rw-r--r-- 4.2K page.tsx
-rw-r--r-- 6.1K AureliaScrollExperience.tsx
-rw-r--r-- 3.8K globals.css
```

### ✅ Frame Images (40 total)

```bash
# Check frames folder exists
✓ mkdir -p public/frames/

# Check all 40 frames are there
ls public/frames/ | wc -l
# Should output: 40

# Check file names are correct
ls public/frames/ | head -5
# Should show:
# ezgif-frame-001.png
# ezgif-frame-002.png
# ezgif-frame-003.png
# ezgif-frame-004.png
# ezgif-frame-005.png

ls public/frames/ | tail -5
# Should show:
# ezgif-frame-036.png
# ezgif-frame-037.png
# ezgif-frame-038.png
# ezgif-frame-039.png
# ezgif-frame-040.png
```

### ✅ Documentation Files (optional but recommended)

Keep these for reference:

```
📁 docs/  (optional folder)
├── README.md
├── CORRECTED_PROMPT_AURELIA_XR.md
├── BEFORE_AFTER_ANALYSIS.md
├── SETUP_GUIDE.md
└── TECHNICAL_IMPLEMENTATION.md
```

---

## Installation Commands (Copy & Paste)

### 1. Create Next.js Project (if starting fresh)

```bash
npx create-next-app@latest aurelia-xr \
  --typescript \
  --tailwind \
  --app \
  --eslint
cd aurelia-xr
```

### 2. Install Dependencies

```bash
npm install framer-motion
```

### 3. Extract Frame Images

```bash
# Navigate to project root
cd ~/path/to/aurelia-xr

# Extract zip (place zip in project root first)
unzip ezgif-41257cd63cf305e8-png-split.zip

# Create frames folder and move images
mkdir -p public/frames
mv ezgif-frame-*.png public/frames/

# Verify (should show 40)
ls public/frames/ | wc -l
```

### 4. Copy Code Files

```bash
# From this project root, copy the 3 files:

# Option A: Manual copy (if using GUI)
# - Copy page.tsx → app/page.tsx
# - Copy AureliaScrollExperience.tsx → app/components/AureliaScrollExperience.tsx
# - Copy globals.css → app/globals.css

# Option B: Command line copy
cp path/to/outputs/page.tsx app/page.tsx
cp path/to/outputs/AureliaScrollExperience.tsx app/components/AureliaScrollExperience.tsx
cp path/to/outputs/globals.css app/globals.css
```

### 5. Run Development Server

```bash
npm run dev
```

Then open browser to:
```
http://localhost:3000
```

### 6. Test on iPhone

```bash
# Get your computer's IP
ipconfig getifaddr en0  # macOS/Linux
# or
ipconfig              # Windows

# Start dev server on network
npm run dev -- --host

# On iPhone, visit:
# http://YOUR_IP:3000
```

---

## Common Path Issues

### ❌ Wrong Path Structures

```
// DON'T DO THIS:
public/ezgif-frame-*.png        ✗ Wrong location
app/frames/ezgif-frame-*.png    ✗ Wrong location
src/frames/ezgif-frame-*.png    ✗ Wrong location (no /src in App Router)
components/frames/...           ✗ Wrong location

// DO THIS:
public/frames/ezgif-frame-*.png ✓ Correct
```

### ❌ Wrong Component Location

```
// DON'T:
app/AureliaScrollExperience.tsx           ✗ Should be in components/

// DON'T:
components/AureliaScrollExperience.tsx    ✗ Needs to be in app/components/

// DO:
app/components/AureliaScrollExperience.tsx ✓ Correct
```

### ❌ Wrong File Names

```
// DON'T:
ezgif-frame-1.png              ✗ Needs padding: 001
ezgif-frame-001.PNG            ✗ Should be lowercase .png
Ezgif-frame-001.png            ✗ Should be lowercase prefix
ezgif_frame_001.png            ✗ Should be hyphen, not underscore
aurora_vr_001.png              ✗ Should be ezgif-frame prefix

// DO:
ezgif-frame-001.png ✓ Correct
ezgif-frame-040.png ✓ Correct
```

---

## Quick Verification Script

Run this to verify everything is set up correctly:

```bash
#!/bin/bash

echo "🔍 Checking AURELIA XR Setup..."
echo ""

# Check main code files
echo "✓ Checking code files..."
[ -f "app/page.tsx" ] && echo "  ✓ app/page.tsx" || echo "  ✗ app/page.tsx MISSING"
[ -f "app/components/AureliaScrollExperience.tsx" ] && echo "  ✓ app/components/AureliaScrollExperience.tsx" || echo "  ✗ MISSING"
[ -f "app/globals.css" ] && echo "  ✓ app/globals.css" || echo "  ✗ app/globals.css MISSING"

echo ""

# Check frame images
echo "✓ Checking frame images..."
FRAME_COUNT=$(ls public/frames/ezgif-frame-*.png 2>/dev/null | wc -l)
if [ "$FRAME_COUNT" -eq 40 ]; then
  echo "  ✓ All 40 frames found"
else
  echo "  ✗ Only $FRAME_COUNT frames found (need 40)"
fi

echo ""

# Check dependencies
echo "✓ Checking dependencies..."
grep -q "framer-motion" package.json && echo "  ✓ framer-motion installed" || echo "  ✗ framer-motion NOT installed"

echo ""
echo "✅ Setup verification complete!"
```

Save this as `verify-setup.sh`, then run:
```bash
chmod +x verify-setup.sh
./verify-setup.sh
```

---

## Troubleshooting Path Issues

### Issue: Frames Not Loading

**Check 1: Folder exists**
```bash
ls -la public/frames/
# Should show 40 files, not empty
```

**Check 2: File names are exact**
```bash
ls public/frames/ | head -1
# Should show: ezgif-frame-001.png (with leading zeros!)
```

**Check 3: Extension is lowercase**
```bash
ls public/frames/ | grep -i ".PNG"
# Should show nothing (means all are .png lowercase)
```

### Issue: Component Not Found

**Check 1: Component path**
```bash
ls -la app/components/
# Should show: AureliaScrollExperience.tsx
```

**Check 2: Import in page.tsx**
Open `app/page.tsx` and verify:
```typescript
import AureliaScrollExperience from "./components/AureliaScrollExperience";
// Should work without errors
```

---

## Git & Deployment

### .gitignore Setup

Add to `.gitignore` to exclude large frame files (optional):
```
# Frames will be uploaded separately to CDN
public/frames/*.png
!public/frames/.gitkeep
```

Or just commit everything (GitHub allows files up to 100MB):
```
# Keep everything in repo
# (default - no changes needed)
```

### Vercel Deployment

```bash
# Install Vercel CLI
npm i -g vercel

# Deploy
vercel

# Vercel will:
# 1. Upload all files including public/frames/
# 2. Build the Next.js app
# 3. Deploy to production
```

---

## Final Checklist Before Running

```
✅ app/page.tsx exists and has content
✅ app/components/AureliaScrollExperience.tsx exists
✅ app/globals.css exists
✅ public/frames/ folder exists
✅ All 40 frames in public/frames/ (verified count)
✅ Frame names are: ezgif-frame-001.png through ezgif-frame-040.png
✅ npm install framer-motion completed
✅ No TypeScript errors in terminal
✅ No styling conflicts in globals.css
✅ Ready to run: npm run dev
```

Once everything checks out, you're ready to go! 🚀

---

**Next Step**: Read `SETUP_GUIDE.md` for detailed integration instructions.
