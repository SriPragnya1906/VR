"use client";

import { useEffect, useRef, useState } from "react";
import { useScroll, useTransform, motion } from "framer-motion";

const TOTAL_FRAMES = 40;
const FRAME_PREFIX = "ezgif-frame";

export default function AureliaScrollExperience() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const [imagesLoaded, setImagesLoaded] = useState(false);
  const [loadProgress, setLoadProgress] = useState(0);
  const [images, setImages] = useState<HTMLImageElement[]>([]);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"],
  });

  // Transform scroll progress to frame index
  const frameIndex = useTransform(scrollYProgress, (progress) => {
    return Math.min(TOTAL_FRAMES - 1, Math.floor(progress * TOTAL_FRAMES));
  });

  // Load all frames
  useEffect(() => {
    const loadFrames = async () => {
      const loadedImages: HTMLImageElement[] = [];

      for (let i = 1; i <= TOTAL_FRAMES; i++) {
        const frameNum = String(i).padStart(3, "0");
        const img = new Image();
        img.src = `/frames/${FRAME_PREFIX}-${frameNum}.png`;

        await new Promise<void>((resolve, reject) => {
          img.onload = () => {
            loadedImages.push(img);
            setLoadProgress(Math.round((i / TOTAL_FRAMES) * 100));
            resolve();
          };
          img.onerror = () => {
            console.error(`Failed to load frame ${frameNum}`);
            reject();
          };
        });
      }

      setImages(loadedImages);
      setImagesLoaded(true);
    };

    loadFrames().catch((err) => {
      console.error("Error loading frames:", err);
    });
  }, []);

  // Draw frames to canvas
  useEffect(() => {
    if (!canvasRef.current || !imagesLoaded || images.length === 0) return;

    const canvas = canvasRef.current;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    // Set canvas size to match first image aspect ratio
    const firstImg = images[0];
    canvas.width = firstImg.width;
    canvas.height = firstImg.height;

    const unsubscribe = frameIndex.onChange((index) => {
      const imgIndex = Math.floor(index);
      const currentImg = images[Math.min(imgIndex, images.length - 1)];

      if (currentImg) {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        ctx.drawImage(currentImg, 0, 0, canvas.width, canvas.height);
      }
    });

    // Initial draw
    ctx.drawImage(firstImg, 0, 0);

    return () => unsubscribe();
  }, [imagesLoaded, images, frameIndex]);

  return (
    <div
      ref={containerRef}
      className="relative w-full h-[500vh] bg-gradient-to-b from-[#E8DCC8] via-[#E8DCC8] to-[#DDD0BB]"
    >
      {/* Loading State */}
      {!imagesLoaded && (
        <div className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-gradient-to-b from-[#F2E6D9] to-[#E8DCC8]">
          <div className="space-y-6 text-center">
            <div className="w-16 h-16 mx-auto">
              <div className="w-full h-full border-2 border-black/20 border-t-black/50 rounded-full animate-spin" />
            </div>
            <div className="space-y-2">
              <p className="text-lg font-light text-black/85">
                Loading AURELIA XR
              </p>
              <p className="text-sm text-black/60">
                {loadProgress}% — Initializing Experience
              </p>
            </div>
          </div>
        </div>
      )}

      {/* Sticky Canvas Container */}
      <div className="sticky top-0 w-full h-screen flex items-center justify-center overflow-hidden bg-gradient-to-b from-[#E8DCC8] to-[#DDD0BB]">
        <canvas
          ref={canvasRef}
          className="max-w-full max-h-full object-contain"
          style={{
            width: "auto",
            height: "auto",
            maxWidth: "100%",
            maxHeight: "100%",
          }}
        />
      </div>

      {/* Scroll Text Overlays */}
      <TextOverlay progress={scrollYProgress} />
    </div>
  );
}

// Text Overlay Component
function TextOverlay({
  progress,
}: {
  progress: import("framer-motion").MotionValue<number>;
}) {
  const textContent = [
    { progress: 0, text: "Presence,\nReimagined", align: "center" },
    {
      progress: 0.25,
      text: "Precision Optics.\nHuman-Centered Design.",
      align: "left",
    },
    {
      progress: 0.5,
      text: "Engineering\nYou Can Feel.",
      align: "right",
    },
    {
      progress: 0.75,
      text: "Crafted for\nReality.",
      align: "left",
    },
    {
      progress: 1,
      text: "Step Into A\nNew Reality",
      align: "center",
    },
  ];

  return (
    <div className="fixed inset-0 pointer-events-none overflow-hidden">
      {textContent.map((content, idx) => (
        <TextSection
          key={idx}
          progress={progress}
          content={content}
          index={idx}
        />
      ))}
    </div>
  );
}

function TextSection({
  progress,
  content,
  index,
}: {
  progress: import("framer-motion").MotionValue<number>;
  content: { progress: number; text: string; align: string };
  index: number;
}) {
  const targetStart = Math.max(0, content.progress - 0.15);
  const targetEnd = Math.min(1, content.progress + 0.15);

  const opacity = useTransform(progress, [targetStart, content.progress, targetEnd], [0, 1, 0]);

  const yOffset = useTransform(progress, [targetStart, content.progress, targetEnd], [30, 0, -30]);

  const alignmentClass =
    content.align === "center"
      ? "text-center left-1/2 -translate-x-1/2"
      : content.align === "left"
        ? "text-left left-8 md:left-16"
        : "text-right right-8 md:right-16";

  return (
    <motion.div
      className={`absolute top-1/2 -translate-y-1/2 ${alignmentClass} max-w-2xl`}
      style={{ opacity, y: yOffset }}
    >
      <h2 className="text-4xl md:text-6xl font-light tracking-tight text-black/85 whitespace-pre-line leading-tight">
        {content.text}
      </h2>
    </motion.div>
  );
}
