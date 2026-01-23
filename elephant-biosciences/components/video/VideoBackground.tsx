'use client'

import { useEffect, useRef, useState } from 'react'

export default function VideoBackground() {
  const videoRef = useRef<HTMLVideoElement>(null)
  const [isPlaying, setIsPlaying] = useState(false)

  useEffect(() => {
    const video = videoRef.current
    if (!video) return

    video.playbackRate = 0.7

    const playVideo = async () => {
      try {
        await video.play()
        setIsPlaying(true)
        console.log('Video playing successfully')
      } catch (error) {
        console.error('Video play error:', error)
      }
    }

    // Try to play when video is ready
    video.addEventListener('loadeddata', playVideo)
    
    // Also try immediately
    if (video.readyState >= 2) {
      playVideo()
    }

    return () => {
      video.removeEventListener('loadeddata', playVideo)
    }
  }, [])

  return (
    <>
      {/* Video Background - Lowest Layer */}
      <div className="fixed inset-0 z-0 overflow-hidden bg-black">
        <video
          ref={videoRef}
          autoPlay
          loop
          muted
          playsInline
          preload="auto"
          className="absolute inset-0 w-full h-full object-cover"
        >
          <source src="/mov1.mp4" type="video/mp4" />
        </video>

        {/* Dark overlay to make content readable but video still visible */}
        <div className="absolute inset-0 bg-black/40" />
        
        {/* Gradient overlays */}
        <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-transparent to-black/60" />
        <div className="absolute inset-0 bg-gradient-to-r from-black/50 via-transparent to-black/50" />
        
        {/* Center spotlight effect - makes bacteria area brighter */}
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_30%,rgba(0,0,0,0.5)_100%)]" />
        
        {/* Subtle orange tint in center */}
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(234,88,12,0.1)_0%,transparent_50%)]" />
      </div>

      {/* Debug indicator - remove in production */}
      {!isPlaying && (
        <div className="fixed bottom-4 left-4 z-[100] bg-red-500/80 text-white text-xs px-3 py-1 rounded-full">
          Video loading...
        </div>
      )}
    </>
  )
}