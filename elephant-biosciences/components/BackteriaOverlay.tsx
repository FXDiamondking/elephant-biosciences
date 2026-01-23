'use client'

import { useRef, useEffect, useState } from 'react'

export default function BacteriaOverlay() {
  const imageRef = useRef<HTMLImageElement>(null)
  const rotationRef = useRef(0)
  const frameIdRef = useRef<number>(0)
  const [imageLoaded, setImageLoaded] = useState(false)
  const [imageError, setImageError] = useState(false)

  useEffect(() => {
    // Anti-clockwise rotation animation
    const animate = () => {
      frameIdRef.current = requestAnimationFrame(animate)
      rotationRef.current -= 0.08 // Anti-clockwise, slow rotation
      
      if (imageRef.current) {
        const scale = 1 + Math.sin(Date.now() * 0.0008) * 0.02 // Subtle breathing
        const floatY = Math.sin(Date.now() * 0.0005) * 10 // Subtle float
        
        imageRef.current.style.transform = `
          translate(-50%, calc(-50% + ${floatY}px)) 
          rotate(${rotationRef.current}deg) 
          scale(${scale})
        `
      }
    }

    animate()

    return () => {
      cancelAnimationFrame(frameIdRef.current)
    }
  }, [])

  return (
    <div className="fixed inset-0 z-10 pointer-events-none overflow-hidden">
      {/* Glow effect behind bacteria */}
      <div className="absolute inset-0 flex items-center justify-center">
        {/* Outer glow */}
        <div 
          className="absolute w-[500px] h-[500px] md:w-[700px] md:h-[700px] lg:w-[900px] lg:h-[900px] rounded-full"
          style={{
            background: 'radial-gradient(circle, rgba(234,88,12,0.3) 0%, rgba(234,88,12,0.1) 30%, transparent 60%)',
            animation: 'glow-pulse 4s ease-in-out infinite',
          }}
        />
        {/* Inner glow */}
        <div 
          className="absolute w-[300px] h-[300px] md:w-[500px] md:h-[500px] lg:w-[600px] lg:h-[600px] rounded-full"
          style={{
            background: 'radial-gradient(circle, rgba(251,191,36,0.4) 0%, rgba(234,88,12,0.2) 40%, transparent 70%)',
            animation: 'glow-pulse 3s ease-in-out infinite 0.5s',
          }}
        />
      </div>

      {/* Bacteria Image */}
      {!imageError && (
        <img
          ref={imageRef}
          src="/images/bacteria.png"
          alt="Bacteria"
          className="absolute top-1/2 left-1/2 w-[400px] h-[400px] md:w-[550px] md:h-[550px] lg:w-[650px] lg:h-[650px] object-contain"
          style={{
            transform: 'translate(-50%, -50%)',
            filter: 'drop-shadow(0 0 40px rgba(234,88,12,0.6)) drop-shadow(0 0 80px rgba(234,88,12,0.4)) drop-shadow(0 0 120px rgba(234,88,12,0.2))',
            opacity: imageLoaded ? 1 : 0,
            transition: 'opacity 0.5s ease-in-out',
          }}
          onLoad={() => setImageLoaded(true)}
          onError={() => setImageError(true)}
        />
      )}

      {/* Fallback 3D-like bacteria if image doesn't load */}
      {imageError && <Fallback3DBacteria />}

      {/* Floating particles around bacteria */}
      <FloatingParticles />

      {/* Energy rings */}
      <EnergyRings />

      <style jsx>{`
        @keyframes glow-pulse {
          0%, 100% { 
            transform: scale(1); 
            opacity: 0.8; 
          }
          50% { 
            transform: scale(1.05); 
            opacity: 1; 
          }
        }
      `}</style>
    </div>
  )
}

// Floating particles component
function FloatingParticles() {
  const particles = Array.from({ length: 60 }, (_, i) => ({
    id: i,
    size: 2 + Math.random() * 4,
    left: Math.random() * 100,
    top: Math.random() * 100,
    duration: 8 + Math.random() * 12,
    delay: Math.random() * 5,
    opacity: 0.2 + Math.random() * 0.5,
  }))

  return (
    <div className="absolute inset-0">
      {particles.map((particle) => (
        <div
          key={particle.id}
          className="absolute rounded-full bg-orange-500"
          style={{
            width: `${particle.size}px`,
            height: `${particle.size}px`,
            left: `${particle.left}%`,
            top: `${particle.top}%`,
            opacity: particle.opacity,
            boxShadow: `0 0 ${particle.size * 2}px rgba(234,88,12,0.8)`,
            animation: `particle-float ${particle.duration}s ease-in-out infinite ${particle.delay}s`,
          }}
        />
      ))}
      <style jsx>{`
        @keyframes particle-float {
          0%, 100% { 
            transform: translateY(0) translateX(0) scale(1); 
            opacity: 0.3;
          }
          25% { 
            transform: translateY(-30px) translateX(15px) scale(1.2); 
            opacity: 0.6;
          }
          50% { 
            transform: translateY(-15px) translateX(-20px) scale(0.8); 
            opacity: 0.4;
          }
          75% { 
            transform: translateY(-40px) translateX(10px) scale(1.1); 
            opacity: 0.5;
          }
        }
      `}</style>
    </div>
  )
}

// Energy rings component
function EnergyRings() {
  return (
    <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
      {[1, 2, 3].map((ring) => (
        <div
          key={ring}
          className="absolute rounded-full border border-orange-500/20"
          style={{
            width: `${300 + ring * 100}px`,
            height: `${300 + ring * 100}px`,
            animation: `ring-rotate ${20 + ring * 5}s linear infinite ${ring % 2 === 0 ? 'reverse' : 'normal'}`,
            opacity: 0.3 - ring * 0.08,
          }}
        />
      ))}
      <style jsx>{`
        @keyframes ring-rotate {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }
      `}</style>
    </div>
  )
}

// Fallback 3D-like bacteria using CSS
function Fallback3DBacteria() {
  const rotationRef = useRef(0)
  const containerRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    let frameId: number

    const animate = () => {
      frameId = requestAnimationFrame(animate)
      rotationRef.current -= 0.3

      if (containerRef.current) {
        const floatY = Math.sin(Date.now() * 0.0005) * 15
        const scale = 1 + Math.sin(Date.now() * 0.001) * 0.03

        containerRef.current.style.transform = `
          translate(-50%, calc(-50% + ${floatY}px))
          scale(${scale})
        `
      }
    }

    animate()
    return () => cancelAnimationFrame(frameId)
  }, [])

  return (
    <div
      ref={containerRef}
      className="absolute top-1/2 left-1/2 w-[400px] h-[400px] md:w-[500px] md:h-[500px]"
      style={{ transform: 'translate(-50%, -50%)' }}
    >
      {/* Main body */}
      <div 
        className="absolute inset-[15%] rounded-full"
        style={{
          background: 'radial-gradient(ellipse at 30% 30%, #F97316 0%, #EA580C 40%, #C2410C 80%, #9A3412 100%)',
          boxShadow: `
            inset -20px -20px 60px rgba(0,0,0,0.4),
            inset 20px 20px 60px rgba(251,191,36,0.3),
            0 0 60px rgba(234,88,12,0.5),
            0 0 120px rgba(234,88,12,0.3)
          `,
          animation: 'bacteria-rotate 30s linear infinite reverse',
        }}
      />

      {/* Spikes */}
      {Array.from({ length: 24 }).map((_, i) => {
        const angle = (i / 24) * 360
        const length = 30 + Math.random() * 20
        return (
          <div
            key={i}
            className="absolute left-1/2 top-1/2 origin-bottom"
            style={{
              width: '8px',
              height: `${length}px`,
              background: 'linear-gradient(to top, #F97316, #FBBF24)',
              borderRadius: '4px 4px 50% 50%',
              transform: `rotate(${angle}deg) translateY(-${140 + Math.random() * 20}px)`,
              boxShadow: '0 0 10px rgba(234,88,12,0.6)',
            }}
          />
        )
      })}

      <style jsx>{`
        @keyframes bacteria-rotate {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }
      `}</style>
    </div>
  )
}