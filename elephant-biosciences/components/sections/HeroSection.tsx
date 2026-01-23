"use client";

import {
  motion,
  MotionValue,
  useScroll,
  useSpring,
  useTransform,
} from "framer-motion";
import { forwardRef, useRef } from "react";

interface HeroSectionProps {
  canvasRef: React.RefObject<HTMLCanvasElement>;
  isImagesLoaded: boolean;
  currentFrame: number;
  onProgressChange: (progress: MotionValue<number>) => void;
}

const HeroSection = forwardRef<HTMLElement, HeroSectionProps>(
  ({ canvasRef, isImagesLoaded, currentFrame, onProgressChange }, ref) => {
    const sectionRef = useRef<HTMLElement>(null);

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

    return (
      <section
        ref={sectionRef}
        className="relative"
        style={{
          height: "400vh",
          background: "url('/images/base.jpg') center center / cover no-repeat",
        }}
      >
        <div
          className="sticky top-0 h-screen flex items-center justify-center overflow-hidden"
          style={{
            background:
              "url('/images/base.jpg') center center / cover no-repeat",
          }}
        >
          {/* Canvas background only, eyepiece frame removed */}
          <div className="absolute inset-0 flex items-center justify-center">
            <div
              className="relative"
              style={{
                width: "70vw",
                maxWidth: "800px",
                aspectRatio: "1",
              }}
            >
              <canvas
                ref={canvasRef}
                style={{
                  width: "100%",
                  height: "100%",
                  objectFit: "cover",
                  opacity: isImagesLoaded ? 1 : 0,
                  transition: "opacity 0.5s",
                }}
              />
            </div>
          </div>
          {/* Left Content - "We are precision" */}
          <motion.div
            className="absolute left-8 md:left-20 top-1/4 -translate-y-1/2 max-w-md z-10"
            style={{ opacity: textOpacity, y: textY }}
          >
            <h1 className="font-bold mb-8">
              <div className="text-5xl md:text-7xl leading-tight text-gray-900 drop-shadow-lg">
                We are
              </div>
              <div className="text-5xl md:text-7xl leading-tight bg-gradient-to-r from-orange-700 to-blue-700 bg-clip-text text-transparent drop-shadow-lg">
                precision
              </div>
            </h1>

            <div className="space-y-6">
              <h2 className="text-xl md:text-2xl font-light text-gray-900 drop-shadow-lg">
                Your
                <br />
                gateway to
                <br />
                discovery
              </h2>

              <div className="w-12 h-0.5 bg-gradient-to-r from-blue-700 to-orange-700"></div>

              <p className="text-gray-800 text-sm md:text-base leading-relaxed opacity-95 drop-shadow-lg">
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
              <div className="text-5xl md:text-7xl leading-tight text-gray-900 drop-shadow-lg">
                We are
              </div>
              <div className="text-5xl md:text-7xl leading-tight bg-gradient-to-l from-blue-700 to-orange-700 bg-clip-text text-transparent drop-shadow-lg">
                innovation
              </div>
            </h1>
          </motion.div>

          {/* Bottom CTA */}
          <motion.div
            className="absolute bottom-20 left-1/2 -translate-x-1/2 flex items-center gap-4 z-10"
            style={{ opacity: textOpacity }}
          >
            <button className="glass bg-white/80 backdrop-blur-md border border-gray-300 text-blue-900 px-8 py-3 rounded-full font-semibold hover:bg-white transition-all hover:scale-105 shadow-lg">
              Explore Products
            </button>
            <button className="glass bg-blue-700/20 backdrop-blur-md border border-blue-700/40 text-blue-700 p-3 rounded-full hover:bg-blue-700/30 transition-all hover:scale-105 shadow-lg">
              <svg
                className="w-6 h-6"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M14 5l7 7m0 0l-7 7m7-7H3"
                />
              </svg>
            </button>
          </motion.div>

          {/* Scroll Indicator */}
          <motion.div
            className="absolute bottom-20 right-8 flex items-center gap-32 text-blue-900 text-sm drop-shadow-lg"
            style={{ opacity: textOpacity }}
          >
            <div className="flex items-center gap-2">
              <span className="tracking-widest">SCROLL DOWN</span>
              <div className="w-px h-12 bg-blue-700/50"></div>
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
