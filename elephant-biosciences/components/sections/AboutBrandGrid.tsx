"use client";
import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export default function AboutBrandGrid() {
  const gridRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Fade-in animation for the whole grid
      gsap.fromTo(
        ".brand-grid-main",
        { y: 60, opacity: 0, scale: 0.95 },
        {
          y: 0,
          opacity: 1,
          scale: 1,
          duration: 1.2,
          ease: "power4.out",
          scrollTrigger: {
            trigger: gridRef.current,
            start: "top 75%",
            toggleActions: "play none none reset",
          },
        }
      );
      // Staggered fade-in for each block
      gsap.fromTo(
        ".brand-block",
        { y: 40, opacity: 0, scale: 0.95 },
        {
          y: 0,
          opacity: 1,
          scale: 1,
          duration: 0.8,
          stagger: 0.25,
          ease: "power3.out",
          scrollTrigger: {
            trigger: gridRef.current,
            start: "top 70%",
            toggleActions: "play none none reset",
          },
        }
      );
    }, gridRef);
    return () => ctx.revert();
  }, []);

  return (
    <div
      ref={gridRef}
      className="brand-grid-main relative z-10 max-w-7xl mx-auto px-6 py-24"
    >
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 text-white">
        {/* LEFT BRAND COLUMN */}
        <div className="lg:col-span-4 flex flex-col gap-8">
          {/* Logo */}
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 border border-white/70 rounded-full flex items-center justify-center">
              <span className="text-lg font-semibold">JR</span>
            </div>
            <span className="text-xl font-light tracking-wide">Jesko Jets</span>
          </div>

          {/* EST Info */}
          <div className="text-sm font-light text-white/80 leading-relaxed">
            <div className="uppercase tracking-widest text-xs mb-1">Est.</div>
            <div>By Evgeny Demidenko</div>
            <div>2018</div>
          </div>
        </div>

        {/* RIGHT CONTENT GRID */}
        <div className="lg:col-span-8 grid grid-cols-1 md:grid-cols-2 gap-x-20 gap-y-24">
          {/* Block 1 */}
          <div className="brand-block">
            <h3 className="text-3xl md:text-4xl font-light leading-snug">
              Direct Access to <br /> Private Travel
            </h3>
            <div className="w-10 h-px bg-white my-6" />
            <p className="text-sm leading-relaxed text-white/90 max-w-md">
              Fly beyond boundaries with Jesko Jets. Our global operations
              ensure seamless, personalized travel experiences — from the first
              call to landing. Every journey is tailored to your comfort,
              privacy, and schedule.
            </p>
          </div>

          {/* Block 2 */}
          <div className="brand-block">
            <h3 className="text-3xl md:text-4xl font-light leading-snug">
              Your Freedom to <br /> Enjoy Life
            </h3>
            <div className="w-10 h-px bg-white my-6" />
            <p className="text-sm leading-relaxed text-white/90 max-w-md">
              We value your time above all. Jesko Jets gives you the freedom to
              live, work, and relax wherever life takes you — without
              compromise.
            </p>
          </div>

          {/* Block 3 */}
          <div className="brand-block">
            <h3 className="text-3xl md:text-4xl font-light leading-snug">
              Precision and <br /> Excellence
            </h3>
            <div className="w-10 h-px bg-white my-6" />
            <p className="text-sm leading-relaxed text-white/90 max-w-md">
              Each detail of your flight — from route planning to in-flight
              service — reflects our dedication to perfection. Our crew and
              fleet meet the highest global standards.
            </p>
          </div>

          {/* Block 4 */}
          <div className="brand-block">
            <h3 className="text-3xl md:text-4xl font-light leading-snug">
              Global Reach, <br /> Personal Touch
            </h3>
            <div className="w-10 h-px bg-white my-6" />
            <p className="text-sm leading-relaxed text-white/90 max-w-md">
              With access to destinations in over 150 countries, Jesko Jets
              brings the world closer to you. Our experts manage every aspect of
              your flight, ensuring a smooth and effortless journey.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
