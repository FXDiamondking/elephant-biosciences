"use client";

import { motion } from "framer-motion";
import { useState } from "react";

export default function Hero({ opacity = 1 }: { opacity?: any }) {
  const [zoomOver, setZoomOver] = useState(false);
  return (
    <div className="relative w-full">
      {zoomOver && (
        <motion.div
          initial={{ scale: 0 }}
          animate={{ scale: 20 }} // Large enough to cover the screen
          transition={{ duration: 1.2, ease: "easeInOut" }}
          className="fixed top-1/2 left-1/2 w-32 h-32 bg-white rounded-full z-50"
          style={{ x: "-50%", y: "-50%" }}
        />
      )}
      {/* Main Title Section */}
      <section className="relative h-screen w-full flex flex-col items-center justify-center text-center px-6">
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1.5, ease: "easeOut" }}
          className="flex flex-col items-center justify-center"
        >
          <motion.h1
            style={{ opacity }}
            className="text-white text-xs md:text-lg lg:text-xl font-light tracking-[0.2em] mb-4 whitespace-nowrap"
          >
            Elephant Biosciences
          </motion.h1>
          <motion.div
            style={{ opacity }}
            className="w-12 h-[1px] bg-white/30 mt-2"
          />
        </motion.div>
      </section>

      {/* About Section Content */}
      <section className="relative min-h-screen w-full flex items-center">
        <div className="relative z-10 max-w-7xl mx-auto px-6 py-20">
          <div className="max-w-5xl text-left">
            <h2 className="text-white text-4xl md:text-6xl lg:text-7xl font-light leading-tight mb-8">
              Elephant Biosciences<sup className="text-1xl">®</sup> is a leading
              biotech research laboratory with over 5,000 molecular studies
              completed globally. From research institutions to innovative
              startup labs, our partners trust us to deliver absolute scientific
              precision.
            </h2>

            <div className="flex flex-wrap gap-8 mt-16 text-white/90">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full border border-white/40 flex items-center justify-center">
                  🔬
                </div>
                <div>
                  <div className="text-xs uppercase tracking-wider text-white/70">
                    EST.
                  </div>
                  <div className="text-sm font-light">
                    SCIENTIFIC EXCELLENCE
                  </div>
                  <div className="text-sm font-light">SINCE 2024</div>
                </div>
              </div>

              <div className="flex items-center gap-3">
                <div>
                  <div className="text-lg font-light">Molecular Accuracy</div>
                  <div className="text-sm text-white/70">
                    Research Standards
                  </div>
                </div>
              </div>

              <div className="flex items-center gap-3">
                <div>
                  <div className="text-lg font-light">Innovation at Scale</div>
                  <div className="text-sm text-white/70">Future of Biology</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Brand Grid Content */}
      <div className="relative min-h-screen w-full">
        <div className="relative z-10 max-w-7xl mx-auto px-6 py-24 text-left">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 text-white">
            {/* LEFT BRAND COLUMN */}
            <div className="lg:col-span-4 flex flex-col gap-8">
              {/* Logo */}
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 border border-white/70 rounded-full flex items-center justify-center">
                  <span className="text-lg font-semibold">EB</span>
                </div>
                <span className="text-xl font-light tracking-wide">
                  Elephant Biosciences
                </span>
              </div>

              {/* EST Info */}
              <div className="text-sm font-light text-white/80 leading-relaxed">
                <div className="uppercase tracking-widest text-xs mb-1">
                  Est.
                </div>
                <div>Scientific Excellence</div>
                <div>Since 2024</div>
              </div>
            </div>

            {/* RIGHT CONTENT GRID */}
            <div className="lg:col-span-8 grid grid-cols-1 md:grid-cols-2 gap-x-20 gap-y-24">
              {/* Block 1 */}
              <div>
                <h3 className="text-3xl md:text-4xl font-light leading-snug">
                  Precision in <br /> Every Molecule
                </h3>
                <div className="w-10 h-px bg-white my-6" />
                <p className="text-sm leading-relaxed text-white/90 max-w-md">
                  Discover the vanguard of biotechnological research. Elephant
                  Biosciences delivers molecular solutions with unprecedented
                  accuracy — ensuring your research is grounded in absolute
                  integrity.
                </p>
              </div>

              {/* Block 2 */}
              <div>
                <h3 className="text-3xl md:text-4xl font-light leading-snug">
                  Innovation at <br /> Scale
                </h3>
                <div className="w-10 h-px bg-white my-6" />
                <p className="text-sm leading-relaxed text-white/90 max-w-md">
                  We leverage cutting-edge sequences and proprietary synthesis
                  to accelerate the future of human biology. From lab to life,
                  we redefine what's possible in the cellular realm.
                </p>
              </div>

              {/* Block 3 */}
              <div>
                <h3 className="text-3xl md:text-4xl font-light leading-snug">
                  Unrivaled <br /> Integrity
                </h3>
                <div className="w-10 h-px bg-white my-6" />
                <p className="text-sm leading-relaxed text-white/90 max-w-md">
                  Our lab operations ensure seamless, personalized research
                  support. Every study is tailored to your specific
                  requirements, maintaining the highest standards of data
                  security and ethics.
                </p>
              </div>

              {/* Block 4 */}
              <div>
                <h3 className="text-3xl md:text-4xl font-light leading-snug">
                  Global <br /> Standards
                </h3>
                <div className="w-10 h-px bg-white my-6" />
                <p className="text-sm leading-relaxed text-white/90 max-w-md">
                  With partnerships in over 150 research institutions, Elephant
                  Biosciences brings the world of discovery closer. Our experts
                  manage every molecular interaction, ensuring a flawless
                  scientific journey.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
