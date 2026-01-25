"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import { Product } from "app/types/product";
import Stat from "./Stat";

interface Props {
  product: Product;
}

const HeroProduct = ({ product }: Props) => {
  const ref = useRef<HTMLDivElement>(null);

  const { scrollYProgress } = useScroll();

  
  const x = useTransform(scrollYProgress, [0, 1], ["-50%", "52%"]);
  const y = useTransform(scrollYProgress, [0, 6], ["-50%", "142%"]);
const scale = useTransform(scrollYProgress, [0, 2], [1, 0.78]);

  const videoUrl =
    product?.productVideo?.length && product.productVideo[0]?.url
      ? `${process.env.NEXT_PUBLIC_API_URL}${product.productVideo[0].url}`
      : null;

  const structureImg = product?.chemicalFormulaImg?.[0]
    ?.url
    ? `${process.env.NEXT_PUBLIC_API_URL}${product.chemicalFormulaImg[0].url}`
    : "";

  return (
    <section ref={ref} className="relative overflow-hidden bg-[#dedada]">
      <div className="w-full px-[6vw] py-20 relative">
        <div className="grid grid-cols-12 gap-12 items-center relative">
          {/* LEFT CONTENT */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: "easeOut" }}
            className="col-span-12 lg:col-span-4 space-y-6 z-10"
          >
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1, duration: 0.6 }}
              className="text-[44px] mt-2 leading-tight font-extrabold tracking-tight text-black"
            >
              {product.name}
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2, duration: 0.6 }}
              className="text-gray-700 leading-relaxed max-w-xl"
            >
              {product.description?.[0]?.children?.[0]?.text}
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3, duration: 0.6 }}
              className="text-5xl font-extrabold text-black mt-3"
            >
              ${product.price}
            </motion.div>

            <motion.button
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.35, duration: 0.6 }}
              className="inline-flex items-center gap-2 px-6 py-3 mt-2 bg-gradient-to-b from-white to-[#d1d1d1]  rounded-lg shadow-[0_6px_18px_rgba(0,0,0,0.15)]  hover:shadow-[0_10px_28px_rgba(0,0,0,0.25)] transition-all duration-300 font-medium text-black"
            >
              Place Order →
            </motion.button>
          </motion.div>

          {/* FLOATING CENTER VIDEO */}
          {videoUrl && (
            <motion.div
              style={{ x, y, scale }}
              className="hidden lg:block fixed top-[35vh] left-1/2 -translate-x-1/2 z-30 pointer-events-none"
            >
              <video
                src={videoUrl}
                autoPlay
                muted
                loop
                playsInline
                className="w-[60px] xl:w-[720px] mb-3 object-contain drop-shadow-[0_30px_70px_rgba(0,0,0,0.35)]"
              />
            </motion.div>
          )}

          {/* RIGHT REFERENCE PANEL */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.4, duration: 0.7 }}
            className="mt-2 col-span-12 lg:col-span-4 lg:col-start-9 bg-white/70 backdrop-blur-xl rounded-2xl p-6 shadow-lg space-y-4 min-w-full min-h-[530px]"
          >
            <img
              src={structureImg}
              alt="Structure"
              className="w-full h-[260px] object-contain rounded-xl"
            />

            <div>
              <h4 className="font-semibold text-lg mb-2 text-black">References:</h4>

              {product.references?.map((r, i) => (
                <p key={i} className="text-sm text-gray-600 leading-relaxed">
                  {r.children?.[0]?.text}
                </p>
              ))}
            </div>

            <p className="text-sm font-semibold text-gray-800 pt-2">
              For Research Use Only
            </p>
          </motion.div>
        </div>

        {/* STATS ROW */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5, duration: 0.7 }}
          className="grid grid-cols-3 gap-8 mt-[2vh] max-w-[720px]"
        >
          <Stat big label="Purity (HPLC)" value={product.purity} />
          <Stat big label="Quantity" value={product.quantity} />
          <Stat big label="APLC" value={product.aplc} />
        </motion.div>
      </div>
      
    </section>
  );
};

export default HeroProduct;
