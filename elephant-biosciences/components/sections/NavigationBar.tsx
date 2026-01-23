"use client";

import { NAV_LINKS } from "lib/constants";
import { useState } from "react";
import { useRouter } from "next/navigation";

interface NavigationBarProps {
  scrollY: number;
  isImagesLoaded: boolean;
  transparent?: boolean;
}

export default function NavigationBar({
  scrollY,
  isImagesLoaded,
  transparent = false,
}: NavigationBarProps) {
  const router = useRouter();
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);

  // Only declare navItems once
  const navItems = [
    { label: "Products", href: "/products" },
    ...NAV_LINKS.filter((link) => link.label !== "Compounds").map((link) => ({
      label: link.label,
      href: link.href,
    })),
  ];

  // Determine navbar background and font color based on scroll
  const navBg = scrollY > 100 ? "transparent" : "transparent";
  const navShadow = scrollY > 100 ? "none" : "none";
  const fontColor = "#111";
  const logoBg = "linear-gradient(135deg, #ff2d55, #ff6b2c)";
  const logoStroke = "#fff";
  const getStartedBg = "linear-gradient(135deg, #ff2d55, #ff6b2c)";
  const getStartedColor = "#fff";

  return (
    <nav
      style={{
        position: "fixed",
        top: 0,
        left: 0,
        right: 0,
        zIndex: 100,
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        padding: "20px 40px",
        background: transparent ? "transparent" : navBg,
        boxShadow: navShadow,
        backdropFilter: "none",
        transition: "all 0.4s ease",
        opacity: isImagesLoaded ? 1 : 0,
      }}
    >
      <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
        <div
          style={{
            width: "44px",
            height: "44px",
            background: logoBg,
            borderRadius: "12px",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            boxShadow: "0 4px 20px rgba(25, 118, 210, 0.15)",
          }}
        >
          <svg
            width="24"
            height="24"
            viewBox="0 0 24 24"
            fill="none"
            stroke={logoStroke}
            strokeWidth="2.5"
          >
            <circle cx="12" cy="12" r="10" />
            <path d="M12 6v6l4 2" />
          </svg>
        </div>
        <span
          style={{
            fontWeight: 800,
            fontSize: "18px",
            color: fontColor,
            letterSpacing: 1,
          }}
        >
          RED ELEPHANT
        </span>
      </div>

      <div style={{ display: "flex", alignItems: "center", gap: "32px" }}>
        {navItems.map((item, idx) => (
          <div
            key={item.label}
            style={{
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              cursor: "pointer",
            }}
            onMouseEnter={() => setHoveredIndex(idx)}
            onMouseLeave={() => setHoveredIndex(null)}
            onClick={() => {
              if (item.href.startsWith("/")) {
                router.push(item.href);
              }
            }}
          >
            <span
              style={{
                color: fontColor,
                fontSize: "15px",
                fontWeight: 600,
                textDecoration: "none",
                transition: "color 0.3s",
                position: "relative",
                paddingBottom: "4px",
                letterSpacing: 0.5,
                textShadow:
                  scrollY > 100
                    ? "0 2px 8px rgba(255,255,255,0.08)"
                    : "0 2px 8px rgba(0,0,0,0.12)",
              }}
            >
              {item.label}
            </span>
            <span
              style={{
                display: "block",
                height: "3px",
                width: hoveredIndex === idx ? "100%" : "0%",
                background:
                  scrollY > 100
                    ? "linear-gradient(90deg, #1976d2, #ffb800)"
                    : "linear-gradient(90deg, #ff2d55, #ff6b2c, #ffb800)",
                borderRadius: "2px",
                transition: "width 0.3s cubic-bezier(.4,0,.2,1)",
                marginTop: "2px",
              }}
            />
          </div>
        ))}
        <button
          style={{
            padding: "12px 24px",
            background: getStartedBg,
            border: "none",
            borderRadius: "100px",
            color: getStartedColor,
            fontSize: "15px",
            fontWeight: 700,
            cursor: "pointer",
            boxShadow:
              scrollY > 100
                ? "0 4px 20px rgba(25, 118, 210, 0.15)"
                : "0 4px 20px rgba(255,45,85,0.15)",
            transition: "transform 0.3s, box-shadow 0.3s",
            letterSpacing: 0.5,
          }}
        >
          Get Started
        </button>
      </div>
    </nav>
  );
}
