'use client'

import { motion } from 'framer-motion'

const chemicalProperties = [
  { label: 'Sequence', value: 'KWKLFKKIGIGKFLHSAKKF...' },
  { label: 'Formula', value: 'C₁₄₇H₂₃₈N₄₄O₃₂S₂' },
  { label: 'Net Charge', value: '+8 at pH 7.0' },
  { label: 'Isoelectric Point', value: '11.2' },
  { label: 'Hydrophobicity', value: '0.42' },
  { label: 'Amphipathicity', value: '0.68' },
]

const testingInfo = [
  { label: 'HPLC Purity', value: '≥99.8%', status: 'pass' },
  { label: 'Mass Spec', value: 'Confirmed', status: 'pass' },
  { label: 'Endotoxin', value: '<0.1 EU/mg', status: 'pass' },
  { label: 'Sterility', value: 'Tested', status: 'pass' },
]

const references = [
  { journal: 'J. Antimicrob. Chemother.', year: '2023', doi: '10.1093/jac/xxx' },
  { journal: 'Nature Communications', year: '2022', doi: '10.1038/xxx' },
  { journal: 'PNAS', year: '2021', doi: '10.1073/pnas.xxx' },
]

export default function ChemicalPanel() {
  return (
    <div className="space-y-4">
      {/* Chemical Properties */}
      <div className="group relative">
        <div className="absolute -inset-0.5 bg-gradient-to-r from-orange-500/20 to-amber-500/20 rounded-2xl blur opacity-0 group-hover:opacity-100 transition duration-500" />
        <div className="relative bg-black/40 backdrop-blur-2xl border border-white/10 rounded-2xl p-5 group-hover:border-orange-500/20 transition-all duration-500">
          <h3 className="text-base font-semibold mb-4 flex items-center gap-3 text-white">
            <div className="w-1 h-5 bg-gradient-to-b from-orange-500 to-amber-500 rounded-full" />
            Chemical Properties
          </h3>
          <div className="space-y-0">
            {chemicalProperties.map((prop, i) => (
              <div 
                key={i} 
                className="flex justify-between items-center py-3 border-b border-white/5 last:border-0 hover:bg-white/5 -mx-2 px-2 rounded transition-colors cursor-default"
              >
                <span className="text-gray-400 text-sm">{prop.label}</span>
                <span className="text-white font-mono text-sm">{prop.value}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Helical Wheel Visualization */}
      <div className="group relative">
        <div className="absolute -inset-0.5 bg-gradient-to-r from-orange-500/20 to-amber-500/20 rounded-2xl blur opacity-0 group-hover:opacity-100 transition duration-500" />
        <div className="relative bg-black/40 backdrop-blur-2xl border border-white/10 rounded-2xl p-5 group-hover:border-orange-500/20 transition-all duration-500">
          <h3 className="text-base font-semibold mb-4 flex items-center gap-3 text-white">
            <div className="w-1 h-5 bg-gradient-to-b from-orange-500 to-amber-500 rounded-full" />
            Helical Wheel Projection
          </h3>
          <div className="aspect-square bg-black/60 rounded-xl flex items-center justify-center relative overflow-hidden border border-white/5">
            {/* Animated background */}
            <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(234,88,12,0.1)_0%,transparent_70%)]" />
            
            <svg viewBox="0 0 200 200" className="w-full h-full p-4 relative z-10">
              {/* Animated circles */}
              {[80, 60, 40].map((r, i) => (
                <circle 
                  key={i}
                  cx="100" 
                  cy="100" 
                  r={r} 
                  fill="none" 
                  stroke="rgba(234,88,12,0.15)" 
                  strokeWidth="1"
                  className="animate-pulse"
                  style={{ animationDelay: `${i * 0.2}s` }}
                />
              ))}
              
              {/* Amino acid positions */}
              {Array.from({ length: 18 }).map((_, i) => {
                const angle = (i * 100 * Math.PI) / 180
                const radius = 30 + (i % 3) * 25
                const x = 100 + Math.cos(angle) * radius
                const y = 100 + Math.sin(angle) * radius
                const isHydrophobic = i % 3 === 0
                return (
                  <g key={i} className="transition-all duration-300 hover:scale-110" style={{ transformOrigin: `${x}px ${y}px` }}>
                    <circle
                      cx={x}
                      cy={y}
                      r={isHydrophobic ? 14 : 11}
                      fill={isHydrophobic ? 'rgba(234,88,12,0.9)' : 'rgba(245,158,11,0.6)'}
                      stroke={isHydrophobic ? '#EA580C' : '#F59E0B'}
                      strokeWidth="2"
                      className="drop-shadow-lg"
                    />
                    <text 
                      x={x} 
                      y={y} 
                      textAnchor="middle" 
                      dominantBaseline="middle" 
                      fill="white" 
                      fontSize="9" 
                      fontFamily="monospace"
                      fontWeight="bold"
                    >
                      {['K', 'W', 'L', 'F', 'I', 'G', 'H', 'S', 'A'][i % 9]}
                    </text>
                  </g>
                )
              })}
            </svg>

            {/* Legend */}
            <div className="absolute bottom-3 left-0 right-0 flex justify-center gap-6 text-xs">
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 rounded-full bg-orange-500 shadow-lg shadow-orange-500/50" />
                <span className="text-gray-400">Hydrophobic</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 rounded-full bg-amber-500/60 shadow-lg shadow-amber-500/30" />
                <span className="text-gray-400">Hydrophilic</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Quality Control */}
      <div className="group relative">
        <div className="absolute -inset-0.5 bg-gradient-to-r from-emerald-500/20 to-green-500/20 rounded-2xl blur opacity-0 group-hover:opacity-100 transition duration-500" />
        <div className="relative bg-black/40 backdrop-blur-2xl border border-white/10 rounded-2xl p-5 group-hover:border-emerald-500/20 transition-all duration-500">
          <h3 className="text-base font-semibold mb-4 flex items-center gap-3 text-white">
            <div className="w-1 h-5 bg-gradient-to-b from-emerald-500 to-green-500 rounded-full" />
            Quality Control
          </h3>
          <div className="grid grid-cols-2 gap-3">
            {testingInfo.map((test, i) => (
              <div key={i} className="bg-black/40 rounded-xl p-3 border border-white/5 hover:border-emerald-500/20 transition-colors">
                <div className="flex items-center gap-2 mb-1">
                  <div className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
                  <span className="text-xs text-gray-500">{test.label}</span>
                </div>
                <div className="text-sm font-mono text-emerald-400">{test.value}</div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Publications */}
      <div className="group relative">
        <div className="absolute -inset-0.5 bg-gradient-to-r from-orange-500/20 to-amber-500/20 rounded-2xl blur opacity-0 group-hover:opacity-100 transition duration-500" />
        <div className="relative bg-black/40 backdrop-blur-2xl border border-white/10 rounded-2xl p-5 group-hover:border-orange-500/20 transition-all duration-500">
          <h3 className="text-base font-semibold mb-4 flex items-center gap-3 text-white">
            <div className="w-1 h-5 bg-gradient-to-b from-orange-500 to-amber-500 rounded-full" />
            Publications
          </h3>
          <div className="space-y-3">
            {references.map((ref, i) => (
              <motion.a
                key={i}
                href="#"
                className="block p-3 rounded-lg bg-black/30 border border-white/5 hover:border-orange-500/30 transition-all group/ref"
                whileHover={{ x: 4 }}
              >
                <div className="flex items-start justify-between">
                  <div>
                    <span className="text-orange-500/60 text-xs mr-2">[{i + 1}]</span>
                    <span className="text-sm text-gray-300 group-hover/ref:text-white transition-colors">{ref.journal}</span>
                    <span className="text-gray-500 text-sm ml-2">{ref.year}</span>
                  </div>
                  <svg className="w-4 h-4 text-gray-600 group-hover/ref:text-orange-500 transition-colors" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                  </svg>
                </div>
              </motion.a>
            ))}
          </div>
        </div>
      </div>

      {/* Certifications */}
      <div className="flex gap-3">
        {[
          { name: 'ISO 9001', icon: '✓' },
          { name: 'GMP', icon: '✓' },
          { name: 'FDA', icon: '✓' },
        ].map((cert, i) => (
          <div 
            key={i} 
            className="flex-1 bg-black/40 backdrop-blur-xl border border-white/10 rounded-xl p-3 text-center hover:border-orange-500/30 transition-all group cursor-default"
          >
            <div className="text-emerald-500 text-xs mb-1">{cert.icon}</div>
            <div className="text-xs text-gray-400 group-hover:text-white transition-colors">{cert.name}</div>
          </div>
        ))}
      </div>
    </div>
  )
}