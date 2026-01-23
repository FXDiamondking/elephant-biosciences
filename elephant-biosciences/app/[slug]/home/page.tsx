// "use client";

// import AboutBrandGrid from "components/sections/AboutBrandGrid";
// import AboutSection from "components/sections/AboutSection";
// import Hero from "components/sections/Hero";

// export default function Home() {
//   return (
//     <div className="relative">
//       {/* Fixed Background Videos */}
//       <div className="fixed inset-0 z-0">
//         {/* Background video */}
//         <video
//           autoPlay
//           loop
//           muted
//           playsInline
//           className="absolute top-0 left-0 w-full h-full object-cover"
//         >
//           <source src="/videos/movement.mp4" type="video/mp4" />
//         </video>
//       </div>

//       {/* Content Sections - will appear on top of videos */}
//       <div className="relative z-10">
//         <Hero />
//         <AboutSection />
//         <AboutBrandGrid />
//       </div>
//     </div>
//   );
// }

// src/app/home/page.tsx
"use client";

import AboutBrandGrid from "../../../components/sections/AboutBrandGrid";
import AboutSection from "../../../components/sections/AboutSection";
import Hero from "../../../components/sections/Hero";

export default function HomePage() {
  return (
    <div className="relative">
      {/* Fixed Background Videos */}
      <div className="fixed inset-0 z-0">
        {/* Background video */}
        <video
          autoPlay
          loop
          muted
          playsInline
          className="absolute top-0 left-0 w-full h-full object-cover"
        >
          <source src="/videos/movement.mp4" type="video/mp4" />
        </video>
      </div>

      {/* Content Sections - will appear on top of videos */}
      <div className="relative z-10">
        <Hero />
        <AboutSection />
        <AboutBrandGrid />
      </div>
    </div>
  );
}
