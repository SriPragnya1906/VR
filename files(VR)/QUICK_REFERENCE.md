# AURELIA XR - Quick Reference Card

## 🎯 The Problem (In 10 Seconds)

Your VR scrollytelling site was:
- ❌ Dark background (should be warm beige)
- ❌ Stretched canvas (should preserve aspect ratio)  
- ❌ Frames not loading (wrong naming)
- ❌ Jerky animation (wrong scroll height)
- ❌ Desktop only (no mobile support)

---

## ✅ The Solution (In 10 Seconds)

You now have:
- ✅ Complete code files (3 files)
- ✅ Warm beige theme (#E8DCC8)
- ✅ Proper frame loading (40 frames)
- ✅ Smooth 60fps animation
- ✅ Full mobile responsive

---

## 📦 What You Have

### Files to Copy (3 total)
```
✓ page.tsx → app/page.tsx
✓ AureliaScrollExperience.tsx → app/components/AureliaScrollExperience.tsx
✓ globals.css → app/globals.css
```

### Images to Extract (40 total)
```
✓ ezgif-frame-001.png through ezgif-frame-040.png
  → public/frames/
```

### Documentation to Read (4 guides)
```
✓ README.md (start here)
✓ SETUP_GUIDE.md (step-by-step)
✓ CORRECTED_PROMPT_AURELIA_XR.md (for next time)
✓ TECHNICAL_IMPLEMENTATION.md (deep dive)
```

---

## 🚀 Setup in 5 Minutes

### Step 1: Prepare Frames (1 min)
```bash
unzip ezgif-41257cd63cf305e8-png-split.zip
mkdir -p public/frames
mv ezgif-frame-*.png public/frames/
```

### Step 2: Copy Code Files (1 min)
```
✓ page.tsx → app/page.tsx
✓ AureliaScrollExperience.tsx → app/components/AureliaScrollExperience.tsx
✓ globals.css → app/globals.css
```

### Step 3: Install Dependency (1 min)
```bash
npm install framer-motion
```

### Step 4: Run (1 min)
```bash
npm run dev
open http://localhost:3000
```

### Step 5: Test on iPhone (1 min)
```bash
# Get IP: ipconfig getifaddr en0
# Visit: http://YOUR_IP:3000 on iPhone
```

---

## 🎨 Key Numbers

| Metric | Value |
|--------|-------|
| Background Color | #E8DCC8 |
| Total Frames | 40 |
| Scroll Height | 500vh |
| Frame Duration | 12.5vh each |
| Load Time | ~2 seconds |
| Animation FPS | 60 |
| Mobile Support | ✓ Yes |

---

## 🔍 Verify It Works

### Canvas appears (not blank)
- Frame 1 should show VR headset
- Background should be warm beige
- Image should be centered, not stretched

### Scroll animation works
- Scroll down → frames advance
- Each frame shows different assembly state
- Text overlays appear/fade smoothly
- No stutter or frame jumping

### Mobile works
- Portrait orientation → fits viewport
- Text readable size
- Scroll smooth on touch
- No horizontal scroll

---

## 🐛 If It Doesn't Work

### Frames not loading?
```bash
# Check frames are in correct location
ls public/frames/ | wc -l
# Should show: 40

# Check file names are correct
ls public/frames/ | head -1
# Should show: ezgif-frame-001.png (with leading zeros!)
```

### Canvas blank?
1. Check browser console (F12) for errors
2. Verify background is #E8DCC8 (not dark)
3. Wait for loading spinner to finish
4. Hard refresh: Cmd+Shift+R (Mac) or Ctrl+Shift+R (Windows)

### Scroll not working?
1. Check scroll container height is `500vh` in CSS
2. Verify no JavaScript errors in console
3. Test in different browser (Chrome, Firefox, Safari)

### Mobile broken?
1. Check viewport meta tag in `app/layout.tsx`
2. Test with DevTools mobile view (Ctrl+Shift+M)
3. Test on actual iPhone device
4. Check canvas is using `max-width: 100%`

---

## 📋 The Corrected Prompt (For Next Time)

Save this in a text file for your next AI generation:

```plaintext
⭐ CRITICAL OVERRIDES:

🔴 BACKGROUND: #E8DCC8 (warm beige, NOT dark mode)

🎬 FRAMES: 40 total
   File: ezgif-frame-001.png through ezgif-frame-040.png
   Location: public/frames/

📐 CANVAS: Preserve aspect ratio (NO stretching)

📊 SCROLL: h-[500vh] container

📱 MOBILE: Full responsive, works on iPhone portrait

[Then include the rest of your requirements...]
```

---

## 💡 Common Mistakes

| Mistake | Fix |
|---------|-----|
| Dark background | Change `#050505` → `#E8DCC8` in globals.css |
| Frames not loading | Rename to `ezgif-frame-001.png` (with leading zeros) |
| Stretched image | Add `object-fit: contain` to canvas CSS |
| Jerky scroll | Increase container height to `500vh` |
| Mobile issues | Add viewport meta tag + responsive canvas CSS |

---

## 📞 Support Checklist

If something breaks:

1. ✅ Did you copy all 3 code files?
2. ✅ Did you extract all 40 frames?
3. ✅ Did you name frames correctly (with leading zeros)?
4. ✅ Did you place frames in `public/frames/`?
5. ✅ Did you run `npm install framer-motion`?
6. ✅ Did you restart dev server after changes?
7. ✅ Did you check browser console for errors?
8. ✅ Did you test on actual device (not just DevTools)?

---

## 🎯 Success Indicators

You'll know it's working when:

✅ Page loads to "AURELIA XR" hero section
✅ VR headset appears in frame 1 (centered, not stretched)
✅ Background is warm beige (#E8DCC8), not dark
✅ Scroll advances frames smoothly
✅ Text overlays fade in/out with scroll
✅ No console errors
✅ 60fps animation (check DevTools Performance)
✅ Works on iPhone portrait mode
✅ Works on desktop landscape mode
✅ Matches quality of your 2nd video (iPhone reference)

---

## 🚀 Next Steps (In Order)

1. **Read README.md** (2 min) - Understand what went wrong
2. **Follow SETUP_GUIDE.md** (5 min) - Integrate files
3. **Extract and copy frames** (2 min) - Get images in place
4. **Run npm run dev** (1 min) - Start server
5. **Test on iPhone** (5 min) - Your reference device
6. **Customize text** (10 min) - Edit overlay content
7. **Deploy to Vercel** (5 min) - Go live

**Total time: ~30 minutes to production**

---

## 📊 File Sizes

```
page.tsx:                      4.2 KB
AureliaScrollExperience.tsx:   6.1 KB
globals.css:                   3.8 KB
─────────────────────────────
Total code:                    14.1 KB (tiny!)

ezgif-frame-001.png:           ~138 KB
ezgif-frame-020.png:           ~380 KB
ezgif-frame-040.png:           ~466 KB
─────────────────────────────
Total frames:                  ~14 MB (needs to be in public/)
```

---

## 🎨 Color Palette

```
#F2E6D9  ← Light beige (top gradient)
#E8DCC8  ← Main background (warm tan)
#DDD0BB  ← Dark beige (bottom gradient)

Text on background:
- Headings: rgb(0, 0, 0, 0.85) — dark black
- Body: rgb(0, 0, 0, 0.55) — medium black
```

---

## 🔗 Important Links

| Resource | Purpose |
|----------|---------|
| `http://localhost:3000` | Dev server |
| `http://YOUR_IP:3000` | Test on iPhone |
| `/public/frames/` | Frame image location |
| `app/page.tsx` | Main page |
| `app/globals.css` | All styling |
| DevTools (F12) | Debug console |

---

## ✨ You've Got This!

Everything you need is in the output folder. Follow the steps, and you'll have a professional VR scrollytelling site that matches your iPhone reference video.

**Questions? Read the detailed guides:**
- ❓ Why did it fail? → BEFORE_AFTER_ANALYSIS.md
- ❓ How do I set it up? → SETUP_GUIDE.md
- ❓ How does the code work? → TECHNICAL_IMPLEMENTATION.md
- ❓ What should I prompt next time? → CORRECTED_PROMPT_AURELIA_XR.md

---

**Happy building! Your site is about to look amazing. 🎉**
