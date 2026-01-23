'use client'

import { useRef, useEffect, useState, useCallback } from 'react'
import * as THREE from 'three'
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js'
import { EffectComposer } from 'three/examples/jsm/postprocessing/EffectComposer.js'
import { RenderPass } from 'three/examples/jsm/postprocessing/RenderPass.js'
import { UnrealBloomPass } from 'three/examples/jsm/postprocessing/UnrealBloomPass.js'

export default function BacteriaOverlay() {
  const containerRef = useRef<HTMLDivElement>(null)
  const [isLoaded, setIsLoaded] = useState(false)
  const [useImage, setUseImage] = useState(true)
  const imageRef = useRef<HTMLImageElement>(null)
  const rotationRef = useRef(0)
  const frameIdRef = useRef<number>(0)

  // Image-based rotation animation
  useEffect(() => {
    if (!useImage) return

    const animate = () => {
      frameIdRef.current = requestAnimationFrame(animate)
      rotationRef.current -= 0.15 // Anti-clockwise rotation
      
      if (imageRef.current) {
        imageRef.current.style.transform = `
          translate(-50%, -50%) 
          rotate(${rotationRef.current}deg) 
          scale(${1 + Math.sin(Date.now() * 0.001) * 0.03})
        `
      }
    }

    animate()
    setIsLoaded(true)

    return () => {
      cancelAnimationFrame(frameIdRef.current)
    }
  }, [useImage])

  // 3D Fallback with premium effects
  const init3DScene = useCallback(() => {
    if (!containerRef.current || useImage) return

    const container = containerRef.current

    // Scene
    const scene = new THREE.Scene()

    // Camera
    const camera = new THREE.PerspectiveCamera(
      45,
      window.innerWidth / window.innerHeight,
      0.1,
      1000
    )
    camera.position.z = 10

    // Renderer
    const renderer = new THREE.WebGLRenderer({
      antialias: true,
      alpha: true,
      powerPreference: 'high-performance',
    })
    renderer.setSize(window.innerWidth, window.innerHeight)
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2))
    renderer.setClearColor(0x000000, 0)
    renderer.toneMapping = THREE.ACESFilmicToneMapping
    renderer.toneMappingExposure = 1.5
    container.appendChild(renderer.domElement)

    // Post-processing
    const composer = new EffectComposer(renderer)
    const renderPass = new RenderPass(scene, camera)
    composer.addPass(renderPass)

    const bloomPass = new UnrealBloomPass(
      new THREE.Vector2(window.innerWidth, window.innerHeight),
      0.8,  // Bloom strength
      0.4,  // Radius
      0.85  // Threshold
    )
    composer.addPass(bloomPass)

    // Lights
    const ambientLight = new THREE.AmbientLight(0xffffff, 0.2)
    scene.add(ambientLight)

    const mainLight = new THREE.DirectionalLight(0xffffff, 2)
    mainLight.position.set(5, 10, 10)
    scene.add(mainLight)

    const orangeLight = new THREE.PointLight(0xE85D04, 3, 30)
    orangeLight.position.set(-5, 0, 5)
    scene.add(orangeLight)

    const amberLight = new THREE.PointLight(0xF59E0B, 2, 25)
    amberLight.position.set(5, -5, 3)
    scene.add(amberLight)

    const rimLight = new THREE.DirectionalLight(0xF97316, 1.5)
    rimLight.position.set(0, 0, -10)
    scene.add(rimLight)

    // Main bacteria group
    const bacteriaGroup = new THREE.Group()
    scene.add(bacteriaGroup)

    // Create premium organic body
    const bodyGeometry = new THREE.IcosahedronGeometry(2.5, 5)
    const positions = bodyGeometry.attributes.position
    const vertex = new THREE.Vector3()
    
    for (let i = 0; i < positions.count; i++) {
      vertex.fromBufferAttribute(positions, i)
      const noise = 
        Math.sin(vertex.x * 2.5) * Math.cos(vertex.y * 2.5) * Math.sin(vertex.z * 2.5) * 0.2 +
        Math.sin(vertex.x * 5) * Math.cos(vertex.y * 5) * 0.08
      vertex.normalize().multiplyScalar(2.5 + noise)
      positions.setXYZ(i, vertex.x, vertex.y, vertex.z)
    }
    bodyGeometry.computeVertexNormals()

    // Premium material with subsurface scattering look
    const bodyMaterial = new THREE.MeshPhysicalMaterial({
      color: 0xE85D04,
      roughness: 0.15,
      metalness: 0.1,
      clearcoat: 1.0,
      clearcoatRoughness: 0.1,
      transmission: 0.3,
      thickness: 2,
      ior: 1.5,
      envMapIntensity: 1.5,
      emissive: 0xE85D04,
      emissiveIntensity: 0.15,
      transparent: true,
      opacity: 0.95,
    })
    const bodyMesh = new THREE.Mesh(bodyGeometry, bodyMaterial)
    bacteriaGroup.add(bodyMesh)

    // Inner core glow
    const coreGeometry = new THREE.IcosahedronGeometry(1.8, 3)
    const coreMaterial = new THREE.MeshBasicMaterial({
      color: 0xFBBF24,
      transparent: true,
      opacity: 0.4,
    })
    const coreMesh = new THREE.Mesh(coreGeometry, coreMaterial)
    bacteriaGroup.add(coreMesh)

    // Outer glow layers
    for (let i = 1; i <= 3; i++) {
      const glowGeometry = new THREE.IcosahedronGeometry(2.5 + i * 0.4, 3)
      const glowMaterial = new THREE.MeshBasicMaterial({
        color: 0xE85D04,
        transparent: true,
        opacity: 0.05 / i,
        side: THREE.BackSide,
      })
      const glowMesh = new THREE.Mesh(glowGeometry, glowMaterial)
      bacteriaGroup.add(glowMesh)
    }

    // Premium spikes with gradient
    const spikesGroup = new THREE.Group()
    bacteriaGroup.add(spikesGroup)

    const spikeCount = 200

    for (let i = 0; i < spikeCount; i++) {
      const phi = Math.acos(-1 + (2 * i) / spikeCount)
      const theta = Math.sqrt(spikeCount * Math.PI) * phi

      const x = Math.cos(theta) * Math.sin(phi)
      const y = Math.sin(theta) * Math.sin(phi)
      const z = Math.cos(phi)

      // Varied spike properties
      const spikeLength = 0.3 + Math.random() * 0.8
      const spikeRadius = 0.04 + Math.random() * 0.06
      
      // Create tapered spike geometry
      const spikeGeometry = new THREE.ConeGeometry(spikeRadius, spikeLength, 8)
      
      // Gradient color based on position
      const hue = 0.05 + Math.random() * 0.05 // Orange to amber range
      const spikeMaterial = new THREE.MeshPhysicalMaterial({
        color: new THREE.Color().setHSL(hue, 0.9, 0.55),
        roughness: 0.2,
        metalness: 0.3,
        emissive: new THREE.Color().setHSL(hue, 0.9, 0.3),
        emissiveIntensity: 0.3,
        clearcoat: 0.8,
      })

      const spike = new THREE.Mesh(spikeGeometry, spikeMaterial)

      const surfaceRadius = 2.5 + Math.random() * 0.15
      spike.position.set(x * surfaceRadius, y * surfaceRadius, z * surfaceRadius)
      spike.lookAt(x * (surfaceRadius + 1), y * (surfaceRadius + 1), z * (surfaceRadius + 1))
      spike.rotateX(Math.PI / 2)

      spikesGroup.add(spike)
    }

    // Membrane details - small bumps
    const bumpCount = 80
    const bumpGeometry = new THREE.SphereGeometry(0.12, 8, 8)
    const bumpMaterial = new THREE.MeshPhysicalMaterial({
      color: 0xFB923C,
      roughness: 0.3,
      metalness: 0.2,
      emissive: 0xEA580C,
      emissiveIntensity: 0.2,
    })

    for (let i = 0; i < bumpCount; i++) {
      const phi = Math.acos(-1 + (2 * i) / bumpCount)
      const theta = Math.sqrt(bumpCount * Math.PI) * phi * 1.5

      const x = Math.cos(theta) * Math.sin(phi)
      const y = Math.sin(theta) * Math.sin(phi)
      const z = Math.cos(phi)

      const bump = new THREE.Mesh(bumpGeometry, bumpMaterial)
      const radius = 2.55 + Math.random() * 0.1
      bump.position.set(x * radius, y * radius, z * radius)
      bump.scale.setScalar(0.5 + Math.random() * 1)
      bacteriaGroup.add(bump)
    }

    // Floating particles - DNA/protein fragments
    const particlesGroup = new THREE.Group()
    scene.add(particlesGroup)

    interface Particle {
      mesh: THREE.Mesh
      angle: number
      radius: number
      speed: number
      yOffset: number
      yAmplitude: number
      phase: number
    }

    const particles: Particle[] = []
    const particleCount = 150

    for (let i = 0; i < particleCount; i++) {
      const size = 0.02 + Math.random() * 0.06
      const geometry = new THREE.SphereGeometry(size, 6, 6)
      const material = new THREE.MeshBasicMaterial({
        color: new THREE.Color().setHSL(0.08 + Math.random() * 0.05, 0.9, 0.6),
        transparent: true,
        opacity: 0.6 + Math.random() * 0.4,
      })

      const particle = new THREE.Mesh(geometry, material)
      const angle = Math.random() * Math.PI * 2
      const radius = 4 + Math.random() * 4
      const yOffset = (Math.random() - 0.5) * 8

      particle.position.set(
        Math.cos(angle) * radius,
        yOffset,
        Math.sin(angle) * radius
      )

      particlesGroup.add(particle)
      particles.push({
        mesh: particle,
        angle,
        radius,
        speed: 0.002 + Math.random() * 0.004,
        yOffset,
        yAmplitude: 0.5 + Math.random() * 1,
        phase: Math.random() * Math.PI * 2,
      })
    }

    // Energy rings
    const ringCount = 3
    const rings: THREE.Mesh[] = []

    for (let i = 0; i < ringCount; i++) {
      const ringGeometry = new THREE.TorusGeometry(3.5 + i * 0.8, 0.02, 8, 100)
      const ringMaterial = new THREE.MeshBasicMaterial({
        color: 0xF97316,
        transparent: true,
        opacity: 0.3 - i * 0.08,
      })
      const ring = new THREE.Mesh(ringGeometry, ringMaterial)
      ring.rotation.x = Math.PI / 2 + (Math.random() - 0.5) * 0.3
      ring.rotation.y = Math.random() * Math.PI
      scene.add(ring)
      rings.push(ring)
    }

    // Controls
    const controls = new OrbitControls(camera, renderer.domElement)
    controls.enableZoom = false
    controls.enablePan = false
    controls.enableDamping = true
    controls.dampingFactor = 0.03
    controls.autoRotate = false // We'll handle rotation manually
    controls.minPolarAngle = Math.PI / 4
    controls.maxPolarAngle = Math.PI - Math.PI / 4

    // Animation
    const clock = new THREE.Clock()

    const animate = () => {
      frameIdRef.current = requestAnimationFrame(animate)

      const elapsedTime = clock.getElapsedTime()

      // Anti-clockwise rotation
      bacteriaGroup.rotation.y -= 0.003
      bacteriaGroup.rotation.x = Math.sin(elapsedTime * 0.2) * 0.15
      bacteriaGroup.rotation.z = Math.cos(elapsedTime * 0.15) * 0.1

      // Floating motion
      bacteriaGroup.position.y = Math.sin(elapsedTime * 0.3) * 0.4
      bacteriaGroup.position.x = Math.cos(elapsedTime * 0.2) * 0.2

      // Pulsing
      const pulse = 1 + Math.sin(elapsedTime * 1.5) * 0.03
      bodyMesh.scale.setScalar(pulse)

      // Core pulsing
      const corePulse = 1 + Math.sin(elapsedTime * 2) * 0.1
      coreMesh.scale.setScalar(corePulse)
      coreMaterial.opacity = 0.3 + Math.sin(elapsedTime * 2) * 0.15

      // Animate particles
      particles.forEach((p) => {
        p.angle -= p.speed // Anti-clockwise
        p.mesh.position.x = Math.cos(p.angle) * p.radius
        p.mesh.position.z = Math.sin(p.angle) * p.radius
        p.mesh.position.y = p.yOffset + Math.sin(elapsedTime + p.phase) * p.yAmplitude
      })

      // Animate rings
      rings.forEach((ring, i) => {
        ring.rotation.z -= 0.001 * (i + 1)
        ring.rotation.x += 0.0005 * (i + 1)
        const ringMat = ring.material as THREE.MeshBasicMaterial
        ringMat.opacity = (0.2 - i * 0.05) + Math.sin(elapsedTime + i) * 0.1
      })

      // Animate lights
      orangeLight.intensity = 2.5 + Math.sin(elapsedTime * 2) * 0.5
      amberLight.intensity = 2 + Math.cos(elapsedTime * 1.5) * 0.3

      controls.update()
      composer.render()
    }

    animate()
    setIsLoaded(true)

    // Resize handler
    const handleResize = () => {
      const width = window.innerWidth
      const height = window.innerHeight

      camera.aspect = width / height
      camera.updateProjectionMatrix()

      renderer.setSize(width, height)
      composer.setSize(width, height)
    }

    window.addEventListener('resize', handleResize)

    return () => {
      window.removeEventListener('resize', handleResize)
      cancelAnimationFrame(frameIdRef.current)

      if (container && renderer.domElement) {
        container.removeChild(renderer.domElement)
      }

      scene.traverse((object) => {
        if (object instanceof THREE.Mesh) {
          object.geometry.dispose()
          if (Array.isArray(object.material)) {
            object.material.forEach((mat) => mat.dispose())
          } else {
            object.material.dispose()
          }
        }
      })

      renderer.dispose()
      composer.dispose()
      controls.dispose()
    }
  }, [useImage])

  useEffect(() => {
    if (!useImage) {
      return init3DScene()
    }
  }, [useImage, init3DScene])

  // Check if image exists
  useEffect(() => {
    const img = new Image()
    img.onload = () => setUseImage(true)
    img.onerror = () => setUseImage(false)
    img.src = '/images/bacteria.png'
  }, [])

  if (useImage) {
    return (
      <div className="fixed inset-0 z-20 pointer-events-none overflow-hidden">
        {/* Glow effects behind image */}
        <div className="absolute inset-0 flex items-center justify-center">
          <div 
            className="absolute w-[800px] h-[800px] rounded-full opacity-30"
            style={{
              background: 'radial-gradient(circle, rgba(234,88,12,0.4) 0%, rgba(234,88,12,0.1) 40%, transparent 70%)',
              animation: 'pulse 4s ease-in-out infinite',
            }}
          />
          <div 
            className="absolute w-[600px] h-[600px] rounded-full opacity-40"
            style={{
              background: 'radial-gradient(circle, rgba(251,191,36,0.3) 0%, rgba(234,88,12,0.15) 50%, transparent 70%)',
              animation: 'pulse 3s ease-in-out infinite 0.5s',
            }}
          />
        </div>

        {/* Main bacteria image */}
        <img
          ref={imageRef}
          src="/images/bacteria.png"
          alt="Bacteria"
          className="absolute top-1/2 left-1/2 w-[600px] h-[600px] md:w-[700px] md:h-[700px] lg:w-[800px] lg:h-[800px] object-contain drop-shadow-2xl"
          style={{
            transform: 'translate(-50%, -50%)',
            filter: 'drop-shadow(0 0 60px rgba(234,88,12,0.5)) drop-shadow(0 0 120px rgba(234,88,12,0.3))',
          }}
          onError={() => setUseImage(false)}
        />

        {/* Floating particles overlay */}
        <div className="absolute inset-0">
          {Array.from({ length: 50 }).map((_, i) => (
            <div
              key={i}
              className="absolute rounded-full bg-orange-500"
              style={{
                width: `${2 + Math.random() * 4}px`,
                height: `${2 + Math.random() * 4}px`,
                left: `${Math.random() * 100}%`,
                top: `${Math.random() * 100}%`,
                opacity: 0.3 + Math.random() * 0.5,
                animation: `float ${5 + Math.random() * 10}s ease-in-out infinite ${Math.random() * 5}s`,
                boxShadow: '0 0 10px rgba(234,88,12,0.8)',
              }}
            />
          ))}
        </div>

        <style jsx>{`
          @keyframes pulse {
            0%, 100% { transform: scale(1); opacity: 0.3; }
            50% { transform: scale(1.1); opacity: 0.5; }
          }
          @keyframes float {
            0%, 100% { transform: translateY(0) translateX(0); }
            25% { transform: translateY(-20px) translateX(10px); }
            50% { transform: translateY(-10px) translateX(-10px); }
            75% { transform: translateY(-30px) translateX(5px); }
          }
        `}</style>
      </div>
    )
  }

  return (
    <div 
      ref={containerRef} 
      className="fixed inset-0 z-20 pointer-events-auto"
    >
      {!isLoaded && (
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="relative">
            <div className="w-24 h-24 border-4 border-orange-500/30 border-t-orange-500 rounded-full animate-spin" />
            <div className="absolute inset-0 w-24 h-24 border-4 border-amber-500/20 border-b-amber-500 rounded-full animate-spin" style={{ animationDirection: 'reverse', animationDuration: '1.5s' }} />
          </div>
        </div>
      )}
    </div>
  )
}