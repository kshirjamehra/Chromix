"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Sparkles, ArrowRight, Copy, Wand2 } from "lucide-react";

// --- Mock Logic for "AI" ---
const generateBrandColors = () => {
    const randomHex = () => '#' + Math.floor(Math.random() * 16777215).toString(16).padStart(6, '0').toUpperCase();
    return [
        { role: "Primary", hex: randomHex(), desc: "Main brand identity" },
        { role: "Secondary", hex: randomHex(), desc: "Supporting backgrounds" },
        { role: "Surface", hex: randomHex(), desc: "UI cards & panels" },
        { role: "Accent", hex: randomHex(), desc: "Buttons & CTAs" },
        { role: "Text", hex: "#FFFFFF", desc: "Readable typography" },
    ];
};

export default function BrandAIPage() {
    const [prompt, setPrompt] = useState("");
    const [isAnalyzing, setIsAnalyzing] = useState(false);
    const [result, setResult] = useState<null | ReturnType<typeof generateBrandColors>>(null);

    const handleAnalyze = () => {
        if (!prompt) return;
        setIsAnalyzing(true);
        setResult(null);

        // Simulate AI thinking time
        setTimeout(() => {
            setResult(generateBrandColors());
            setIsAnalyzing(false);
        }, 1500);
    };

    const copyToClipboard = (text: string) => {
        navigator.clipboard.writeText(text);
    };

    return (
        <div className="min-h-screen bg-[#050505] text-white p-6 md:p-12 flex flex-col items-center">

            {/* Background Noise/Glow */}
            <div className="fixed inset-0 pointer-events-none overflow-hidden">
                <div className="absolute top-[-10%] left-1/2 -translate-x-1/2 w-[600px] h-[500px] bg-purple-600/10 blur-[120px] rounded-full" />
            </div>

            {/* Header */}
            <div className="max-w-2xl text-center mb-12 relative z-10">
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-purple-500/10 border border-purple-500/20 text-purple-300 text-xs font-medium mb-6">
                    <Sparkles className="w-3 h-3" />
                    <span>Brand Intelligence Engine</span>
                </div>
                <h1 className="text-4xl md:text-5xl font-bold mb-6 bg-clip-text text-transparent bg-gradient-to-b from-white to-white/60">
                    Describe your vision.
                </h1>
                <p className="text-gray-400 text-lg">
                    Tell us about your values, audience, and vibe. Chromix will construct a complete identity system for you.
                </p>
            </div>

            {/* Input Section */}
            <div className="w-full max-w-2xl relative mb-20 z-10">
                <div className="relative group">
                    {/* Glowing border effect */}
                    <div className="absolute -inset-0.5 bg-gradient-to-r from-purple-600 to-blue-600 rounded-2xl blur opacity-20 group-hover:opacity-40 transition duration-500"></div>

                    <div className="relative bg-[#0A0A0A] rounded-2xl border border-white/10 overflow-hidden">
                        <textarea
                            value={prompt}
                            onChange={(e) => setPrompt(e.target.value)}
                            placeholder="e.g. A high-end sushi restaurant in Tokyo. Minimalist, dark, moody, using natural materials like stone and wood..."
                            className="w-full h-40 bg-transparent p-6 text-lg text-white placeholder:text-gray-600 focus:outline-none resize-none"
                        />
                        <div className="bg-[#0A0A0A] p-4 flex justify-end border-t border-white/5">
                            <button
                                onClick={handleAnalyze}
                                disabled={!prompt || isAnalyzing}
                                className="px-6 py-3 bg-white text-black font-bold rounded-xl hover:bg-gray-200 transition-all disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-2 shadow-[0_0_20px_rgba(255,255,255,0.1)]"
                            >
                                {isAnalyzing ? (
                                    <>
                                        <Wand2 className="w-4 h-4 animate-spin" /> Analyzing...
                                    </>
                                ) : (
                                    <>
                                        Generate Brand Kit <ArrowRight className="w-4 h-4" />
                                    </>
                                )}
                            </button>
                        </div>
                    </div>
                </div>
            </div>

            {/* Results Display */}
            {result && (
                <motion.div
                    initial={{ opacity: 0, y: 40 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="w-full max-w-6xl relative z-10"
                >
                    <div className="flex items-center gap-4 mb-8">
                        <h2 className="text-2xl font-bold">Generated Identity</h2>
                        <div className="h-px bg-white/10 flex-1"></div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-5 gap-4">
                        {result.map((color, i) => (
                            <motion.div
                                key={i}
                                initial={{ opacity: 0, scale: 0.9 }}
                                animate={{ opacity: 1, scale: 1 }}
                                transition={{ delay: i * 0.1 }}
                                className="group relative h-96 rounded-2xl overflow-hidden border border-white/5 flex flex-col shadow-2xl"
                            >
                                {/* Color Block */}
                                <div
                                    className="flex-1 w-full transition-transform duration-700 group-hover:scale-105"
                                    style={{ backgroundColor: color.hex }}
                                />

                                {/* Info Card */}
                                <div className="bg-[#111]/90 backdrop-blur-md p-5 border-t border-white/5 absolute bottom-0 w-full translate-y-2 group-hover:translate-y-0 transition-transform duration-300">
                                    <span className="text-[10px] font-bold text-gray-400 uppercase tracking-widest block mb-2">
                                        {color.role}
                                    </span>

                                    <div className="flex items-center justify-between mb-2">
                                        <span className="font-mono text-xl font-bold tracking-tight">{color.hex}</span>
                                        <button
                                            onClick={() => copyToClipboard(color.hex)}
                                            className="p-2 hover:bg-white/10 rounded-lg transition-colors text-white"
                                            title="Copy Hex"
                                        >
                                            <Copy className="w-4 h-4" />
                                        </button>
                                    </div>

                                    <p className="text-xs text-gray-500 leading-relaxed">
                                        {color.desc}
                                    </p>
                                </div>
                            </motion.div>
                        ))}
                    </div>
                </motion.div>
            )}
        </div>
    );
}
