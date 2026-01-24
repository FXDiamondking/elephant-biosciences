"use client";

import {
  motion,
  MotionValue,
  useScroll,
  useSpring,
  useTransform,
} from "framer-motion";
import { forwardRef, useRef } from "react";
import { useRouter } from "next/navigation";

interface HeroSectionProps {
  canvasRef: React.RefObject<HTMLCanvasElement>;
  isImagesLoaded: boolean;
  currentFrame: number;
  onProgressChange: (progress: MotionValue<number>) => void;
}

const HeroSection = forwardRef<HTMLElement, HeroSectionProps>(
  ({ canvasRef, isImagesLoaded, currentFrame, onProgressChange }, ref) => {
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
          {/* Full Screen Canvas background */}
          <div className="absolute inset-0">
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
          <div className="absolute bottom-20 left-1/2 -translate-x-1/2 flex items-center gap-4 z-10">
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
          </div>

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
