// src/app/home/page.tsx
"use client";

import AboutBrandGrid from "../../components/sections/AboutBrandGrid";
import AboutSection from "../../components/sections/AboutSection";
import Hero from "../../components/sections/Hero";

export default function HomePage({ titleOpacity = 1 }: { titleOpacity?: any }) {
  return (
    <div className="relative w-full">
      {/* Background Video - positioned to cover all content */}
      <div className="fixed inset-0 z-0">
        <video
          autoPlay
          loop
          muted
          playsInline
          className="w-full h-full object-cover"
        >
          <source src="/videos/movement.mp4" type="video/mp4" />
        </video>
      </div>

      {/* Content Sections */}
      <div className="relative z-10">
        <Hero opacity={titleOpacity} />
      </div>
    </div>
  );
}
