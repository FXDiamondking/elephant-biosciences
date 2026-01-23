"use client";

import { motion } from "framer-motion";

export default function Hero() {
  return (
    <section className="relative h-screen w-full overflow-hidden">
      {/* Video Background */}
      <video
        className="absolute inset-0 w-full h-full object-cover z-0"
        src="/videos/movement.mp4"
        autoPlay
        loop
        muted
        playsInline
      />
      {/* Content */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1.5 }}
        className="relative z-10 flex h-full flex-col items-center justify-center text-center px-6"
      >
        <h1 className="text-white text-5xl md:text-7xl lg:text-8xl font-light tracking-[0.3em] mb-4">
          Jesko Jets
        </h1>

        {/* Book Flight Button */}
        <div className="absolute bottom-20 left-1/2 -translate-x-1/2 flex items-center gap-4">
          <button className="bg-white text-black px-8 py-3 rounded-full text-sm font-medium hover:bg-white/90 transition-colors">
            Book the Flight
          </button>
          <button className="w-12 h-12 rounded-full bg-white/10 backdrop-blur-sm border border-white/20 flex items-center justify-center hover:bg-white/20 transition-colors">
            <svg
              className="w-5 h-5 text-white"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M19 14l-7 7m0 0l-7-7m7 7V3"
              />
            </svg>
          </button>
        </div>
      </motion.div>
    </section>
  );
}
