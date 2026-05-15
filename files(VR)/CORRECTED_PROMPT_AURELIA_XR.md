# AURELIA XR - Corrected ScrollyTelling Prompt

## ACT AS:
A world-class Creative Developer (Awwwards-level) specializing in Next.js, Framer Motion, and high-performance scrollytelling experiences.

## THE TASK:
Build a high-end scrollytelling landing page for the fictional product brand **"AURELIA XR"** (Premium VR Headset).

The core mechanic is a scroll-linked animation that plays an image sequence of an "Ultra-premium VR headset" visually exploding (disassembling) and reassembling as the user scrolls down the page.

## CRITICAL FIXES:
✅ **BACKGROUND COLOR**: #E8DCC8 (warm beige/tan - sampled from VR headset images)
✅ **FRAME COUNT**: 40 frames total
✅ **FRAME NAMING**: `ezgif-frame-001.png` through `ezgif-frame-040.png` (with leading zeros)
✅ **IMAGE ASPECT RATIO**: Maintain original frame aspect ratio (~16:9 landscape)
✅ **DEVICE RESPONSIVENESS**: Handle mobile portrait & desktop landscape layouts

## TECH STACK:
- Framework: Next.js 14 (App Router)
- Styling: Tailwind CSS
- Animation: Framer Motion
- Rendering: HTML5 Canvas (for performance)

## VISUAL DIRECTION & COLOR:

### Seamless Blending:
- The website background MUST perfectly match the background color of the image sequence
- No visible frame edges or clipping
- Warm, premium studio aesthetic

### Color Palette:
- **BACKGROUND**: #E8DCC8 (warm beige)
- **Subtle Gradient** (Optional): #F2E6D9 → #E8DCC8 → #DDD0BB
- **Typography**: Geist (fallback: Inter / San Francisco)
- **Text Colors**:
  - Headings: text-black/85
  - Body: text-black/55

### Layout Rules:
- Desktop: Full viewport canvas + centered
- Mobile: Portrait orientation with canvas fitting within viewport
- Maintain 1:1 aspect ratio for product center

## IMPLEMENTATION DETAILS:

### 1. The Sticky Canvas Component
Create a component called `AureliaScrollExperience.tsx` with:
- Outer container: `h-[500vh]` (extended scroll runway for 40 frames)
- Canvas element:
  - `position: sticky`
  - `top-0`
  - `h-screen`
  - `w-full`
  - Perfectly centered on screen
  - Fills viewport with proper aspect ratio maintaining

### 2. Scroll Logic - CRITICAL:
- Load all **40 image frames** in sequence:
  - `ezgif-frame-001.png`
  - `ezgif-frame-002.png`
  - ... through ...
  - `ezgif-frame-040.png`
  
- Use `useScroll` from Framer Motion to map:
  - Scroll progress: 0 → 1
  - Frame index: 0 → 39
  
- On every scroll update:
  - Calculate current frame index with smooth interpolation
  - Draw the corresponding image to canvas
  - Ensure NO visible stutter or frame skipping
  - Handle image preloading before animation starts

### 3. Text Overlays (The Story)

Scroll-synced text that animates as the product disassembles and reassembles:

| Scroll % | Heading | Alignment | State |
|----------|---------|-----------|-------|
| **0%** | "Presence, Reimagined" | Centered | Product intact |
| **25%** | "Precision Optics.\nHuman-Centered Design." | Left aligned | Product begins separating |
| **50%** | "Engineering You Can Feel." | Right aligned | Product fully exploded |
| **75%** | "Crafted for Reality." | Left aligned | Components floating |
| **100%** | "Step Into A New Reality" | Centered | Product reassembled |

**Text Animation Style:**
- Fade in/out with subtle 20-30px vertical drift
- Opacity transitions: 0 → 1 → 0
- Sync with frame progress for cinematic feel
- Never overlap with product area

### 4. Loading & Polish

**Loading State:**
- Show spinner while all 40 frames preload
- Display progress: "Loading... 15/40" or similar
- Do NOT start scroll animation until 100% loaded
- Fallback: Show frame-001 as placeholder

**Mobile Optimization:**
- Canvas scales to fit viewport (contain mode)
- Maintain aspect ratio on all screen sizes
- Handle orientation changes gracefully
- Touch scroll smoothing enabled

**Performance:**
- Preload all frames into memory before scroll starts
- Use requestAnimationFrame for canvas draws
- Debounce scroll event handlers
- Convert PNG frames to WebP if file size is concern (optional)

## FILE STRUCTURE:

```
app/
├── page.tsx                          (Main landing page)
├── components/
│   └── AureliaScrollExperience.tsx   (Scroll component)
├── globals.css                       (Tailwind + custom styles)
└── public/
    └── frames/
        ├── ezgif-frame-001.png
        ├── ezgif-frame-002.png
        └── ... (all 40 frames)
```

## CRITICAL REQUIREMENTS:

✅ Canvas draws exactly match frame center (no stretching/squashing)
✅ Background color seamless with image backgrounds
✅ Scroll sensitivity tuned to ~0.025 frames per 1px scroll
✅ Text never blocks or obscures the product
✅ No console errors or warnings
✅ Works on mobile portrait (iPhone) AND desktop landscape
✅ Loading completes before first interaction
✅ Smooth 60fps animation (no dropped frames)

## OUTPUT REQUIRED:
- `page.tsx` - Main landing page with scroll container
- `AureliaScrollExperience.tsx` - Scroll animation component
- `globals.css` - All styling and Tailwind config
- BONUS: `public/frames/` directory structure with frame naming guide
