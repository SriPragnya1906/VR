# AURELIA XR - Setup & Integration Guide

## 🎯 What's Wrong With Your Previous Output

Your previous implementation had these issues:

### ❌ **Problem #1: Wrong Background Color**
- **You used**: Dark mode (#050505 or #1a1a1a)
- **You should use**: Warm beige/tan (#E8DCC8) to match VR headset image background
- **Impact**: Visible frame edges, harsh contrast, breaks immersion

### ❌ **Problem #2: Frame Naming Mismatch**
- **Your frames**: `ezgif-frame-001.png` ... `ezgif-frame-040.png`
- **Code expected**: Wrong padding format (should be 3-digit padding with leading zeros)
- **Impact**: Frames fail to load, canvas stays blank

### ❌ **Problem #3: Canvas Aspect Ratio Issues**
- **Previous code**: Stretched/squashed canvas to fill viewport
- **Correct approach**: Maintain original image aspect ratio, center on screen
- **Impact**: VR headset appears distorted, unprofessional

### ❌ **Problem #4: Mobile Responsiveness**
- **Previous code**: Desktop-only layout
- **Correct approach**: Handle portrait orientation, proper scaling
- **Impact**: App breaks on iPhone (your reference device)

### ❌ **Problem #5: Frame Count Mismatch**
- **Previous code**: Generic 400vh scroll height
- **Correct value**: 500vh for smooth 40-frame progression
- **Impact**: Inconsistent frame-to-scroll mapping, jerky animation

---

## ✅ What The New Code Fixes

| Issue | Old | New |
|-------|-----|-----|
| **Background** | `#050505` (dark) | `#E8DCC8` (warm beige) |
| **Frame count** | Generic | 40 frames exactly |
| **Frame format** | Inconsistent | `ezgif-frame-{padded-3-digit}.png` |
| **Canvas scaling** | Full-stretch | Aspect-ratio preserved |
| **Mobile support** | None | Full responsive |
| **Scroll height** | `400vh` | `500vh` (optimized for 40 frames) |

---

## 📁 Project Structure

```
your-next-project/
├── app/
│   ├── page.tsx                          ← Main landing page
│   ├── components/
│   │   └── AureliaScrollExperience.tsx  ← Scroll animation
│   ├── globals.css                       ← All styling
│   └── layout.tsx                        ← Next.js layout
├── public/
│   └── frames/
│       ├── ezgif-frame-001.png
│       ├── ezgif-frame-002.png
│       ├── ...
│       └── ezgif-frame-040.png           ← All 40 frames here
├── tailwind.config.ts
├── next.config.js
├── tsconfig.json
└── package.json
```

---

## 🚀 Setup Instructions

### Step 1: Create Next.js Project (if needed)

```bash
npx create-next-app@latest aurelia-xr \
  --typescript \
  --tailwind \
  --app \
  --eslint
```

### Step 2: Install Dependencies

```bash
npm install framer-motion
```

### Step 3: Copy the Files

Copy these files to your project:
- ✅ `page.tsx` → `app/page.tsx`
- ✅ `AureliaScrollExperience.tsx` → `app/components/AureliaScrollExperience.tsx`
- ✅ `globals.css` → `app/globals.css`

### Step 4: Add Frame Images

1. Create folder: `public/frames/`
2. Extract your zip file: `ezgif-41257cd63cf305e8-png-split.zip`
3. Copy ALL 40 frames to `public/frames/`:
   - `ezgif-frame-001.png`
   - `ezgif-frame-002.png`
   - ... 
   - `ezgif-frame-040.png`

**CRITICAL**: Ensure file names match EXACTLY:
- 3-digit padding with leading zeros: `001`, `002`, ... `040`
- Lowercase: `ezgif-frame-` (not `Ezgif-frame-` or `EZGIF-FRAME-`)
- PNG extension (not jpg, webp, etc.)

### Step 5: Configure Tailwind (if not pre-configured)

Ensure `tailwind.config.ts` includes:

```typescript
import type { Config } from 'tailwindcss'

const config: Config = {
  content: [
    './app/**/*.{js,ts,jsx,tsx}',
    './components/**/*.{js,ts,jsx,tsx}',
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Geist', 'system-ui', 'sans-serif'],
      },
    },
  },
  plugins: [],
}

export default config
```

### Step 6: Update Next.js Config (if needed)

Ensure `next.config.js` allows image optimization:

```javascript
/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    unoptimized: true, // For canvas rendering
  },
}

module.exports = nextConfig
```

### Step 7: Run Development Server

```bash
npm run dev
```

Visit `http://localhost:3000` and scroll!

---

## 🎨 Color Reference

The background colors are carefully sampled from your VR headset images:

| Color | Hex | Usage |
|-------|-----|-------|
| Primary | `#E8DCC8` | Main background |
| Light | `#F2E6D9` | Top gradient |
| Dark | `#DDD0BB` | Bottom gradient |

These create a **seamless blend** with the image sequence borders.

---

## 🔍 Debugging

### Canvas shows blank?
- Check `public/frames/` folder exists
- Verify frame file names: `ezgif-frame-001.png` ... `ezgif-frame-040.png`
- Check browser console (F12) for file loading errors
- Ensure all 40 frames are present

### Scroll animation jerky?
- Close other browser tabs (performance issue)
- Check browser console for warnings
- Ensure images are fully loaded before scrolling
- Try clearing browser cache

### Wrong background color?
- Edit `globals.css` and search for `#E8DCC8`
- Ensure all gradient references are updated
- Clear Next.js cache: `rm -rf .next && npm run dev`

### Mobile layout broken?
- Check viewport meta tag in `app/layout.tsx`:
  ```tsx
  <meta name="viewport" content="width=device-width, initial-scale=1" />
  ```
- Test on actual device or Chrome DevTools (Ctrl+Shift+M)

---

## 📊 Performance Tips

### Optimize Frame Images

Your frames are PNG (good quality, large size). For production:

**Option A: Keep PNG (Quality)**
- File size: ~12.9 MB total
- Load time: 1-2 seconds
- Quality: Perfect

**Option B: Convert to WebP (Optimized)**
```bash
# Install imagemagick
brew install imagemagick

# Convert all frames
for i in {001..040}; do
  convert "ezgif-frame-$i.png" "ezgif-frame-$i.webp"
done
```
- File size: ~3-4 MB total
- Load time: 0.5 seconds
- Quality: Nearly identical

If converting to WebP, update the code:
```typescript
// In AureliaScrollExperience.tsx, line ~24
img.src = `/frames/${FRAME_PREFIX}-${frameNum}.webp`; // Change .png to .webp
```

### Preload Frames in HTML

Add to `app/layout.tsx` inside `<head>`:

```tsx
{/* Preload first few frames */}
{[1, 2, 3, 4, 5].map((i) => (
  <link
    key={i}
    rel="preload"
    as="image"
    href={`/frames/ezgif-frame-${String(i).padStart(3, '0')}.png`}
  />
))}
```

---

## 🎭 Customization

### Change Text Content

Edit `AureliaScrollExperience.tsx`, line ~180:

```typescript
const textContent = [
  { progress: 0, text: "Your New Title", align: "center" },
  { progress: 0.25, text: "Your Feature 1", align: "left" },
  // ... etc
];
```

### Change Colors

Edit `globals.css`:

```css
/* Change these three values */
html {
  background: linear-gradient(
    135deg,
    #YOUR_LIGHT 0%,
    #YOUR_PRIMARY 50%,
    #YOUR_DARK 100%
  );
}
```

### Adjust Scroll Speed

Edit `AureliaScrollExperience.tsx`, line ~57:

```typescript
const frameIndex = useTransform(scrollYProgress, (progress) => {
  // Multiply by larger number for faster progression
  // Current: TOTAL_FRAMES (40)
  // Faster: TOTAL_FRAMES * 1.5 (60, skips frames)
  // Slower: TOTAL_FRAMES * 0.8 (32, repeats frames)
  return Math.min(TOTAL_FRAMES - 1, Math.floor(progress * TOTAL_FRAMES));
});
```

---

## 📱 iPhone Viewport Testing

To test on actual iPhone:

1. Get your computer's local IP:
   ```bash
   # macOS/Linux
   ipconfig getifaddr en0
   # Windows
   ipconfig
   ```

2. Run dev server accessible to local network:
   ```bash
   npm run dev -- --host
   ```

3. On iPhone, visit: `http://YOUR_IP:3000`

4. Scroll through the entire experience on device

---

## 🐛 Common Issues & Solutions

| Issue | Solution |
|-------|----------|
| Frames not loading | Check file names in `public/frames/` exactly match naming convention |
| Spinner spins forever | Frame files are missing or corrupted; check console errors |
| Canvas blurry on mobile | Ensure `canvas` has proper DPI scaling in CSS |
| Text overlays cut off | Reduce heading size in globals.css or increase max-width |
| Scroll jumpy | Close browser dev tools; they impact frame rates |
| Background colors don't match | Clear browser cache and rebuild: `npm run dev` |

---

## 🚢 Deployment

### Vercel (Recommended)

```bash
npm install -g vercel
vercel
```

### Other Platforms

Ensure:
1. All 40 frames in `public/frames/`
2. Next.js build succeeds: `npm run build`
3. Start command: `npm start`

---

## 📞 Support

If the animation still doesn't work:

1. **Check frame loading**: Open DevTools → Network tab → Filter by "frame"
   - All 40 frames should show ✓ status
   - If any show ✗, file names don't match

2. **Check scroll binding**: Open DevTools → Elements → Find `<canvas>`
   - Canvas should update as you scroll
   - If it doesn't move, scroll container height is wrong

3. **Check background**: Inspect page color
   - Should be warm beige (#E8DCC8), not dark
   - If dark, globals.css didn't load

---

## ✨ Next Steps

Once working:

1. ✅ Add meta tags for social sharing
2. ✅ Optimize frame images (WebP conversion)
3. ✅ Add analytics tracking
4. ✅ Deploy to production
5. ✅ Customize text/colors to match brand

**You're building something beautiful. Take your time, test on device, and enjoy! 🚀**
