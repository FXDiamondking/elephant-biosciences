// src/app/page.tsx
"use client";

import { useRef, useState, useEffect, useCallback } from "react";
import {
  motion,
  AnimatePresence,
  MotionValue,
  useScroll,
  useTransform,
} from "framer-motion";
import NavigationBar from "../components/sections/NavigationBar";
import LoadingSection from "../components/sections/LoadingSection";
import WindowZoomSection from "../components/sections/WindowZoomSection";
import MicroscopeSequenceSection from "../components/sections/MicroscopeSequenceSection";
import BacteriaSection from "../components/sections/BacteriaSection";
import ProductHeroSection from "../components/sections/ProductHeroSection";
import TechnicalSpecs from "../components/sections/TechnicalSpecs";
import StatsOverviewSection from "../components/sections/StatsOverviewSection";
import FeaturesSection from "../components/sections/FeaturesSection";
import FooterSection from "../components/sections/FooterSection";
import {
  loadMicroscopeImages,
  renderFrameToCanvas,
  TOTAL_FRAMES,
} from "../lib/imageUtils";
import AboutBrandGrid from "components/sections/AboutBrandGrid";
import AboutSection from "components/sections/AboutSection";
import Hero from "components/sections/Hero";
import HeroSection from "components/sections/HeroSection";

export default function Home() {
  // Refs
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const imagesRef = useRef<HTMLImageElement[]>([]);
  const frameRef = useRef(0);
  const rafRef = useRef<number>();

  // States
  const [scrollY, setScrollYState] = useState(0);
  const [mouseX, setMouseX] = useState(0);
  const [mouseY, setMouseY] = useState(0);
  const [windowHeight, setWindowHeight] = useState(1000);
  const [techSpecsVisible, setTechSpecsVisible] = useState(false);
  const [loadingProgress, setLoadingProgress] = useState(0);
  const [isImagesLoaded, setIsImagesLoaded] = useState(false);
  const [currentFrame, setCurrentFrame] = useState(0);
  const [microscopeProgress, setMicroscopeProgress] =
    useState<MotionValue<number> | null>(null);

  const { scrollYProgress: totalProgress } = useScroll();

  // Opacity for the internal title (revealed via mask)
  // Vanishes as the persistent title fades in to avoid doubling
  const internalTitleOpacity = useTransform(totalProgress, [0.3, 0.33], [1, 0]);

  // Persistent Title Animation (Moves to top after zoom)
  // Zoom ends at 600vh. Total page is 1800vh. 600/1800 = 0.33
  // Handover scale matches the end scale of HeroSection (1.0)
  const titleY = useTransform(totalProgress, [0.38, 0.45], ["50%", "24px"]);
  const titleScale = useTransform(totalProgress, [0.38, 0.45], [1, 0.45]);
  const titleOpacity = useTransform(
    totalProgress,
    [0.3, 0.33, 0.95, 1],
    [0, 1, 1, 0]
  );

  // Background Video Animation (Reveals as we zoom)
  const videoOpacity = useTransform(
    totalProgress,
    [0.18, 0.32], // Gradually reveal between middle of zoom and end of zoom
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
      const newFrame = Math.min(
        Math.floor(latest * TOTAL_FRAMES),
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
      const techSpecsThreshold = window.innerHeight * 12;
      setTechSpecsVisible(window.scrollY > techSpecsThreshold);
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

  // Mouse tracking for bacteria scene
  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      setMouseX((e.clientX / window.innerWidth) * 2 - 1);
      setMouseY(-(e.clientY / window.innerHeight) * 2 + 1);
    };

    window.addEventListener("mousemove", handleMouseMove);
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, []);

  const totalScrollProgress = scrollY / (windowHeight * 18);

  return (
    <div style={{ minHeight: "1800vh", backgroundColor: "#000" }}>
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

      {/* Phase 1: Airplane Window Zoom
      <WindowZoomSection
        canvasRef={canvasRef}
        isImagesLoaded={isImagesLoaded}
      /> */}

      {/* Microscope Zoom - Reveals Home Content through its lens */}
      <HeroSection
        canvasRef={canvasRef}
        isImagesLoaded={isImagesLoaded}
        currentFrame={currentFrame}
        onProgressChange={(progress: MotionValue<number>) =>
          setMicroscopeProgress(progress)
        }
      >
        <Hero opacity={internalTitleOpacity} />
      </HeroSection>

      {/* Main content revealed after zoom */}
      <div className="relative">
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

        <div className="relative z-10">
          <AboutSection />
          <AboutBrandGrid />

          {microscopeProgress && (
            <BacteriaSection
              mouseX={mouseX}
              mouseY={mouseY}
              microscopeProgress={microscopeProgress}
            />
          )}

          <ProductHeroSection />
          <TechnicalSpecs isVisible={techSpecsVisible} />
          <StatsOverviewSection />
          <FeaturesSection />
          <FooterSection />
        </div>
      </div>
    </div>
  );
}
