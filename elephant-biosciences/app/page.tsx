// src/app/page.tsx
'use client'

import { useRef, useState, useEffect, useCallback } from 'react'
import dynamic from 'next/dynamic'
import { motion, useScroll, useTransform, useSpring, useMotionValueEvent, AnimatePresence } from 'framer-motion'
import TechnicalSpecs from '../components/sections/TechnicalSpecs'
import { FEATURES } from '../lib/constants'

// Dynamic import for Three.js component (client-side only)
const BacteriaScene = dynamic(() => import('../components/three/BacteriaScene'), {
  ssr: false,
  loading: () => null,
})

// Generate microscope image paths (0001 to 0120)
const generateImagePaths = () => {
  const images: string[] = []
  for (let i = 1; i <= 120; i++) {
    const paddedNumber = i.toString().padStart(4, '0')
    images.push(`/images/${paddedNumber}_converted.avif`)
  }
  return images
}

const MICROSCOPE_IMAGES = generateImagePaths()
const TOTAL_FRAMES = 120

export default function Home() {
  // Refs
  const containerRef = useRef<HTMLDivElement>(null)
  const windowZoomRef = useRef<HTMLDivElement>(null)
  const microscopeRef = useRef<HTMLDivElement>(null)
  const bacteriaRef = useRef<HTMLDivElement>(null)
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const imagesRef = useRef<HTMLImageElement[]>([])
  const frameRef = useRef(0)
  const rafRef = useRef<number>()

  // States
  const [scrollY, setScrollY] = useState(0)
  const [mouseX, setMouseX] = useState(0)
  const [mouseY, setMouseY] = useState(0)
  const [windowHeight, setWindowHeight] = useState(1000)
  const [techSpecsVisible, setTechSpecsVisible] = useState(false)
  
  // Loading states
  const [loadingProgress, setLoadingProgress] = useState(0)
  const [isImagesLoaded, setIsImagesLoaded] = useState(false)
  const [currentFrame, setCurrentFrame] = useState(0)

  // ============================================
  // PHASE 1: Airplane Window Zoom (0-200vh)
  // ============================================
  const { scrollYProgress: windowZoomProgress } = useScroll({
    target: windowZoomRef,
    offset: ['start start', 'end end'],
  })

  const smoothWindowProgress = useSpring(windowZoomProgress, {
    stiffness: 50,
    damping: 20,
  })

  // Window/aperture transforms
  const apertureScale = useTransform(smoothWindowProgress, [0, 0.3, 1], [0.1, 0.3, 15])
  const apertureOpacity = useTransform(smoothWindowProgress, [0, 0.1], [1, 1])
  const outerDarkness = useTransform(smoothWindowProgress, [0, 0.5, 1], [1, 0.8, 0])
  const windowBlur = useTransform(smoothWindowProgress, [0.7, 1], [0, 0])
  const initialTextOpacity = useTransform(smoothWindowProgress, [0, 0.15], [1, 0])

  // ============================================
  // PHASE 2: Microscope Frame Sequence (200vh-600vh)
  // ============================================
  const { scrollYProgress: microscopeProgress } = useScroll({
    target: microscopeRef,
    offset: ['start start', 'end end'],
  })

  const smoothMicroscopeProgress = useSpring(microscopeProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001,
  })

  // Microscope UI transforms
  const microscopeUIOpacity = useTransform(smoothMicroscopeProgress, [0, 0.05, 0.85, 0.95], [0, 1, 1, 0])
  const reticleOpacity = useTransform(smoothMicroscopeProgress, [0, 0.1, 0.7, 0.85], [0, 1, 1, 0])

  // ============================================
  // PHASE 3: Bacteria Scene (600vh-1000vh)
  // ============================================
  const { scrollYProgress: bacteriaProgress } = useScroll({
    target: bacteriaRef,
    offset: ['start start', 'end end'],
  })

  const smoothBacteriaProgress = useSpring(bacteriaProgress, {
    stiffness: 80,
    damping: 25,
  })

  // Bacteria scene transforms
  const bacteriaOpacity = useTransform(smoothMicroscopeProgress, [0.85, 1], [0, 1])
  const bacteriaScale = useTransform(smoothBacteriaProgress, [0, 0.5, 1], [1, 1.5, 3])
  const bacteriaBlur = useTransform(smoothBacteriaProgress, [0.8, 1], [0, 8])
  const contentRevealOpacity = useTransform(smoothBacteriaProgress, [0.7, 0.9], [0, 1])
  const contentRevealY = useTransform(smoothBacteriaProgress, [0.7, 0.9], [100, 0])

  // ============================================
  // Preload microscope images
  // ============================================
  useEffect(() => {
    let isMounted = true
    const images: HTMLImageElement[] = []
    let loaded = 0

    const loadImage = (index: number): Promise<void> => {
      return new Promise((resolve) => {
        const img = new window.Image()
        img.src = MICROSCOPE_IMAGES[index]
        img.onload = () => {
          if (isMounted) {
            images[index] = img
            loaded++
            setLoadingProgress(Math.round((loaded / TOTAL_FRAMES) * 100))
          }
          resolve()
        }
        img.onerror = () => {
          loaded++
          if (isMounted) {
            setLoadingProgress(Math.round((loaded / TOTAL_FRAMES) * 100))
          }
          resolve()
        }
      })
    }

    const loadAllImages = async () => {
      // Load first 20 images first for faster initial display
      for (let i = 0; i < 20; i++) {
        await loadImage(i)
      }
      
      // Then load rest in parallel batches
      const batchSize = 15
      for (let i = 20; i < TOTAL_FRAMES; i += batchSize) {
        const batch = []
        for (let j = i; j < Math.min(i + batchSize, TOTAL_FRAMES); j++) {
          batch.push(loadImage(j))
        }
        await Promise.all(batch)
      }

      if (isMounted) {
        imagesRef.current = images
        setIsImagesLoaded(true)
      }
    }

    loadAllImages()

    return () => {
      isMounted = false
    }
  }, [])

  // ============================================
  // Render frame to canvas
  // ============================================
  const renderFrame = useCallback((frameIndex: number) => {
    const canvas = canvasRef.current
    const ctx = canvas?.getContext('2d')
    const img = imagesRef.current[frameIndex]

    if (!canvas || !ctx || !img) return

    if (canvas.width !== img.naturalWidth || canvas.height !== img.naturalHeight) {
      canvas.width = img.naturalWidth || 1920
      canvas.height = img.naturalHeight || 1080
    }

    ctx.clearRect(0, 0, canvas.width, canvas.height)
    ctx.drawImage(img, 0, 0)
  }, [])

  // Animation loop for canvas
  useEffect(() => {
    if (!isImagesLoaded) return

    const animate = () => {
      const frame = frameRef.current
      if (imagesRef.current[frame]) {
        renderFrame(frame)
      }
      rafRef.current = requestAnimationFrame(animate)
    }

    rafRef.current = requestAnimationFrame(animate)

    return () => {
      if (rafRef.current) {
        cancelAnimationFrame(rafRef.current)
      }
    }
  }, [isImagesLoaded, renderFrame])

  // Update frame based on microscope scroll
  useMotionValueEvent(smoothMicroscopeProgress, 'change', (latest) => {
    if (!isImagesLoaded) return
    const newFrame = Math.min(Math.floor(latest * TOTAL_FRAMES), TOTAL_FRAMES - 1)
    frameRef.current = Math.max(0, newFrame)
    setCurrentFrame(Math.max(0, newFrame))
  })

  // ============================================
  // General scroll handling
  // ============================================
  useEffect(() => {
    setWindowHeight(window.innerHeight)

    const handleScroll = () => {
      setScrollY(window.scrollY)
      const techSpecsThreshold = window.innerHeight * 12
      setTechSpecsVisible(window.scrollY > techSpecsThreshold)
    }

    const handleResize = () => {
      setWindowHeight(window.innerHeight)
    }

    window.addEventListener('scroll', handleScroll, { passive: true })
    window.addEventListener('resize', handleResize)

    return () => {
      window.removeEventListener('scroll', handleScroll)
      window.removeEventListener('resize', handleResize)
    }
  }, [])

  // Mouse tracking for bacteria scene
  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      setMouseX((e.clientX / window.innerWidth) * 2 - 1)
      setMouseY(-(e.clientY / window.innerHeight) * 2 + 1)
    }

    window.addEventListener('mousemove', handleMouseMove)
    return () => window.removeEventListener('mousemove', handleMouseMove)
  }, [])

  // Calculations
  const totalScrollProgress = scrollY / (windowHeight * 16)
  const magnification = Math.round(1 + (currentFrame / TOTAL_FRAMES) * 499)
  const focusDepth = ((currentFrame / TOTAL_FRAMES) * 5).toFixed(2)
  const frameNumber = (currentFrame + 1).toString().padStart(4, '0')

  // Determine which phase we're in
  const windowZoomValue = smoothWindowProgress.get()
  const microscopeValue = smoothMicroscopeProgress.get()
  const bacteriaValue = smoothBacteriaProgress.get()

  return (
    <div ref={containerRef} style={{ minHeight: '1800vh', backgroundColor: '#000' }}>
      {/* ============================================ */}
      {/* LOADING SCREEN */}
      {/* ============================================ */}
      <AnimatePresence>
        {!isImagesLoaded && (
          <motion.div
            initial={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.8 }}
            style={{
              position: 'fixed',
              inset: 0,
              zIndex: 9999,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              backgroundColor: '#000',
            }}
          >
            <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '32px' }}>
              {/* Aperture loading animation */}
              <div style={{ position: 'relative', width: '140px', height: '140px' }}>
                {/* Rotating outer ring */}
                <motion.div
                  animate={{ rotate: 360 }}
                  transition={{ duration: 8, repeat: Infinity, ease: 'linear' }}
                  style={{ position: 'absolute', inset: 0 }}
                >
                  <svg width="100%" height="100%" viewBox="0 0 140 140">
                    <circle
                      cx="70"
                      cy="70"
                      r="65"
                      stroke="rgba(255,107,44,0.15)"
                      strokeWidth="1"
                      fill="none"
                      strokeDasharray="8,12"
                    />
                  </svg>
                </motion.div>

                {/* Counter-rotating middle ring */}
                <motion.div
                  animate={{ rotate: -360 }}
                  transition={{ duration: 6, repeat: Infinity, ease: 'linear' }}
                  style={{ position: 'absolute', inset: '10px' }}
                >
                  <svg width="100%" height="100%" viewBox="0 0 120 120">
                    <circle
                      cx="60"
                      cy="60"
                      r="55"
                      stroke="rgba(255,45,85,0.2)"
                      strokeWidth="1"
                      fill="none"
                      strokeDasharray="4,8"
                    />
                  </svg>
                </motion.div>

                {/* Progress ring */}
                <svg
                  width="100%"
                  height="100%"
                  viewBox="0 0 140 140"
                  style={{ position: 'absolute', inset: 0, transform: 'rotate(-90deg)' }}
                >
                  <circle
                    cx="70"
                    cy="70"
                    r="50"
                    stroke="rgba(255,255,255,0.05)"
                    strokeWidth="3"
                    fill="none"
                  />
                  <circle
                    cx="70"
                    cy="70"
                    r="50"
                    stroke="url(#loadGradient)"
                    strokeWidth="3"
                    fill="none"
                    strokeLinecap="round"
                    strokeDasharray={`${loadingProgress * 3.14} 314`}
                    style={{ transition: 'stroke-dasharray 0.3s ease' }}
                  />
                  <defs>
                    <linearGradient id="loadGradient" x1="0%" y1="0%" x2="100%" y2="0%">
                      <stop offset="0%" stopColor="#ff2d55" />
                      <stop offset="50%" stopColor="#ff6b2c" />
                      <stop offset="100%" stopColor="#ffb800" />
                    </linearGradient>
                  </defs>
                </svg>

                {/* Center content */}
                <div
                  style={{
                    position: 'absolute',
                    inset: 0,
                    display: 'flex',
                    flexDirection: 'column',
                    alignItems: 'center',
                    justifyContent: 'center',
                  }}
                >
                  <span
                    style={{
                      fontSize: '32px',
                      fontWeight: 200,
                      color: '#fff',
                      fontVariantNumeric: 'tabular-nums',
                    }}
                  >
                    {loadingProgress}
                  </span>
                  <span style={{ fontSize: '10px', color: '#666', marginTop: '-4px' }}>%</span>
                </div>
              </div>

              {/* Loading text */}
              <div style={{ textAlign: 'center' }}>
                <motion.p
                  animate={{ opacity: [0.5, 1, 0.5] }}
                  transition={{ duration: 2, repeat: Infinity }}
                  style={{
                    fontSize: '11px',
                    color: '#666',
                    letterSpacing: '0.25em',
                    textTransform: 'uppercase',
                    marginBottom: '8px',
                  }}
                >
                  Initializing Microscope
                </motion.p>
                <p style={{ fontSize: '10px', color: '#333', fontFamily: 'monospace' }}>
                  Loading frame {Math.round((loadingProgress / 100) * TOTAL_FRAMES)} of {TOTAL_FRAMES}
                </p>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Progress Bar */}
      <div
        style={{
          position: 'fixed',
          top: 0,
          left: 0,
          height: '2px',
          background: 'linear-gradient(90deg, #ff2d55, #ff6b2c, #ffb800)',
          zIndex: 9998,
          width: `${totalScrollProgress * 100}%`,
          opacity: isImagesLoaded ? 1 : 0,
          transition: 'opacity 0.5s',
        }}
      />

      {/* Noise Overlay */}
      <div
        style={{
          position: 'fixed',
          inset: 0,
          zIndex: 50,
          pointerEvents: 'none',
          opacity: 0.025,
          mixBlendMode: 'overlay',
          backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 512 512' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.8' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)'/%3E%3C/svg%3E")`,
        }}
      />

      {/* Navigation */}
      <nav
        style={{
          position: 'fixed',
          top: 0,
          left: 0,
          right: 0,
          zIndex: 100,
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          padding: '20px 40px',
          background: scrollY > 100 ? 'rgba(0,0,0,0.85)' : 'transparent',
          backdropFilter: scrollY > 100 ? 'blur(20px)' : 'none',
          transition: 'all 0.4s ease',
          opacity: isImagesLoaded ? 1 : 0,
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
          <div
            style={{
              width: '44px',
              height: '44px',
              background: 'linear-gradient(135deg, #ff2d55, #ff6b2c)',
              borderRadius: '12px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              boxShadow: '0 4px 20px rgba(255,45,85,0.3)',
            }}
          >
            <svg width="24" height="24" viewBox="0 0 24 24" fill="white">
              <path d="M12 2C8.5 2 5 4 4 7C3 10 4 13 6 15L4 22L8 20L12 22L16 20L20 22L18 15C20 13 21 10 20 7C19 4 15.5 2 12 2Z" />
            </svg>
          </div>
          <span style={{ fontWeight: 800, fontSize: '18px', color: '#fff' }}>RED ELEPHANT</span>
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: '32px' }}>
          {['Products', 'Research', 'Documentation'].map((item) => (
            <a
              key={item}
              href="#"
              style={{
                color: 'rgba(255,255,255,0.6)',
                fontSize: '14px',
                textDecoration: 'none',
                transition: 'color 0.3s',
              }}
              onMouseEnter={(e) => (e.currentTarget.style.color = '#fff')}
              onMouseLeave={(e) => (e.currentTarget.style.color = 'rgba(255,255,255,0.6)')}
            >
              {item}
            </a>
          ))}
          <button
            style={{
              padding: '12px 24px',
              background: 'linear-gradient(135deg, #ff2d55, #ff6b2c)',
              border: 'none',
              borderRadius: '100px',
              color: '#fff',
              fontSize: '14px',
              fontWeight: 600,
              cursor: 'pointer',
              boxShadow: '0 4px 20px rgba(255,45,85,0.3)',
              transition: 'transform 0.3s, box-shadow 0.3s',
            }}
          >
            Get Started
          </button>
        </div>
      </nav>

      {/* ============================================ */}
      {/* PHASE 1: AIRPLANE WINDOW ZOOM */}
      {/* ============================================ */}
      <section
        ref={windowZoomRef}
        style={{
          height: '200vh',
          position: 'relative',
        }}
      >
        <div
          style={{
            position: 'sticky',
            top: 0,
            height: '100vh',
            width: '100%',
            overflow: 'hidden',
            backgroundColor: '#000',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
          }}
        >
          {/* Outer darkness (airplane interior) */}
          <motion.div
            style={{
              position: 'absolute',
              inset: 0,
              backgroundColor: '#030303',
              opacity: outerDarkness,
              zIndex: 5,
              pointerEvents: 'none',
            }}
          />

          {/* Window frame */}
          <div
            style={{
              position: 'absolute',
              inset: 0,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              zIndex: 10,
              pointerEvents: 'none',
            }}
          >
            {/* Aperture/Window opening */}
            <motion.div
              style={{
                width: '100vmax',
                height: '100vmax',
                borderRadius: '50%',
                scale: apertureScale,
                opacity: apertureOpacity,
                background: 'transparent',
                boxShadow: `
                  inset 0 0 0 3px rgba(255,107,44,0.3),
                  inset 0 0 100px 50px rgba(0,0,0,0.9),
                  0 0 0 100vmax #000
                `,
                filter: `blur(${windowBlur.get()}px)`,
              }}
            />
          </div>

          {/* Window highlight rings */}
          <motion.div
            style={{
              position: 'absolute',
              width: '300px',
              height: '300px',
              borderRadius: '50%',
              border: '1px solid rgba(255,107,44,0.2)',
              scale: apertureScale,
              opacity: useTransform(smoothWindowProgress, [0, 0.3, 0.8], [1, 0.5, 0]),
              zIndex: 11,
            }}
          />
          <motion.div
            style={{
              position: 'absolute',
              width: '320px',
              height: '320px',
              borderRadius: '50%',
              border: '1px solid rgba(255,45,85,0.15)',
              scale: apertureScale,
              opacity: useTransform(smoothWindowProgress, [0, 0.3, 0.7], [0.8, 0.3, 0]),
              zIndex: 11,
            }}
          />

          {/* Initial "Look into the microscope" text */}
          <motion.div
            style={{
              position: 'absolute',
              zIndex: 20,
              textAlign: 'center',
              opacity: initialTextOpacity,
            }}
          >
            <motion.div
              animate={{ opacity: [0.5, 1, 0.5] }}
              transition={{ duration: 3, repeat: Infinity }}
              style={{
                width: '80px',
                height: '80px',
                margin: '0 auto 24px',
                borderRadius: '50%',
                border: '2px solid rgba(255,107,44,0.5)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
              }}
            >
              <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="#ff6b2c" strokeWidth="1.5">
                <circle cx="12" cy="12" r="3" />
                <path d="M12 2v2M12 20v2M2 12h2M20 12h2" />
                <circle cx="12" cy="12" r="8" strokeDasharray="4 4" />
              </svg>
            </motion.div>
            <h2 style={{ fontSize: '24px', fontWeight: 300, color: '#fff', marginBottom: '8px' }}>
              Look Into The
            </h2>
            <h1
              style={{
                fontSize: '48px',
                fontWeight: 800,
                background: 'linear-gradient(135deg, #ff2d55, #ff6b2c, #ffb800)',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
                backgroundClip: 'text',
              }}
            >
              Microscope
            </h1>
            <motion.p
              animate={{ y: [0, 8, 0] }}
              transition={{ duration: 2, repeat: Infinity }}
              style={{ fontSize: '12px', color: '#555', marginTop: '32px', letterSpacing: '0.2em' }}
            >
              SCROLL TO ZOOM
            </motion.p>
          </motion.div>

          {/* Microscope canvas (visible through aperture) */}
          <motion.div
            style={{
              position: 'absolute',
              inset: 0,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              zIndex: 1,
              opacity: useTransform(smoothWindowProgress, [0.1, 0.3], [0, 1]),
            }}
          >
            <canvas
              ref={canvasRef}
              style={{
                width: '100%',
                height: '100%',
                objectFit: 'cover',
                opacity: isImagesLoaded ? 1 : 0,
              }}
            />
          </motion.div>
        </div>
      </section>

      {/* ============================================ */}
      {/* PHASE 2: MICROSCOPE FRAME SEQUENCE */}
      {/* ============================================ */}
      <section
        ref={microscopeRef}
        style={{
          height: '400vh',
          position: 'relative',
        }}
      >
        <div
          style={{
            position: 'sticky',
            top: 0,
            height: '100vh',
            width: '100%',
            overflow: 'hidden',
            backgroundColor: '#000',
          }}
        >
          {/* Microscope image canvas */}
          <div
            style={{
              position: 'absolute',
              inset: 0,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
            }}
          >
            <canvas
              ref={canvasRef}
              style={{
                width: '100%',
                height: '100%',
                objectFit: 'cover',
                opacity: isImagesLoaded ? 1 : 0,
              }}
            />
          </div>

          {/* Microscope UI Overlay */}
          <motion.div
            style={{
              position: 'absolute',
              inset: 0,
              zIndex: 20,
              pointerEvents: 'none',
              opacity: microscopeUIOpacity,
            }}
          >
            {/* Vignette */}
            <div
              style={{
                position: 'absolute',
                inset: 0,
                background: `radial-gradient(circle at center, 
                  transparent 25%, 
                  rgba(0,0,0,0.3) 50%, 
                  rgba(0,0,0,0.7) 75%, 
                  rgba(0,0,0,0.95) 100%
                )`,
              }}
            />

            {/* Reticle */}
            <motion.div style={{ opacity: reticleOpacity }}>
              {/* Grid */}
              <div
                style={{
                  position: 'absolute',
                  inset: 0,
                  opacity: 0.15,
                  backgroundImage: `
                    linear-gradient(rgba(255,107,44,0.1) 1px, transparent 1px),
                    linear-gradient(90deg, rgba(255,107,44,0.1) 1px, transparent 1px)
                  `,
                  backgroundSize: '60px 60px',
                }}
              />

              {/* Crosshairs SVG */}
              <svg style={{ position: 'absolute', inset: 0, width: '100%', height: '100%' }}>
                {/* Main crosshairs */}
                <line x1="50%" y1="0" x2="50%" y2="100%" stroke="rgba(255,107,44,0.2)" strokeWidth="1" strokeDasharray="8,8" />
                <line x1="0" y1="50%" x2="100%" y2="50%" stroke="rgba(255,107,44,0.2)" strokeWidth="1" strokeDasharray="8,8" />
                
                {/* Center circles */}
                <circle cx="50%" cy="50%" r="40" fill="none" stroke="rgba(255,107,44,0.4)" strokeWidth="1" />
                <circle cx="50%" cy="50%" r="80" fill="none" stroke="rgba(255,255,255,0.1)" strokeWidth="0.5" />
                <circle cx="50%" cy="50%" r="140" fill="none" stroke="rgba(255,255,255,0.06)" strokeWidth="0.5" strokeDasharray="4,6" />
                <circle cx="50%" cy="50%" r="200" fill="none" stroke="rgba(255,255,255,0.04)" strokeWidth="0.5" strokeDasharray="2,8" />

                {/* Focus markers */}
                {[0, 90, 180, 270].map((angle) => (
                  <g key={angle} transform={`rotate(${angle}, 50%, 50%)`}>
                    <line
                      x1="50%"
                      y1="calc(50% - 35px)"
                      x2="50%"
                      y2="calc(50% - 45px)"
                      stroke="rgba(255,107,44,0.6)"
                      strokeWidth="2"
                      strokeLinecap="round"
                    />
                  </g>
                ))}
              </svg>

              {/* Corner brackets */}
              {[
                { top: '20px', left: '20px', borderTop: true, borderLeft: true },
                { top: '20px', right: '20px', borderTop: true, borderRight: true },
                { bottom: '20px', left: '20px', borderBottom: true, borderLeft: true },
                { bottom: '20px', right: '20px', borderBottom: true, borderRight: true },
              ].map((pos, i) => (
                <div
                  key={i}
                  style={{
                    position: 'absolute',
                    width: '40px',
                    height: '40px',
                    borderColor: 'rgba(255,107,44,0.4)',
                    borderStyle: 'solid',
                    borderWidth: 0,
                    ...(pos.borderTop && { borderTopWidth: '2px' }),
                    ...(pos.borderBottom && { borderBottomWidth: '2px' }),
                    ...(pos.borderLeft && { borderLeftWidth: '2px' }),
                    ...(pos.borderRight && { borderRightWidth: '2px' }),
                    top: pos.top,
                    bottom: pos.bottom,
                    left: pos.left,
                    right: pos.right,
                  }}
                />
              ))}
            </motion.div>

            {/* Left data panels */}
            <div style={{ position: 'absolute', top: '20px', left: '20px', display: 'flex', flexDirection: 'column', gap: '6px' }}>
              <DataPanel label="MAG" value={`${magnification}x`} accent />
              <DataPanel label="FRAME" value={frameNumber} suffix="/ 0120" />
              <DataPanel label="DEPTH" value={`${focusDepth}μm`} />
              <DataPanel label="SPECIMEN" value="Adipotide" />
            </div>

            {/* Right data panels */}
            <div style={{ position: 'absolute', top: '20px', right: '20px', display: 'flex', flexDirection: 'column', gap: '6px', alignItems: 'flex-end' }}>
              <DataPanel label="DATE" value={new Date().toLocaleDateString('en-CA')} align="right" />
              <DataPanel label="TEMP" value="37.0°C" align="right" />
              <DataPanel label="LENS" value="100x Oil" align="right" />
              <DataPanel label="EXPOSURE" value="1/250s" align="right" />
            </div>

            {/* Bottom progress */}
            <div style={{ position: 'absolute', bottom: '20px', left: '50%', transform: 'translateX(-50%)' }}>
              <div
                style={{
                  background: 'rgba(0,0,0,0.6)',
                  backdropFilter: 'blur(12px)',
                  border: '1px solid rgba(255,255,255,0.1)',
                  borderRadius: '12px',
                  padding: '10px 20px',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '16px',
                }}
              >
                <span style={{ fontSize: '9px', color: '#666', letterSpacing: '0.15em' }}>ZOOM</span>
                <div style={{ width: '120px', height: '3px', background: 'rgba(255,255,255,0.1)', borderRadius: '2px', overflow: 'hidden' }}>
                  <motion.div
                    style={{
                      height: '100%',
                      background: 'linear-gradient(90deg, #ff2d55, #ff6b2c)',
                      scaleX: smoothMicroscopeProgress,
                      transformOrigin: 'left',
                    }}
                  />
                </div>
                <span style={{ fontSize: '10px', fontFamily: 'monospace', color: '#ff6b2c', width: '28px' }}>
                  {Math.round(currentFrame / TOTAL_FRAMES * 100)}%
                </span>
              </div>
            </div>
          </motion.div>

          {/* Transition to bacteria - blur effect */}
          <motion.div
            style={{
              position: 'absolute',
              inset: 0,
              backgroundColor: '#000',
              opacity: useTransform(smoothMicroscopeProgress, [0.9, 1], [0, 1]),
              zIndex: 25,
            }}
          />
        </div>
      </section>

      {/* ============================================ */}
      {/* PHASE 3: BACTERIA 3D SCENE */}
      {/* ============================================ */}
      <section
        ref={bacteriaRef}
        style={{
          height: '400vh',
          position: 'relative',
        }}
      >
        <div
          style={{
            position: 'sticky',
            top: 0,
            height: '100vh',
            width: '100%',
            overflow: 'hidden',
            backgroundColor: '#000',
          }}
        >
          {/* Three.js Bacteria Scene */}
          <motion.div
            style={{
              position: 'absolute',
              inset: 0,
              scale: bacteriaScale,
              filter: `blur(${bacteriaBlur.get()}px)`,
            }}
          >
            <BacteriaScene
              scrollProgress={smoothBacteriaProgress.get()}
              mouseX={mouseX}
              mouseY={mouseY}
            />
          </motion.div>

          {/* Bacteria data overlay */}
          <motion.div
            style={{
              position: 'absolute',
              inset: 0,
              zIndex: 10,
              pointerEvents: 'none',
              opacity: useTransform(smoothBacteriaProgress, [0, 0.1, 0.7, 0.9], [0, 1, 1, 0]),
            }}
          >
            {/* Scanning effect */}
            <motion.div
              animate={{ y: ['-100%', '100%'] }}
              transition={{ duration: 4, repeat: Infinity, ease: 'linear' }}
              style={{
                position: 'absolute',
                left: 0,
                right: 0,
                height: '2px',
                background: 'linear-gradient(90deg, transparent, rgba(255,107,44,0.5), transparent)',
                boxShadow: '0 0 20px rgba(255,107,44,0.3)',
              }}
            />

            {/* Particle data points */}
            {[
              { x: '20%', y: '30%', label: 'MEMBRANE', value: 'Intact' },
              { x: '75%', y: '25%', label: 'FLAGELLA', value: 'Active' },
              { x: '65%', y: '70%', label: 'NUCLEUS', value: 'Stable' },
              { x: '25%', y: '65%', label: 'RECEPTOR', value: 'Targeted' },
            ].map((point, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, scale: 0 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.5 + i * 0.2 }}
                style={{
                  position: 'absolute',
                  left: point.x,
                  top: point.y,
                }}
              >
                <motion.div
                  animate={{ scale: [1, 1.5, 1], opacity: [0.5, 1, 0.5] }}
                  transition={{ duration: 2, repeat: Infinity, delay: i * 0.3 }}
                  style={{
                    width: '8px',
                    height: '8px',
                    borderRadius: '50%',
                    background: '#ff6b2c',
                    boxShadow: '0 0 10px #ff6b2c',
                  }}
                />
                <div
                  style={{
                    position: 'absolute',
                    left: '16px',
                    top: '-4px',
                    background: 'rgba(0,0,0,0.7)',
                    backdropFilter: 'blur(8px)',
                    border: '1px solid rgba(255,107,44,0.3)',
                    borderRadius: '4px',
                    padding: '4px 8px',
                    whiteSpace: 'nowrap',
                  }}
                >
                  <p style={{ fontSize: '8px', color: '#666', letterSpacing: '0.1em', margin: 0 }}>{point.label}</p>
                  <p style={{ fontSize: '11px', color: '#fff', margin: 0, fontFamily: 'monospace' }}>{point.value}</p>
                </div>
              </motion.div>
            ))}

            {/* Center analysis text */}
            <div style={{ position: 'absolute', bottom: '100px', left: '50%', transform: 'translateX(-50%)', textAlign: 'center' }}>
              <motion.p
                animate={{ opacity: [0.5, 1, 0.5] }}
                transition={{ duration: 2, repeat: Infinity }}
                style={{ fontSize: '10px', color: '#ff6b2c', letterSpacing: '0.3em', marginBottom: '8px' }}
              >
                ● ANALYZING STRUCTURE
              </motion.p>
              <p style={{ fontSize: '14px', color: '#888' }}>
                Adipotide compound binding to vascular endothelial cells
              </p>
            </div>
          </motion.div>

          {/* Content reveal */}
          <motion.div
            style={{
              position: 'absolute',
              inset: 0,
              zIndex: 30,
              display: 'flex',
              alignItems: 'flex-end',
              justifyContent: 'center',
              paddingBottom: '40px',
              opacity: contentRevealOpacity,
              y: contentRevealY,
            }}
          >
            <div
              style={{
                position: 'absolute',
                inset: 0,
                background: 'linear-gradient(to top, rgba(0,0,0,0.98) 0%, rgba(0,0,0,0.8) 40%, transparent 100%)',
                pointerEvents: 'none',
              }}
            />
            <div style={{ position: 'relative', textAlign: 'center', maxWidth: '900px', padding: '0 24px' }}>
              <motion.div
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ delay: 0.2, type: 'spring' }}
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '12px',
                  background: 'rgba(255,107,44,0.1)',
                  border: '1px solid rgba(255,107,44,0.3)',
                  padding: '8px 16px',
                  borderRadius: '100px',
                  marginBottom: '20px',
                }}
              >
                <span style={{ width: '6px', height: '6px', background: '#00c853', borderRadius: '50%' }} />
                <span style={{ fontSize: '11px', color: '#ff6b2c', letterSpacing: '0.15em', fontWeight: 600 }}>
                  COMPOUND IDENTIFIED
                </span>
              </motion.div>

              <h1
                style={{
                  fontSize: 'clamp(48px, 10vw, 100px)',
                  fontWeight: 900,
                  lineHeight: 0.95,
                  marginBottom: '16px',
                }}
              >
                <span style={{ color: '#fff' }}>Adipo</span>
                <span
                  style={{
                    background: 'linear-gradient(135deg, #ff2d55, #ff6b2c)',
                    WebkitBackgroundClip: 'text',
                    WebkitTextFillColor: 'transparent',
                  }}
                >
                  tide
                </span>
              </h1>

              <p style={{ fontFamily: 'monospace', fontSize: '13px', color: '#555', marginBottom: '24px', letterSpacing: '0.1em' }}>
                C₂₄H₃₈N₈O₆ · MW: 538.61 · FTPP
              </p>

              <div style={{ display: 'flex', justifyContent: 'center', gap: '12px', flexWrap: 'wrap' }}>
                <StatBadge label="PURITY" value="99.2%" />
                <StatBadge label="QUANTITY" value="50mg" />
                <StatBadge label="Ki VALUE" value="2.4 nM" highlight />
                <StatBadge label="STORAGE" value="-20°C" />
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* ============================================ */}
      {/* HERO / PRODUCT SECTION */}
      {/* ============================================ */}
      <section
        style={{
          position: 'relative',
          zIndex: 10,
          minHeight: '100vh',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          textAlign: 'center',
          padding: '100px 20px',
          background: 'linear-gradient(to bottom, #000 0%, #050505 100%)',
        }}
      >
        <div style={{ maxWidth: '900px' }}>
          {/* Badge */}
          <div
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '12px',
              background: 'rgba(255, 107, 44, 0.1)',
              border: '1px solid rgba(255, 107, 44, 0.3)',
              padding: '10px 20px',
              borderRadius: '100px',
              marginBottom: '32px',
            }}
          >
            <span
              style={{
                width: '8px',
                height: '8px',
                background: '#ff6b2c',
                borderRadius: '50%',
                animation: 'pulse 2s infinite',
              }}
            />
            <span style={{ fontSize: '12px', fontWeight: 600, color: '#ff6b2c', textTransform: 'uppercase', letterSpacing: '0.15em' }}>
              Research Grade Peptide
            </span>
          </div>

          {/* Title */}
          <h1
            style={{
              fontSize: 'clamp(60px, 12vw, 140px)',
              fontWeight: 900,
              color: '#fff',
              margin: '0 0 16px 0',
              letterSpacing: '-0.04em',
              lineHeight: 0.95,
            }}
          >
            Adipotide
          </h1>

          {/* Subtitle */}
          <p style={{ fontFamily: 'monospace', fontSize: '14px', color: '#666', letterSpacing: '0.1em', marginBottom: '32px' }}>
            C₂₄H₃₈N₈O₆ · MW: 538.61 · FTPP
          </p>

          {/* Description */}
          <p style={{ fontSize: '18px', color: '#888', lineHeight: 1.8, maxWidth: '600px', margin: '0 auto 48px auto' }}>
            A revolutionary <strong style={{ color: '#fff' }}>synthetic peptidomimetic</strong> designed
            to target and ablate blood vessels feeding white adipose tissue.
          </p>

          {/* Price */}
          <div
            style={{
              display: 'flex',
              alignItems: 'flex-end',
              justifyContent: 'center',
              gap: '16px',
              marginBottom: '48px',
              paddingBottom: '48px',
              borderBottom: '1px solid rgba(255,255,255,0.1)',
            }}
          >
            <div style={{ fontSize: '72px', fontWeight: 900, lineHeight: 1 }}>
              <span style={{ fontSize: '32px', color: '#ff2d55' }}>$</span>
              <span style={{ color: '#fff' }}>234</span>
            </div>
            <div style={{ textAlign: 'left', paddingBottom: '8px' }}>
              <p style={{ color: '#666', margin: 0 }}>per 50mg vial</p>
              <p style={{ color: '#00c853', fontSize: '14px', margin: '4px 0 0 0', display: 'flex', alignItems: 'center', gap: '8px' }}>
                <span style={{ width: '8px', height: '8px', background: '#00c853', borderRadius: '50%' }} />
                In Stock — Ships 24h
              </p>
            </div>
          </div>

          {/* Buttons */}
          <div style={{ display: 'flex', justifyContent: 'center', gap: '16px', flexWrap: 'wrap' }}>
            <button
              style={{
                padding: '20px 40px',
                background: 'linear-gradient(135deg, #ff2d55, #ff6b2c)',
                border: 'none',
                borderRadius: '16px',
                color: '#fff',
                fontSize: '18px',
                fontWeight: 700,
                cursor: 'pointer',
                display: 'flex',
                alignItems: 'center',
                gap: '12px',
                boxShadow: '0 8px 32px rgba(255,45,85,0.3)',
                transition: 'transform 0.3s, box-shadow 0.3s',
              }}
            >
              Place Order
              <span>→</span>
            </button>
            <button
              style={{
                padding: '20px 32px',
                background: 'rgba(255,255,255,0.05)',
                border: '1px solid rgba(255,255,255,0.1)',
                borderRadius: '16px',
                color: '#fff',
                fontSize: '18px',
                fontWeight: 600,
                cursor: 'pointer',
                transition: 'background 0.3s',
              }}
            >
              View COA
            </button>
          </div>
        </div>
      </section>

      {/* Technical Specifications */}
      <TechnicalSpecs isVisible={techSpecsVisible} />

      {/* Stats Section */}
      <section style={{ position: 'relative', zIndex: 10, padding: '80px 40px', background: 'rgba(0,0,0,0.95)' }}>
        <div style={{ maxWidth: '1200px', margin: '0 auto', display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '24px' }}>
          {[
            { label: 'Purity Level', value: '99.2', unit: '%' },
            { label: 'Quantity', value: '50', unit: 'mg' },
            { label: 'Storage Temp', value: '-20', unit: '°C' },
          ].map((stat, index) => (
            <div
              key={index}
              style={{
                background: 'rgba(255,255,255,0.03)',
                border: '1px solid rgba(255,255,255,0.08)',
                borderRadius: '24px',
                padding: '32px',
              }}
            >
              <p style={{ fontSize: '11px', color: '#666', textTransform: 'uppercase', letterSpacing: '0.15em', marginBottom: '12px' }}>
                {stat.label}
              </p>
              <p style={{ fontSize: '48px', fontWeight: 700, margin: 0 }}>
                <span
                  style={{
                    background: 'linear-gradient(135deg, #fff, #ff6b2c)',
                    WebkitBackgroundClip: 'text',
                    WebkitTextFillColor: 'transparent',
                  }}
                >
                  {stat.value}
                </span>
                <span style={{ fontSize: '24px', color: '#666' }}>{stat.unit}</span>
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Features Section */}
      <section style={{ position: 'relative', zIndex: 10, padding: '120px 40px', background: '#000' }}>
        <div style={{ textAlign: 'center', marginBottom: '80px' }}>
          <span style={{ fontSize: '12px', fontWeight: 700, color: '#ff6b2c', textTransform: 'uppercase', letterSpacing: '0.3em' }}>
            Why Choose Us
          </span>
          <h2 style={{ fontSize: 'clamp(32px, 5vw, 56px)', fontWeight: 900, color: '#fff', margin: '16px 0' }}>
            Engineered for Excellence
          </h2>
          <p style={{ fontSize: '18px', color: '#888', maxWidth: '600px', margin: '0 auto' }}>
            Every compound undergoes rigorous multi-stage verification.
          </p>
        </div>

        <div style={{ maxWidth: '1200px', margin: '0 auto', display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '24px' }}>
          {FEATURES.map((feature, index) => (
            <div
              key={index}
              style={{
                background: 'rgba(255,255,255,0.02)',
                border: '1px solid rgba(255,255,255,0.06)',
                borderRadius: '24px',
                padding: '40px',
              }}
            >
              <div
                style={{
                  width: '64px',
                  height: '64px',
                  background: 'linear-gradient(135deg, rgba(255,107,44,0.2), rgba(255,45,85,0.1))',
                  borderRadius: '16px',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontSize: '24px',
                  marginBottom: '24px',
                }}
              >
                <FeatureIcon name={feature.icon} />
              </div>
              <h3 style={{ fontSize: '20px', fontWeight: 700, color: '#fff', marginBottom: '12px' }}>
                {feature.title}
              </h3>
              <p style={{ fontSize: '16px', color: '#888', lineHeight: 1.6, margin: 0 }}>
                {feature.description}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Footer */}
      <footer
        style={{
          position: 'relative',
          zIndex: 10,
          padding: '80px 40px',
          borderTop: '1px solid rgba(255,255,255,0.08)',
          background: '#000',
          textAlign: 'center',
        }}
      >
        <div
          style={{
            width: '48px',
            height: '48px',
            background: 'linear-gradient(135deg, #ff2d55, #ff6b2c)',
            borderRadius: '12px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            margin: '0 auto 24px auto',
          }}
        >
          <svg width="24" height="24" viewBox="0 0 24 24" fill="white">
            <path d="M12 2C8.5 2 5 4 4 7C3 10 4 13 6 15L4 22L8 20L12 22L16 20L20 22L18 15C20 13 21 10 20 7C19 4 15.5 2 12 2Z" />
          </svg>
        </div>
        <p style={{ color: '#666', fontSize: '14px', marginBottom: '8px' }}>
          © 2024 Red Elephant Research. All rights reserved.
        </p>
        <p style={{ color: '#444', fontSize: '12px' }}>
          For research purposes only. Not for human consumption.
        </p>
        <div style={{ display: 'flex', justifyContent: 'center', gap: '24px', marginTop: '24px' }}>
          {['Privacy', 'Terms', 'Contact'].map((link) => (
            <a key={link} href="#" style={{ color: '#666', fontSize: '14px', textDecoration: 'none' }}>
              {link}
            </a>
          ))}
        </div>
      </footer>

      {/* Keyframes */}
      <style jsx>{`
        @keyframes pulse {
          0%, 100% { opacity: 1; transform: scale(1); }
          50% { opacity: 0.5; transform: scale(1.2); }
        }
      `}</style>
    </div>
  )
}

// ============================================
// HELPER COMPONENTS
// ============================================

function DataPanel({
  label,
  value,
  suffix,
  accent,
  align = 'left',
}: {
  label: string
  value: string
  suffix?: string
  accent?: boolean
  align?: 'left' | 'right'
}) {
  return (
    <div
      style={{
        background: 'rgba(0,0,0,0.6)',
        backdropFilter: 'blur(12px)',
        border: '1px solid rgba(255,255,255,0.1)',
        borderRadius: '6px',
        padding: '6px 10px',
        minWidth: '90px',
        textAlign: align,
      }}
    >
      <p style={{ fontSize: '8px', color: '#555', letterSpacing: '0.12em', margin: 0 }}>{label}</p>
      <p style={{ fontSize: accent ? '16px' : '12px', color: accent ? '#ff6b2c' : '#ccc', margin: 0, fontFamily: 'monospace', fontVariantNumeric: 'tabular-nums' }}>
        {value}
        {suffix && <span style={{ fontSize: '9px', color: '#444', marginLeft: '4px' }}>{suffix}</span>}
      </p>
    </div>
  )
}

function StatBadge({ label, value, highlight }: { label: string; value: string; highlight?: boolean }) {
  return (
    <div
      style={{
        background: 'rgba(255,255,255,0.03)',
        backdropFilter: 'blur(12px)',
        border: `1px solid ${highlight ? 'rgba(255,107,44,0.3)' : 'rgba(255,255,255,0.08)'}`,
        borderRadius: '12px',
        padding: '12px 20px',
      }}
    >
      <p style={{ fontSize: '9px', color: '#555', letterSpacing: '0.1em', margin: 0, marginBottom: '2px' }}>{label}</p>
      <p style={{ fontSize: '16px', fontWeight: 300, color: highlight ? '#ff6b2c' : '#fff', margin: 0 }}>{value}</p>
    </div>
  )
}

function FeatureIcon({ name }: { name: string }) {
  const icons: Record<string, string> = {
    CheckCircle: '✓',
    Shield: '🛡',
    FileText: '📄',
    Truck: '🚚',
    Clock: '⏱',
    MessageCircle: '💬',
  }
  return <span>{icons[name] || '✓'}</span>
}