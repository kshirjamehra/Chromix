"use client";

import { motion, Variants } from "framer-motion";
import { ArrowRight, Wand2, Layers, Download, Palette } from "lucide-react";
import Link from "next/link";

// Animation variants for staggered revealing
const fadeInUp: Variants = {
  hidden: { opacity: 0, y: 40 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: "easeOut" } }
};

const staggerContainer: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.2
    }
  }
};

export default function Home() {
  return (
    <div className="min-h-screen bg-[#050505] text-white overflow-x-hidden relative selection:bg-purple-500/30">

      {/* 1. BACKGROUND GLOW EFFECTS (The "Vibe") */}
      <div className="fixed inset-0 pointer-events-none">
        {/* Top center purple glow */}
        <div className="absolute top-[-10%] left-1/2 -translate-x-1/2 w-[800px] h-[600px] bg-purple-600/20 blur-[120px] rounded-full mix-blend-screen" />
        {/* Bottom right blue glow */}
        <div className="absolute bottom-[-10%] right-[-5%] w-[600px] h-[500px] bg-blue-600/10 blur-[100px] rounded-full mix-blend-screen" />
        {/* Noise overlay */}
        <div className="absolute inset-0 opacity-[0.04] z-50 bg-[url('https://grainy-gradients.vercel.app/noise.svg')]" />
      </div>

      <main className="relative z-10 flex flex-col items-center justify-center px-6 pt-32 pb-20">

        {/* 2. HERO SECTION */}
        <motion.div
          initial="hidden"
          animate="visible"
          variants={staggerContainer}
          className="text-center max-w-4xl mx-auto"
        >
          {/* Badge */}
          <motion.div variants={fadeInUp} className="flex justify-center mb-6">
            <span className="px-4 py-1.5 rounded-full border border-white/10 bg-white/5 backdrop-blur-md text-xs font-medium text-purple-300 tracking-wider uppercase shadow-xl">
              v1.0 Now Live
            </span>
          </motion.div>

          {/* Main Title */}
          <motion.h1
            variants={fadeInUp}
            className="text-6xl md:text-8xl font-bold tracking-tight mb-6 bg-clip-text text-transparent bg-gradient-to-b from-white to-white/60"
          >
            Color is the new <br />
            <span className="bg-clip-text text-transparent bg-gradient-to-r from-purple-400 via-pink-400 to-blue-400">
              First Impression.
            </span>
          </motion.h1>

          {/* Subtitle */}
          <motion.p
            variants={fadeInUp}
            className="text-lg md:text-xl text-gray-400 mb-10 max-w-2xl mx-auto leading-relaxed"
          >
            Stop guessing hex codes. Generate, visualize, and export
            brand-ready color palettes in seconds with AI.
          </motion.p>

          {/* CTA Buttons */}
          <motion.div variants={fadeInUp} className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link href="/generator">
              <button className="group relative px-8 py-4 bg-white text-black rounded-full font-bold text-lg transition-all hover:scale-105 hover:shadow-[0_0_40px_-10px_rgba(255,255,255,0.3)] flex items-center gap-2">
                Start Creating
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </button>
            </Link>
            <button className="px-8 py-4 rounded-full font-medium text-gray-300 hover:text-white border border-white/10 hover:bg-white/5 transition-all backdrop-blur-sm">
              View Examples
            </button>
          </motion.div>
        </motion.div>


        {/* 3. VISUAL HOOK (Floating 3D Palette Card) */}
        <motion.div
          initial={{ opacity: 0, y: 40, rotateX: 20 }}
          animate={{ opacity: 1, y: 0, rotateX: 0 }}
          transition={{ delay: 0.6, duration: 1 }}
          className="mt-24 w-full max-w-5xl perspective-1000"
        >
          <div className="relative group">
            {/* The Glow behind the card */}
            <div className="absolute -inset-1 bg-gradient-to-r from-purple-600 to-blue-600 rounded-2xl blur opacity-20 group-hover:opacity-40 transition duration-1000"></div>

            {/* The Mockup Card */}
            <div className="relative bg-[#0A0A0A] border border-white/10 rounded-2xl overflow-hidden shadow-2xl p-4 md:p-8 flex flex-col md:flex-row gap-4 transform transition-transform duration-500 hover:scale-[1.01]">

              {/* Fake Sidebar */}
              <div className="w-full md:w-64 space-y-4">
                <div className="h-32 rounded-xl bg-white/5 animate-pulse border border-white/5" />
                <div className="h-8 rounded-lg bg-white/5 w-3/4" />
                <div className="h-8 rounded-lg bg-white/5 w-1/2" />
              </div>

              {/* Fake Palette Display */}
              <div className="flex-1 h-64 md:h-96 flex rounded-xl overflow-hidden">
                <div className="flex-1 bg-[#1a1a1a] hover:bg-[#FF5733] transition-colors duration-500 flex items-end p-4"><span className="opacity-0 hover:opacity-100 font-mono text-xs">#FF5733</span></div>
                <div className="flex-1 bg-[#222] hover:bg-[#33FF57] transition-colors duration-500 flex items-end p-4"><span className="opacity-0 hover:opacity-100 font-mono text-xs">#33FF57</span></div>
                <div className="flex-1 bg-[#2a2a2a] hover:bg-[#3357FF] transition-colors duration-500 flex items-end p-4"><span className="opacity-0 hover:opacity-100 font-mono text-xs">#3357FF</span></div>
                <div className="flex-1 bg-[#333] hover:bg-[#F333FF] transition-colors duration-500 flex items-end p-4"><span className="opacity-0 hover:opacity-100 font-mono text-xs">#F333FF</span></div>
              </div>

            </div>
          </div>
        </motion.div>


        {/* 4. FEATURE GRID (Glass Cards) */}
        <div className="mt-32 grid grid-cols-1 md:grid-cols-3 gap-6 max-w-6xl w-full px-4">
          <FeatureCard
            icon={<Wand2 className="text-purple-400" />}
            title="AI Generation"
            desc="Input a mood or keyword, and watch our engine dream up the perfect combination."
          />
          <FeatureCard
            icon={<Layers className="text-pink-400" />}
            title="Smart Contrast"
            desc="Automatically checks accessibility scores so your design is readable for everyone."
          />
          <FeatureCard
            icon={<Download className="text-blue-400" />}
            title="Instant Export"
            desc="Copy CSS, Tailwind classes, or download a PNG reference card in one click."
          />
        </div>

      </main>
    </div>
  );
}

// Sub-component for clean code
function FeatureCard({ icon, title, desc }: { icon: React.ReactNode, title: string, desc: string }) {
  return (
    <div className="group p-8 rounded-3xl bg-white/5 border border-white/10 hover:bg-white/10 transition-colors backdrop-blur-sm">
      <div className="w-12 h-12 rounded-2xl bg-white/5 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform border border-white/5">
        {icon}
      </div>
      <h3 className="text-xl font-bold mb-3 text-white">{title}</h3>
      <p className="text-gray-400 leading-relaxed text-sm">
        {desc}
      </p>
    </div>
  );
}
