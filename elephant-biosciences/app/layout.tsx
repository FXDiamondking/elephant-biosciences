import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'BioTech Premium | Research-Grade Peptides',
  description: 'Premium biotech research compounds for advanced scientific applications',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body className="antialiased">{children}</body>
    </html>
  )
}