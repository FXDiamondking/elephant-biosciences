"use client";

import {
  motion,
  MotionValue,
  useScroll,
  useSpring,
  useTransform,
  useMotionTemplate,
} from "framer-motion";
import { forwardRef, useRef } from "react";
import { useRouter } from "next/navigation";
import { TOTAL_FRAMES } from "../../lib/imageUtils";
import DataPanel from "../ui/DataPanel";

interface HeroSectionProps {
  canvasRef: React.RefObject<HTMLCanvasElement>;
  isImagesLoaded: boolean;
  currentFrame: number;
  onProgressChange: (progress: MotionValue<number>) => void;
  children?: React.ReactNode;
}

const HeroSection = forwardRef<HTMLElement, HeroSectionProps>(
  (
    { canvasRef, isImagesLoaded, currentFrame, onProgressChange, children },
    ref
  ) => {
    const sectionRef = useRef<HTMLElement>(null);
    const router = useRouter();

    // Scroll tracking for zoom animation
    const { scrollYProgress } = useScroll({
      target: sectionRef,
      offset: ["start start", "end end"],
    });

    const smoothProgress = useSpring(scrollYProgress, {
      stiffness: 100,
      damping: 30,
      restDelta: 0.001,
    });

    // Pass progress to parent for frame updates
    onProgressChange(smoothProgress);

    // Fade out text and UI as zoom progresses
    const textOpacity = useTransform(smoothProgress, [0, 0.3], [1, 0]);
    const textY = useTransform(smoothProgress, [0, 0.3], [0, -50]);

    // Child Content Animation
    // We stay at opacity 1 to ensure a seamless "punch through"
    // without a black flicker before the page content takes over.
    const contentOpacity = useTransform(
      smoothProgress,
      [0, 0.98, 1],
      [1, 1, 1]
    );

    // Scaling the sequence canvas to create a "magnification" effect before the content swap
    // Syncing the scale so the "white bezel" stays aligned with the mask
    const canvasScale = useTransform(
      smoothProgress,
      [0, 0.7, 0.9, 0.97, 1],
      [1, 1.3, 1.6, 3, 5] // Pushing further to ensure total screen coverage
    );

    // Exponential scale for that "diving in" realistic zoom feel
    // Matches the new mask timing to ensure "Elephant Biosciences" remains
    // perfectly framed within the circle as it expands.
    // Syncing scale to be ALWAYS larger than the iris to prevent "rectangle edges"
    const contentScale = useTransform(
      smoothProgress,
      [0, 0.4, 0.7, 0.9, 0.95, 1],
      [0.2, 0.35, 0.65, 1.1, 1.3, 1.5] // Increased scale to swallow edges
    );

    // Using vmin to maintain a perfect circle relative to the smaller screen dimension
    const maskSizeValue = useTransform(
      smoothProgress,
      [0, 0.3, 0.7, 0.9, 0.97, 0.99, 1],
      [8.5, 14, 25, 42, 49.5, 150, 500]
    );
    const maskPercentage = useMotionTemplate`circle(${maskSizeValue}vmin at 50% 50%)`;

    // Fade out the microscope elements as we punch through
    // Timing synced with the mask expansion to conceal the "next page" logic
    const microscopeOpacity = useTransform(smoothProgress, [0.97, 1], [1, 0]);

    // Background body animations
    const backgroundScale = useTransform(smoothProgress, [0, 0.9], [1, 1.5]);
    const backgroundBlur = useTransform(smoothProgress, [0, 0.8, 1], [0, 2, 5]);

    // Dynamic vignette that expands with the mask to prevent "dark cloud" issue
    // Adjusted to match the new accelerating mask timing
    const vignetteInner = useTransform(
      smoothProgress,
      [0, 0.7, 0.95, 1],
      [10, 25, 45, 100]
    );
    const vignetteOuter = useTransform(
      smoothProgress,
      [0, 0.7, 0.95, 1],
      [25, 45, 65, 150]
    );

    // Slowly increase the "blackness" as we zoom in for a more cinematic feel
    // But we keep it slightly transparent at the end to avoid a hard black "blink"
    const vignetteColor1 = useTransform(
      smoothProgress,
      [0, 0.85],
      ["rgba(0,0,0,0.15)", "rgba(0,0,0,0.35)"]
    );
    const vignetteColor2 = useTransform(
      smoothProgress,
      [0, 0.85],
      ["rgba(0,0,0,0.4)", "rgba(0,0,0,0.7)"]
    );
    const vignetteColor3 = useTransform(
      smoothProgress,
      [0, 0.85],
      ["rgba(0,0,0,0.65)", "rgba(0,0,0,0.95)"]
    );

    const vignetteOpacity = useTransform(smoothProgress, [0.93, 0.98], [1, 0]);
    const vignetteGradient = useMotionTemplate`radial-gradient(circle at center, 
                  transparent ${vignetteInner}%, 
                  ${vignetteColor1} ${vignetteOuter}%, 
                  ${vignetteColor2} ${useTransform(
                    smoothProgress,
                    [0, 0.95],
                    [45, 200]
                  )}%, 
                  ${vignetteColor3} 100%
                )`;

    // Microscope UI data
    const magnification = Math.round(1 + (currentFrame / TOTAL_FRAMES) * 499);
    const focusDepth = ((currentFrame / TOTAL_FRAMES) * 5).toFixed(2);
    const frameNumber = (currentFrame + 1).toString().padStart(4, "0");

    return (
      <section
        ref={sectionRef}
        className="relative"
        style={{
          height: "600vh", // Extended to allow for slow cinematic zoom
        }}
      >
        <div className="sticky top-0 h-screen w-full flex items-center justify-center overflow-hidden">
          {/* Background Microscope Body - scales up as we zoom in */}
          <motion.div
            className="absolute inset-0 z-0"
            style={{
              background:
                "url('/images/base.jpg') center center / cover no-repeat",
              scale: backgroundScale,
              filter: useMotionTemplate`blur(${backgroundBlur}px)`,
              opacity: microscopeOpacity, // Dissolves as iris opens
            }}
          />

          {/* Full Screen Canvas background - also scales for depth */}
          <motion.div
            className="absolute inset-0 z-[1]"
            style={{
              scale: canvasScale,
              opacity: microscopeOpacity, // Dissolves as iris opens
            }}
          >
            <canvas
              ref={canvasRef}
              style={{
                width: "100%",
                height: "100%",
                objectFit: "cover",
              }}
            />
          </motion.div>

          {/* Global Darkener - dims the microscope body as we zoom into the lens */}
          <motion.div
            className="absolute inset-0 pointer-events-none z-[2]"
            style={{
              backgroundColor: "#0a0a0b",
              opacity: useTransform(
                smoothProgress,
                [0, 0.85, 0.92],
                [0, 0.5, 0]
              ),
            }}
          />

          {/* Child content revealed via microscope */}
          <motion.div
            className="absolute inset-0 z-[5] overflow-hidden w-full h-full"
            style={{
              opacity: contentOpacity,
              clipPath: maskPercentage,
              scale: contentScale,
              transformOrigin: "center center",
            }}
          >
            {children}
          </motion.div>

          {/* Microscope UI Overlay */}
          <motion.div
            className="absolute inset-0 z-20 pointer-events-none"
            style={{
              opacity: useTransform(
                smoothProgress,
                [0, 0.1, 0.9, 0.97],
                [0, 1, 1, 0]
              ),
            }}
          >
            {/* Dynamic Vignette - expands with the zoom */}
            <motion.div
              className="absolute inset-0"
              style={{
                background: vignetteGradient,
                opacity: vignetteOpacity,
              }}
            />

            {/* Data Panels */}
            <div className="absolute top-6 left-6 flex gap-3">
              <DataPanel
                label="MAGNIFICATION"
                value={`${magnification}×`}
                accent
              />
              <DataPanel label="FOCUS DEPTH" value={focusDepth} suffix="μm" />
            </div>
            <div className="absolute bottom-6 right-6 flex gap-3">
              <DataPanel label="FRAME" value={frameNumber} align="right" />
              <DataPanel
                label="PROGRESS"
                value={`${Math.round((currentFrame / TOTAL_FRAMES) * 100)}%`}
                align="right"
              />
            </div>
          </motion.div>

          {/* Left Content - "We are precision" */}
          <motion.div
            className="absolute left-8 md:left-20 top-1/4 -translate-y-1/2 max-w-md z-10"
            style={{ opacity: textOpacity, y: textY }}
          >
            <h1 className="font-bold mb-8">
              <div className="text-5xl md:text-7xl leading-tight text-[#8C2224] drop-shadow-lg">
                We are
              </div>
              <div className="text-5xl md:text-7xl leading-tight text-[#8C2224] drop-shadow-lg">
                precision
              </div>
            </h1>

            <div className="space-y-6">
              <h2 className="text-xl md:text-2xl font-light text-[#8C2224] drop-shadow-lg">
                Your
                <br />
                gateway to
                <br />
                discovery
              </h2>

              <div className="w-12 h-0.5 bg-[#8C2224]"></div>

              <p className="text-[#8C2224] text-sm md:text-base leading-relaxed opacity-95 drop-shadow-lg">
                Every compound is engineered with unparalleled
                <br />
                accuracy and research integrity — so you can focus on
                <br />
                breakthrough discoveries, while we ensure
                <br />
                molecular perfection.
              </p>
            </div>
          </motion.div>

          {/* Right Content - "We are innovation" */}
          <motion.div
            className="absolute right-8 md:right-20 top-1/2 -translate-y-1/2 max-w-md z-10 text-right"
            style={{ opacity: textOpacity, y: textY }}
          >
            <h1 className="font-bold">
              <div className="text-5xl md:text-7xl leading-tight text-[#8C2224] drop-shadow-lg">
                We are
              </div>
              <div className="text-5xl md:text-7xl leading-tight text-[#8C2224] drop-shadow-lg">
                innovation
              </div>
            </h1>
          </motion.div>

          {/* Bottom CTA */}
          <motion.div
            className="absolute bottom-20 left-1/2 -translate-x-1/2 flex items-center gap-4 z-10"
            style={{ opacity: textOpacity }}
          >
            <button
              onClick={() => router.push("/products")}
              style={{
                padding: "12px 24px",
                background: "#8C2224",
                border: "none",
                borderRadius: "100px",
                color: "#fff",
                fontSize: "15px",
                fontWeight: 700,
                cursor: "pointer",
                boxShadow: "0 4px 20px rgba(140, 34, 36, 0.15)",
                transition: "transform 0.3s, box-shadow 0.3s",
                letterSpacing: 0.5,
              }}
              onMouseEnter={(e) =>
                (e.currentTarget.style.transform = "scale(1.05)")
              }
              onMouseLeave={(e) =>
                (e.currentTarget.style.transform = "scale(1)")
              }
            >
              Explore Products
            </button>
          </motion.div>

          {/* Scroll Indicator */}
          <motion.div
            className="absolute bottom-20 right-8 flex items-center gap-32 text-[#8C2224] text-sm drop-shadow-lg"
            style={{ opacity: textOpacity }}
          >
            <div className="flex items-center gap-2">
              <span className="tracking-widest">SCROLL DOWN</span>
              <div className="w-px h-12 bg-[#8C2224]/50"></div>
            </div>
            <span className="tracking-wider">TO BEGIN EXPLORATION</span>
          </motion.div>
        </div>
      </section>
    );
  }
);

HeroSection.displayName = "HeroSection";

export default HeroSection;
