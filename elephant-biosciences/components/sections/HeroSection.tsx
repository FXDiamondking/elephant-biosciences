"use client";

import { forwardRef } from "react";
import { motion } from "framer-motion";
import { ArrowRight, FileText } from "lucide-react";
import Button from "../ui/Button";
import Card from "../ui/Card";
import Badge from "../ui/Badge";
import MoleculeViewer from "../molecules/MoleculeViewer";
import ExpandableSection from "../ui/ExpandableSection";

// --- MOCK DATA: Replace with actual imports or data ---
const PRODUCT_INFO = {
  name: "AdipoClear",
  formula: "C57H98N16O14",
  molecularWeight: "1234.56",
  code: "AC-001",
  price: "299",
  quantity: "1mg",
};

const COA_DATA = {
  title: "Certificate of Analysis",
  content: "Purity: >98%, HPLC, MS verified.",
};

const THIRD_PARTY_DATA = {
  title: "3rd Party Verification",
  content: "Tested by BioLab Inc. Lot #2026-01.",
};
// ------------------------------------------------------

const HeroSection = forwardRef<HTMLElement>((_, ref) => {
  return (
    <section ref={ref} className="min-h-screen flex items-center px-6 md:px-16">
      <div className="w-full max-w-7xl mx-auto grid lg:grid-cols-2 gap-12 lg:gap-24 items-center py-32">
        <motion.div
          initial={{ opacity: 0, y: 60 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.2, delay: 0.5, ease: [0.16, 1, 0.3, 1] }}
          className="flex flex-col gap-8"
        >
          <Badge>
            <span className="relative w-2 h-2 bg-accent-orange rounded-full">
              <span className="absolute inset-0 bg-accent-orange rounded-full animate-ping-slow" />
            </span>
            Research Grade Peptide
          </Badge>

          <div>
            <h1 className="text-5xl md:text-6xl lg:text-7xl xl:text-8xl font-black leading-[0.95] tracking-tighter bg-gradient-to-br from-white via-white to-accent-orange bg-clip-text text-transparent">
              {PRODUCT_INFO.name}
            </h1>
            <p className="font-mono text-sm text-text-muted tracking-wider mt-2">
              {PRODUCT_INFO.formula} · MW: {PRODUCT_INFO.molecularWeight} ·{" "}
              {PRODUCT_INFO.code}
            </p>
          </div>

          <p className="text-base md:text-lg text-text-secondary leading-relaxed max-w-lg">
            A revolutionary{" "}
            <strong className="text-white font-semibold">
              synthetic peptidomimetic
            </strong>{" "}
            designed to target and ablate blood vessels feeding white adipose
            tissue. Engineered for{" "}
            <strong className="text-white font-semibold">
              precision metabolic research
            </strong>
            .
          </p>

          <div className="flex items-end gap-6 py-8 border-y border-border">
            <div className="text-5xl md:text-6xl font-black tracking-tight">
              <span className="text-2xl md:text-3xl text-accent-red font-bold">
                $
              </span>
              <span className="bg-gradient-to-b from-white to-gray-300 bg-clip-text text-transparent">
                {PRODUCT_INFO.price}
              </span>
            </div>
            <div className="pb-2">
              <p className="text-text-muted text-sm">
                per {PRODUCT_INFO.quantity} vial
              </p>
              <p className="text-green-500 text-xs flex items-center gap-2 mt-1">
                <span className="w-1.5 h-1.5 bg-green-500 rounded-full" />
                In Stock — Ships 24h
              </p>
            </div>
          </div>

          <div className="flex flex-wrap gap-4 mt-2">
            <Button variant="primary" className="interactive">
              <span>Place Order</span>
              <ArrowRight className="w-5 h-5" />
            </Button>
            <Button variant="secondary" className="interactive">
              <FileText className="w-5 h-5" />
              View COA
            </Button>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 60, x: 40 }}
          animate={{ opacity: 1, y: 0, x: 0 }}
          transition={{ duration: 1.2, delay: 0.8, ease: [0.16, 1, 0.3, 1] }}
        >
          <Card>
            <div className="flex justify-between items-center mb-6">
              <span className="text-xs font-bold uppercase tracking-widest text-text-secondary">
                Molecular Structure
              </span>
              <span className="font-mono text-xs bg-green-500/10 text-green-500 px-4 py-1.5 rounded-full border border-green-500/30 flex items-center gap-2">
                <span>✓</span> Verified
              </span>
            </div>

            <MoleculeViewer />

            <div className="mt-6 space-y-0">
              <ExpandableSection data={COA_DATA} />
              <ExpandableSection data={THIRD_PARTY_DATA} />
            </div>
          </Card>
        </motion.div>
      </div>
    </section>
  );
});

HeroSection.displayName = "HeroSection";

export default HeroSection;
