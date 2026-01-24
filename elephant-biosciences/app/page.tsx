// src/app/page.tsx
"use client";

import { useRef, useState, useEffect, useCallback } from "react";
import Image from "next/image";
import {
  motion,
  AnimatePresence,
  MotionValue,
  useScroll,
  useTransform,
} from "framer-motion";
import NavigationBar from "../components/sections/NavigationBar";
import LoadingSection from "../components/sections/LoadingSection";
import HeroSection from "../components/sections/HeroSection";
import {
  loadMicroscopeImages,
  renderFrameToCanvas,
  TOTAL_FRAMES,
} from "../lib/imageUtils";
import AboutBrandGrid from "../components/sections/AboutBrandGrid";
import AboutSection from "../components/sections/AboutSection";
import HomePage from "./home/page";

export default function Home() {
  // Refs
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const imagesRef = useRef<HTMLImageElement[]>([]);
  const frameRef = useRef(0);
  const rafRef = useRef<number>();

  // States
  const [scrollY, setScrollYState] = useState(0);
  const [windowHeight, setWindowHeight] = useState(1000);
  const [loadingProgress, setLoadingProgress] = useState(0);
  const [isImagesLoaded, setIsImagesLoaded] = useState(false);
  const [currentFrame, setCurrentFrame] = useState(0);
  const [microscopeProgress, setMicroscopeProgress] =
    useState<MotionValue<number> | null>(null);

  const { scrollYProgress: totalProgress } = useScroll();

  // Opacity for the internal title (revealed via mask)
  // Vanishes as the persistent title fades in for a "handoff" effect
  const internalTitleOpacity = useTransform(totalProgress, [0.59, 0.6], [1, 0]);

  // Persistent Title Animation (Moves to top after zoom)
  // Starts appearing exactly when the internal one begins to fade
  const titleY = useTransform(totalProgress, [0.6, 0.75], ["45vh", "24px"]);
  const titleScale = useTransform(totalProgress, [0.6, 0.75], [1.2, 0.45]);
  const titleOpacity = useTransform(
    totalProgress,
    [0.59, 0.6, 0.98, 1],
    [0, 1, 1, 0]
  );

  // Background Video Animation (Reveals as we zoom)
  const videoOpacity = useTransform(
    totalProgress,
    [0.4, 0.6], // Fully visible by the time the iris opens
    [0, 1]
  );

  // Preload microscope images
  useEffect(() => {
    let isMounted = true;

    loadMicroscopeImages((progress: number) => {
      if (isMounted) {
        setLoadingProgress(progress);
      }
    }).then((images: HTMLImageElement[]) => {
      if (isMounted) {
        imagesRef.current = images;
        setIsImagesLoaded(true);
      }
    });

    return () => {
      isMounted = false;
    };
  }, []);

  // Render frame to canvas
  const renderFrame = useCallback((frameIndex: number) => {
    const canvas = canvasRef.current;
    const img = imagesRef.current[frameIndex];
    if (canvas && img) {
      renderFrameToCanvas(canvas, img);
    }
  }, []);

  // Animation loop for canvas
  useEffect(() => {
    if (!isImagesLoaded) return;

    const animate = () => {
      const frame = frameRef.current;
      if (imagesRef.current[frame]) {
        renderFrame(frame);
      }
      rafRef.current = requestAnimationFrame(animate);
    };

    rafRef.current = requestAnimationFrame(animate);

    return () => {
      if (rafRef.current) {
        cancelAnimationFrame(rafRef.current);
      }
    };
  }, [isImagesLoaded, renderFrame]);

  // Update frame based on microscope scroll
  useEffect(() => {
    if (!microscopeProgress) return;

    const unsubscribe = microscopeProgress.on("change", (latest) => {
      if (!isImagesLoaded) return;
      // Exponential zoom curve for a more realistic "slow-to-fast" feel
      // Starts slow and accelerates as it reaches the end
      const easedProgress = Math.pow(latest, 1.5);
      const newFrame = Math.min(
        Math.floor(easedProgress * TOTAL_FRAMES),
        TOTAL_FRAMES - 1
      );
      frameRef.current = Math.max(0, newFrame);
      setCurrentFrame(Math.max(0, newFrame));
    });

    return unsubscribe;
  }, [microscopeProgress, isImagesLoaded]);

  // General scroll handling
  useEffect(() => {
    const handleScroll = () => {
      setScrollYState(window.scrollY);
    };

    const handleResize = () => {
      setWindowHeight(window.innerHeight);
    };

    // Initialize window height
    handleResize();

    window.addEventListener("scroll", handleScroll, { passive: true });
    window.addEventListener("resize", handleResize);

    return () => {
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("resize", handleResize);
    };
  }, []);

  const totalScrollProgress = scrollY / (windowHeight * 9);

  return (
    <div style={{ minHeight: "900vh", backgroundColor: "#0a0a0b" }}>
      {/* Loading Screen */}
      <AnimatePresence>
        {!isImagesLoaded && (
          <LoadingSection loadingProgress={loadingProgress} />
        )}
      </AnimatePresence>

      {/* Progress Bar */}
      <div
        style={{
          position: "fixed",
          top: 0,
          left: 0,
          height: "2px",
          background: "linear-gradient(90deg, #ff2d55, #ff6b2c, #ffb800)",
          zIndex: 9998,
          width: `${totalScrollProgress * 100}%`,
          opacity: isImagesLoaded ? 1 : 0,
          transition: "opacity 0.5s",
        }}
      />

      {/* Noise Overlay */}
      <div
        style={{
          position: "fixed",
          inset: 0,
          zIndex: 50,
          pointerEvents: "none",
          opacity: 0.025,
          mixBlendMode: "overlay",
          backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 512 512' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.8' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)'/%3E%3C/svg%3E")`,
        }}
      />

      {/* Persistent Brand Title */}
      <motion.div
        className="fixed left-0 right-0 z-[100] flex justify-center pointer-events-none"
        style={{
          top: "0",
          y: titleY,
          scale: titleScale,
          opacity: titleOpacity,
          transformOrigin: "center center",
        }}
      >
        <h1 className="text-white text-5xl md:text-7xl lg:text-5xl font-light tracking-[0.2em]">
          Elephant Biosciences
        </h1>
      </motion.div>

      {/* Navigation */}
      <NavigationBar
        scrollY={scrollY}
        isImagesLoaded={isImagesLoaded}
        transparent={scrollY > windowHeight * 4}
      />

      {/* Microscope Zoom - Reveals Full Content through its lens */}
      <HeroSection
        canvasRef={canvasRef}
        isImagesLoaded={isImagesLoaded}
        currentFrame={currentFrame}
        onProgressChange={(progress: MotionValue<number>) =>
          setMicroscopeProgress(progress)
        }
      >
        <HomePage titleOpacity={internalTitleOpacity} />
      </HeroSection>

      {/* Persist video across remaining sections */}
      <div className="fixed inset-0 z-0 pointer-events-none">
        <motion.video
          autoPlay
          loop
          muted
          playsInline
          className="absolute top-0 left-0 w-full h-full object-cover"
          style={{
            opacity: videoOpacity,
          }}
        >
          <source src="/videos/movement.mp4" type="video/mp4" />
        </motion.video>
      </div>

      <AboutSection />
      <AboutBrandGrid />

      <div className="relative z-10">
        <div className="relative w-full min-h-screen bg-[#0a0a0b] flex flex-col items-center justify-center">
          {/* Subtle radial glow to match the brand section lighting */}
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_rgba(255,255,255,0.03)_0%,_transparent_80%)] pointer-events-none" />

          <div className="relative w-full h-screen">
            <Image
              src="/Elephant.png"
              alt="Elephant Biosciences"
              fill
              className="object-cover relative z-10"
              priority
            />
          </div>
        </div>
      </div>
    </div>
  );
}
