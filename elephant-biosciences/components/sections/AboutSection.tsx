"use client";
import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export default function AboutSection() {
  const sectionRef = useRef<HTMLDivElement>(null);

  // Scroll to top on page load
  useEffect(() => {
    if (typeof window !== "undefined") {
      window.scrollTo({ top: 0, left: 0, behavior: "auto" });
    }
  }, []);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // TITLE REVEAL - slide up + opacity
      gsap.fromTo(
        ".about-title",
        { y: 60, opacity: 0, scale: 0.95 },
        {
          y: 0,
          opacity: 1,
          scale: 1,
          duration: 1.2,
          ease: "power4.out",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 75%",
            toggleActions: "play none none reset",
            // Animation will play every time the section enters the viewport
          },
        }
      );

      // INFO ITEMS STAGGER - fade up + scale
      gsap.fromTo(
        ".about-item",
        { y: 40, opacity: 0, scale: 0.95 },
        {
          y: 0,
          opacity: 1,
          scale: 1,
          duration: 0.8,
          stagger: 0.25,
          ease: "power3.out",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 70%",
            toggleActions: "play none none reset",
            // Animation will play every time the section enters the viewport
          },
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section className="relative min-h-screen w-full flex items-center bg-transparent">
      <div
        ref={sectionRef}
        className="relative z-10 max-w-7xl mx-auto px-6 py-20"
      >
        <div className="max-w-5xl">
          <h2 className="about-title text-white text-4xl md:text-6xl lg:text-7xl font-light leading-tight mb-8">
            Elephant Biosciences<sup className="text-1xl">®</sup> is a leading
            biotech research laboratory with over 5,000 molecular studies
            completed globally. From research institutions to innovative startup
            labs, our partners trust us to deliver absolute scientific
            precision.
          </h2>

          <div className="flex flex-wrap gap-8 mt-16 text-white/90">
            <div className="about-item flex items-center gap-3">
              <div className="w-10 h-10 rounded-full border border-white/40 flex items-center justify-center">
                🔬
              </div>
              <div>
                <div className="text-xs uppercase tracking-wider text-white/70">
                  EST.
                </div>
                <div className="text-sm font-light">SCIENTIFIC EXCELLENCE</div>
                <div className="text-sm font-light">SINCE 2024</div>
              </div>
            </div>

            <div className="about-item flex items-center gap-3">
              <div>
                <div className="text-lg font-light">Molecular Accuracy</div>
                <div className="text-sm text-white/70">Research Standards</div>
              </div>
            </div>

            <div className="about-item flex items-center gap-3">
              <div>
                <div className="text-lg font-light">Innovation at Scale</div>
                <div className="text-sm text-white/70">Future of Biology</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
