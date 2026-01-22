// src/components/sections/LoadingSection.tsx
"use client";

import { motion } from "framer-motion";

interface LoadingSectionProps {
  loadingProgress: number;
}

export default function LoadingSection({
  loadingProgress,
}: LoadingSectionProps) {
  return (
    <motion.div
      initial={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.8 }}
      style={{
        position: "fixed",
        inset: 0,
        zIndex: 9999,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        backgroundColor: "#000",
      }}
    >
      <div style={{ textAlign: "center" }}>
        {/* Logo */}
        <div
          style={{
            width: "80px",
            height: "80px",
            background: "linear-gradient(135deg, #ff2d55, #ff6b2c)",
            borderRadius: "20px",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            margin: "0 auto 24px auto",
            boxShadow: "0 8px 40px rgba(255,45,85,0.4)",
          }}
        >
          <svg
            width="48"
            height="48"
            viewBox="0 0 24 24"
            fill="none"
            stroke="#fff"
            strokeWidth="2.5"
          >
            <circle cx="12" cy="12" r="10" />
            <path d="M12 6v6l4 2" />
          </svg>
        </div>

        {/* Loading text */}
        <p
          style={{
            fontSize: "14px",
            fontWeight: 600,
            color: "#ff6b2c",
            letterSpacing: "0.2em",
            marginBottom: "16px",
          }}
        >
          INITIALIZING MICROSCOPE
        </p>

        {/* Progress bar */}
        <div
          style={{
            width: "280px",
            height: "2px",
            background: "rgba(255,255,255,0.1)",
            borderRadius: "2px",
            overflow: "hidden",
            margin: "0 auto 12px auto",
          }}
        >
          <motion.div
            style={{
              height: "100%",
              background: "linear-gradient(90deg, #ff2d55, #ff6b2c)",
              width: `${loadingProgress * 100}%`,
            }}
            transition={{ duration: 0.3 }}
          />
        </div>

        {/* Percentage */}
        <p style={{ fontSize: "12px", color: "#666", fontFamily: "monospace" }}>
          {Math.round(loadingProgress * 100)}%
        </p>
      </div>
    </motion.div>
  );
}
