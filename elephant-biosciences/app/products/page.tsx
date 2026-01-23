// import Image from "next/image";
// import NavigationBar from "../../components/sections/NavigationBar";

// export default function ProductPage() {
//   const categories = [
//     "Peptide Capsules",
//     "Peptide Blends",
//     "IGF-1 Proteins",
//     "Melanotan Peptides",
//     "Cosmetic Peptides",
//     "Bioregulators",
//   ];

//   // List products one by one, first product with video, rest with image
//   const products = [
//     {
//       name: "Peptide Lorem - 50gm",
//       subtitle: "Lorem Ipsum",
//       video: "/videos/10001.mp4",
//     },
//     {
//       name: "Peptide Lorem - 50gm",
//       subtitle: "Lorem Ipsum",
//       video: "/videos/m4.webm",
//     },
//     {
//       name: "Peptide Lorem - 50gm",
//       subtitle: "Lorem Ipsum",
//       video: "/videos/m3.webm",
//     },
//     {
//       name: "Peptide Lorem - 50gm",
//       subtitle: "Lorem Ipsum",
//       video: "/videos/m5.webm",
//     },
//     {
//       name: "Peptide Lorem - 50gm",
//       subtitle: "Lorem Ipsum",
//       video: "/videos/m6.webm",
//     },
//     {
//       name: "Peptide Lorem - 50gm",
//       subtitle: "Lorem Ipsum",
//       video: "/videos/m7.webm",
//     },
//     {
//       name: "Peptide Lorem - 50gm",
//       subtitle: "Lorem Ipsum",
//       video: "/videos/m6.webm",
//     },
//     {
//       name: "Peptide Lorem - 50gm",
//       subtitle: "Lorem Ipsum",
//       video: "/videos/10001.webm",
//     },
//     {
//       name: "Peptide Lorem - 50gm",
//       subtitle: "Lorem Ipsum",
//       video: "/videos/m4.webm",
//     },
//   ];

//   const scrollY = 0;
//   const isImagesLoaded = true;

//   return (
//     <div className="min-h-screen bg-black text-white py-12 px-4">
//       {/* Navigation Bar */}
//       <NavigationBar scrollY={scrollY} isImagesLoaded={isImagesLoaded} />

//       {/* Spacing after Navigation Bar */}
//       <div style={{ height: "80px" }} />

//       <div className="max-w-7xl mx-auto">
//         {/* Category Filter Buttons */}
//         <div className="flex flex-wrap gap-4 mb-12">
//           {categories.map((category, index) => (
//             <button
//               key={index}
//               className={`px-6 py-2.5 rounded border-2 transition-all duration-300 ${
//                 index === 0
//                   ? "bg-white text-black border-white"
//                   : "bg-transparent text-white border-white hover:bg-white hover:text-black"
//               }`}
//             >
//               {category}
//             </button>
//           ))}
//         </div>

//         {/* Section Title */}
//         <h2 className="text-3xl font-semibold mb-8">All Peptides</h2>

//         {/* Products Grid */}
//         <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
//           {products.map((product, index) => (
//             <div
//               key={index}
//               className="bg-zinc-900 rounded-lg overflow-hidden transition-all duration-300"
//               style={{ border: "none" }}
//             >
//               {/* Product Media */}
//               <div className="bg-black p-8 flex items-center justify-center h-80">
//                 <div
//                   className="relative w-48 h-64 flex items-center justify-center"
//                   style={{ background: "#000" }}
//                 >
//                   {product.video ? (
//                     <video
//                       src={product.video}
//                       autoPlay
//                       loop
//                       muted
//                       playsInline
//                       controls={false}
//                       style={{
//                         width: "100%",
//                         height: "100%",
//                         objectFit: "contain",
//                         background: "#000",
//                         display: "block",
//                         border: "none",
//                       }}
//                     />
//                   ) : (
//                     <Image
//                       src={product.image}
//                       alt={product.name}
//                       fill
//                       className="object-contain"
//                       style={{ background: "#000" }}
//                     />
//                   )}
//                 </div>
//               </div>

//               {/* Product Info */}
//               <div className="p-6 text-center">
//                 <h3 className="text-xl font-medium mb-1">{product.name}</h3>
//                 <p className="text-gray-400 mb-6">{product.subtitle}</p>

//                 {/* Request Price Button */}
//                 <button className="w-full bg-gray-500 hover:bg-gray-600 text-white font-medium py-3 rounded transition-all duration-300">
//                   Request Price
//                 </button>
//               </div>
//             </div>
//           ))}
//         </div>
//       </div>
//     </div>
//   );
// }

"use client";
import { useState } from "react";
import Image from "next/image";
import NavigationBar from "components/sections/NavigationBar";

export default function ProductPage() {
  const categories = [
    "Peptide Capsules",
    "Peptide Blends",
    "IGF-1 Proteins",
    "Melanotan Peptides",
    "Cosmetic Peptides",
    "Bioregulators",
  ];

  const products = [
    {
      name: "Peptide Lorem - 50gm",
      subtitle: "Lorem Ipsum",
      video: "/videos/10001.mp4",
    },
    {
      name: "Peptide Lorem - 50gm",
      subtitle: "Lorem Ipsum",
      video: "/videos/m4.webm",
    },
    {
      name: "Peptide Lorem - 50gm",
      subtitle: "Lorem Ipsum",
      video: "/videos/m3.webm",
    },
    {
      name: "Peptide Lorem - 50gm",
      subtitle: "Lorem Ipsum",
      video: "/videos/m5.webm",
    },
    {
      name: "Peptide Lorem - 50gm",
      subtitle: "Lorem Ipsum",
      video: "/videos/m6.webm",
    },
    {
      name: "Peptide Lorem - 50gm",
      subtitle: "Lorem Ipsum",
      video: "/videos/m7.webm",
    },
    {
      name: "Peptide Lorem - 50gm",
      subtitle: "Lorem Ipsum",
      video: "/videos/m6.webm",
    },
    {
      name: "Peptide Lorem - 50gm",
      subtitle: "Lorem Ipsum",
      video: "/videos/10001.webm",
    },
    {
      name: "Peptide Lorem - 50gm",
      subtitle: "Lorem Ipsum",
      video: "/videos/m4.webm",
    },
  ];

  const scrollY = 0;
  const isImagesLoaded = true;

  return (
    <div className="min-h-screen bg-black text-white py-12 px-4">
      <NavigationBar scrollY={scrollY} isImagesLoaded={isImagesLoaded} />

      {/* Spacing after Navigation Bar */}
      <div style={{ height: "80px" }} />

      <div className="max-w-7xl mx-auto">
        {/* Category Filter Buttons */}
        <div className="flex flex-wrap gap-4 mb-12">
          {categories.map((category, index) => (
            <button
              key={index}
              className={`px-6 py-2.5 rounded border-2 transition-all duration-300 ${
                index === 0
                  ? "bg-white text-black border-white"
                  : "bg-transparent text-white border-white hover:bg-white hover:text-black"
              }`}
            >
              {category}
            </button>
          ))}
        </div>

        {/* Section Title */}
        <h2 className="text-3xl font-semibold mb-8">All Peptides</h2>

        {/* Products Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {products.map((product, index) => (
            <div
              key={index}
              className="group relative rounded-3xl overflow-hidden transition-all duration-500 hover:scale-105"
              style={{
                background: "rgba(255, 255, 255, 0.03)",
                backdropFilter: "blur(10px)",
                border: "1px solid rgba(255, 255, 255, 0.1)",
                boxShadow: "0 8px 32px 0 rgba(0, 0, 0, 0.37)",
              }}
            >
              {/* Glass shimmer effect on hover */}
              <div
                className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"
                style={{
                  background:
                    "linear-gradient(135deg, rgba(255, 255, 255, 0.1) 0%, transparent 50%, rgba(255, 255, 255, 0.05) 100%)",
                }}
              />

              {/* Product Media */}
              <div className="bg-gradient-to-b from-black to-zinc-900 p-8 flex items-center justify-center h-80 relative">
                <div className="relative w-48 h-64 flex items-center justify-center">
                  {product.video ? (
                    <video
                      src={product.video}
                      autoPlay
                      loop
                      muted
                      playsInline
                      controls={false}
                      style={{
                        width: "100%",
                        height: "100%",
                        objectFit: "contain",
                        display: "block",
                      }}
                    />
                  ) : (
                    <Image
                      src={product.image}
                      alt={product.name}
                      fill
                      className="object-contain"
                    />
                  )}
                </div>
              </div>

              {/* Product Info */}
              <div
                className="p-6 text-center relative z-10"
                style={{
                  background: "rgba(255, 255, 255, 0.03)",
                  backdropFilter: "blur(10px)",
                  border: "1px solid rgba(255, 255, 255, 0.1)",
                  boxShadow: "0 8px 32px 0 rgba(0, 0, 0, 0.37)",
                }}
              >
                <h3 className="text-xl font-medium mb-1 text-white">
                  {product.name}
                </h3>
                <p className="text-gray-400 mb-6">{product.subtitle}</p>

                {/* Request Price Button with Glass Effect (CSS only) */}
                <button
                  className="w-full text-white font-medium py-3 rounded-xl transition-all duration-300 hover:shadow-lg hover:shadow-white/20 glass-btn"
                  style={{
                    background: "rgba(255, 255, 255, 0.15)",
                    backdropFilter: "blur(10px)",
                    border: "1px solid rgba(255, 255, 255, 0.2)",
                  }}
                >
                  View Product
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
