"use client";

import { motion } from "framer-motion";

export default function Hero({ opacity = 1 }: { opacity?: any }) {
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
        <motion.h1
          style={{ opacity }}
          className="text-white text-5xl md:text-7xl lg:text-5xl font-light tracking-[0.2em] mb-4"
        >
          Elephant Biosciences
        </motion.h1>
      </motion.div>
    </section>
  );
}
