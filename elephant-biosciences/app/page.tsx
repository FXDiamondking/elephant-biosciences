'use client'

import { Suspense } from 'react'
import { motion, Variants } from 'framer-motion'
import VideoBackground from '../components/video/VideoBackground'
import ProductCard from '@/components/ProductCard'
import ChemicalPanel from '@/components/ChemicalPanel'
import BacteriaOverlay from '../components/BackteriaOverlay'

const fadeInUp: Variants = {
  initial: { opacity: 0, y: 40 },
  animate: { 
    opacity: 1, 
    y: 0,
    transition: { duration: 1, ease: [0.25, 0.46, 0.45, 0.94] }
  }
}

const fadeInLeft: Variants = {
  initial: { opacity: 0, x: -40 },
  animate: { 
    opacity: 1, 
    x: 0,
    transition: { duration: 1, ease: [0.25, 0.46, 0.45, 0.94] }
  }
}

const fadeInRight: Variants = {
  initial: { opacity: 0, x: 40 },
  animate: { 
    opacity: 1, 
    x: 0,
    transition: { duration: 1, ease: [0.25, 0.46, 0.45, 0.94] }
  }
}

const staggerContainer: Variants = {
  initial: {},
  animate: {
    transition: { staggerChildren: 0.15, delayChildren: 0.3 }
  }
}

function LoadingScreen() {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black">
      <div className="relative">
        <div className="w-32 h-32 border-4 border-orange-500/20 border-t-orange-500 rounded-full animate-spin" />
        <div className="absolute inset-2 w-28 h-28 border-4 border-amber-500/20 border-b-amber-500 rounded-full animate-spin" style={{ animationDirection: 'reverse', animationDuration: '1.5s' }} />
        <div className="absolute inset-4 w-24 h-24 border-4 border-orange-400/20 border-t-orange-400 rounded-full animate-spin" style={{ animationDuration: '2s' }} />
      </div>
    </div>
  )
}

export default function ProductPage() {
  return (
    <main className="relative min-h-screen overflow-hidden bg-black">
      {/* Layer 1: Video Background */}
      <VideoBackground />
      
      {/* Layer 2: 3D/Image Bacteria Overlay */}
      <Suspense fallback={<LoadingScreen />}>
        <BacteriaOverlay />
      </Suspense>

      {/* Layer 3: UI Content */}
      <div className="relative z-30 min-h-screen pointer-events-none">
        {/* Premium Navigation */}
        <motion.nav 
          className="fixed top-0 left-0 right-0 z-50 px-6 md:px-12 py-6 pointer-events-auto"
          initial={{ opacity: 0, y: -30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
        >
          <div className="max-w-7xl mx-auto">
            <div className="flex justify-between items-center bg-black/30 backdrop-blur-2xl border border-white/10 rounded-2xl px-6 py-4">
              <div className="flex items-center gap-3">
                <div className="relative">
                  <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-orange-500 to-amber-500 flex items-center justify-center">
                    <span className="text-white font-bold text-lg">B</span>
                  </div>
                  <div className="absolute -inset-1 bg-gradient-to-br from-orange-500 to-amber-500 rounded-xl blur opacity-30" />
                </div>
                <span className="text-xl font-bold tracking-tight text-white">BioTech<span className="text-orange-500">.</span></span>
              </div>
              
              <div className="hidden lg:flex items-center gap-1">
                {['Products', 'Research', 'Documentation', 'Support'].map((item) => (
                  <a 
                    key={item} 
                    href="#" 
                    className="px-4 py-2 text-gray-300 hover:text-white hover:bg-white/5 rounded-lg transition-all duration-300 text-sm font-medium"
                  >
                    {item}
                  </a>
                ))}
              </div>

              <button className="relative group">
                <div className="absolute -inset-0.5 bg-gradient-to-r from-orange-500 to-amber-500 rounded-xl blur opacity-30 group-hover:opacity-60 transition duration-300" />
                <div className="relative bg-black/80 backdrop-blur-xl border border-white/20 rounded-xl px-5 py-2.5 text-sm text-white font-medium group-hover:border-orange-500/50 transition-all duration-300">
                  Contact Sales
                </div>
              </button>
            </div>
          </div>
        </motion.nav>

        {/* Main Content Grid */}
        <div className="pt-32 px-6 md:px-12 pb-12 min-h-screen">
          <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            
            {/* Left Section - Product Info */}
            <motion.div 
              className="lg:col-span-4 space-y-6 pointer-events-auto"
              variants={staggerContainer}
              initial="initial"
              animate="animate"
            >
              <motion.div variants={fadeInLeft}>
                <div className="inline-flex items-center gap-2 px-4 py-2 bg-orange-500/10 border border-orange-500/30 rounded-full mb-6 backdrop-blur-sm">
                  <div className="w-2 h-2 rounded-full bg-orange-500 animate-pulse" />
                  <span className="text-xs font-semibold text-orange-400 uppercase tracking-wider">Research Grade</span>
                </div>
                
                <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold leading-[1.1] tracking-tight mb-6">
                  <span className="text-white drop-shadow-2xl">Antimicrobial</span><br />
                  <span className="relative">
                    <span className="bg-gradient-to-r from-orange-400 via-amber-400 to-orange-500 bg-clip-text text-transparent">
                      Peptide
                    </span>
                    <span className="absolute -inset-1 bg-gradient-to-r from-orange-500 to-amber-500 blur-2xl opacity-20" />
                  </span><br />
                  <span className="text-white drop-shadow-2xl">AMP-2847</span>
                </h1>
                
                <p className="text-gray-300 text-lg leading-relaxed">
                  A novel synthetic antimicrobial peptide engineered for advanced 
                  microbiological research with unprecedented efficacy against 
                  multi-drug resistant pathogens.
                </p>
              </motion.div>

              <motion.div variants={fadeInLeft} className="flex items-center gap-6">
                <div>
                  <span className="text-5xl font-bold text-white">$2,847</span>
                  <span className="text-gray-500 text-xl ml-2">/mg</span>
                </div>
                <div className="flex items-center gap-2 px-4 py-2 bg-emerald-500/10 border border-emerald-500/30 rounded-full">
                  <div className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                  <span className="text-sm font-medium text-emerald-400">In Stock</span>
                </div>
              </motion.div>

              <motion.div variants={fadeInLeft} className="flex gap-4">
                <button className="group relative flex-1">
                  <div className="absolute -inset-0.5 bg-gradient-to-r from-orange-500 to-amber-500 rounded-xl blur opacity-60 group-hover:opacity-100 transition duration-300" />
                  <div className="relative flex items-center justify-center gap-2 bg-gradient-to-r from-orange-500 to-amber-500 text-white font-semibold rounded-xl px-8 py-4 transition-all duration-300 group-hover:shadow-2xl group-hover:shadow-orange-500/30">
                    <span>Request Quote</span>
                    <svg className="w-5 h-5 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                    </svg>
                  </div>
                </button>
                <button className="group relative">
                  <div className="absolute -inset-0.5 bg-gradient-to-r from-orange-500 to-amber-500 rounded-xl blur opacity-0 group-hover:opacity-40 transition duration-300" />
                  <div className="relative bg-white/5 backdrop-blur-xl border border-white/20 rounded-xl p-4 group-hover:border-orange-500/50 transition-all duration-300">
                    <svg className="w-6 h-6 text-white group-hover:text-orange-400 transition-colors" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
                    </svg>
                  </div>
                </button>
              </motion.div>

              <motion.div variants={fadeInLeft} className="bg-black/40 backdrop-blur-2xl border border-white/10 rounded-2xl p-6 hover:border-orange-500/20 transition-all duration-500">
                <h3 className="text-sm font-semibold text-white mb-4 flex items-center gap-2">
                  <div className="w-1 h-4 bg-gradient-to-b from-orange-500 to-amber-500 rounded-full" />
                  Key Applications
                </h3>
                <div className="space-y-3">
                  {[
                    { name: 'Antimicrobial Research', icon: '🧬' },
                    { name: 'Drug Discovery', icon: '💊' },
                    { name: 'Membrane Studies', icon: '🔬' },
                    { name: 'Biofilm Analysis', icon: '🧫' },
                  ].map((app, i) => (
                    <div key={i} className="flex items-center gap-3 group/item cursor-pointer">
                      <span className="text-lg">{app.icon}</span>
                      <span className="text-sm text-gray-400 group-hover/item:text-white transition-colors">{app.name}</span>
                      <svg className="w-4 h-4 text-gray-600 group-hover/item:text-orange-500 ml-auto opacity-0 group-hover/item:opacity-100 transition-all" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                      </svg>
                    </div>
                  ))}
                </div>
              </motion.div>
            </motion.div>

            {/* Center - Empty space for bacteria */}
            <div className="lg:col-span-4 h-[400px] lg:h-[600px]" />

            {/* Right Section - Chemical Panel */}
            <motion.div 
              className="lg:col-span-4 pointer-events-auto"
              variants={fadeInRight}
              initial="initial"
              animate="animate"
              transition={{ delay: 0.5 }}
            >
              <ChemicalPanel />
            </motion.div>
          </div>

          {/* Bottom Stats Cards */}
          <motion.div 
            className="max-w-7xl mx-auto mt-16 grid grid-cols-1 md:grid-cols-3 gap-6 pointer-events-auto"
            variants={staggerContainer}
            initial="initial"
            animate="animate"
          >
            <ProductCard
              value="99.8%"
              label="Purity"
              description="HPLC verified analytical grade"
              icon={
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              }
            />
            <ProductCard
              value="5mg"
              label="Quantity"
              description="Lyophilized powder form"
              icon={
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4" />
                </svg>
              }
            />
            <ProductCard
              value="3.2kDa"
              label="Molecular Weight"
              description="28 amino acid sequence"
              icon={
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M19.428 15.428a2 2 0 00-1.022-.547l-2.387-.477a6 6 0 00-3.86.517l-.318.158a6 6 0 01-3.86.517L6.05 15.21a2 2 0 00-1.806.547M8 4h8l-1 1v5.172a2 2 0 00.586 1.414l5 5c1.26 1.26.367 3.414-1.415 3.414H4.828c-1.782 0-2.674-2.154-1.414-3.414l5-5A2 2 0 009 10.172V5L8 4z" />
                </svg>
              }
            />
          </motion.div>
        </div>

        {/* Footer accent line */}
        <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-orange-500/50 to-transparent" />
      </div>
    </main>
  )
}