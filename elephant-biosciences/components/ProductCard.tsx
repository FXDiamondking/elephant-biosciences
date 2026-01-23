'use client'

import { motion, Variants } from 'framer-motion'
import { ReactNode } from 'react'

interface ProductCardProps {
  value: string
  label: string
  description: string
  icon: ReactNode
}

const cardVariants: Variants = {
  initial: { opacity: 0, y: 40 },
  animate: { 
    opacity: 1, 
    y: 0,
    transition: { duration: 0.8, ease: [0.25, 0.46, 0.45, 0.94] }
  }
}

export default function ProductCard({ value, label, description, icon }: ProductCardProps) {
  return (
    <motion.div
      variants={cardVariants}
      className="group relative"
    >
      {/* Glow effect on hover */}
      <div className="absolute -inset-0.5 bg-gradient-to-r from-orange-500 to-amber-500 rounded-2xl blur opacity-0 group-hover:opacity-20 transition duration-500" />
      
      <div className="relative bg-black/40 backdrop-blur-2xl border border-white/10 rounded-2xl p-6 transition-all duration-500 group-hover:border-orange-500/30 group-hover:bg-black/60">
        <div className="flex items-start justify-between mb-6">
          <div className="relative">
            <div className="absolute -inset-2 bg-orange-500/20 rounded-xl blur-lg opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
            <div className="relative p-3 rounded-xl bg-gradient-to-br from-orange-500/20 to-amber-500/10 text-orange-400 border border-orange-500/20 group-hover:border-orange-500/40 transition-colors">
              {icon}
            </div>
          </div>
          <svg 
            className="w-5 h-5 text-gray-600 group-hover:text-orange-400 transition-all duration-300 transform group-hover:translate-x-1 group-hover:-translate-y-1" 
            fill="none" 
            stroke="currentColor" 
            viewBox="0 0 24 24"
          >
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 17L17 7M17 7H7M17 7v10" />
          </svg>
        </div>
        
        <div className="text-4xl md:text-5xl font-bold text-white tracking-tight mb-2 group-hover:text-transparent group-hover:bg-gradient-to-r group-hover:from-orange-400 group-hover:to-amber-400 group-hover:bg-clip-text transition-all duration-500">
          {value}
        </div>
        <div className="text-sm text-gray-400 uppercase tracking-widest mb-2 font-medium">{label}</div>
        <p className="text-gray-500 text-sm">{description}</p>
        
        {/* Bottom accent line */}
        <div className="absolute bottom-0 left-6 right-6 h-px bg-gradient-to-r from-transparent via-orange-500/0 to-transparent group-hover:via-orange-500/50 transition-all duration-500" />
      </div>
    </motion.div>
  )
}