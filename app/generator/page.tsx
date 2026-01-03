"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
    Lock,
    Unlock,
    RefreshCw,
    Copy,
    Wand2,
    Sparkles,
    Share2
} from "lucide-react";
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";
import ExportModal from "@/components/ExportModal";

// --- Utility Helper ---
function cn(...inputs: ClassValue[]) {
    return twMerge(clsx(inputs));
}

// --- Mock Data & Logic ---
const MOODS = [
    "Luxury", "Retro", "Cyberpunk", "Pastel",
    "Earthy", "Neon", "Oceanic", "Sunset"
];

// Helper to generate a random hex color
const generateRandomHex = () => {
    const chars = "0123456789ABCDEF";
    let color = "#";
    for (let i = 0; i < 6; i++) {
        color += chars[Math.floor(Math.random() * 16)];
    }
    return color;
};

// --- Main Component ---
export default function GeneratorPage() {
    const [isGenerating, setIsGenerating] = useState(false);
    const [isExportOpen, setIsExportOpen] = useState(false);
    const [selectedMood, setSelectedMood] = useState("Luxury");

    // State for our 5 colors
    const [palette, setPalette] = useState([
        { hex: "#0F172A", locked: false },
        { hex: "#334155", locked: false },
        { hex: "#475569", locked: false },
        { hex: "#64748B", locked: false },
        { hex: "#94A3B8", locked: false },
    ]);

    const handleGenerate = () => {
        setIsGenerating(true);

        // Simulate AI "Thinking" time (800ms)
        setTimeout(() => {
            setPalette((prev) =>
                prev.map((color) => {
                    if (color.locked) return color; // Keep locked colors
                    return { ...color, hex: generateRandomHex() };
                })
            );
            setIsGenerating(false);
        }, 800);
    };

    // Initial load generation
    useEffect(() => {
        const timer = setTimeout(() => {
            handleGenerate();
        }, 0);
        return () => clearTimeout(timer);
    }, []);

    const toggleLock = (index: number) => {
        setPalette((prev) => {
            const newPalette = [...prev];
            newPalette[index].locked = !newPalette[index].locked;
            return newPalette;
        });
    };

    const copyToClipboard = (hex: string) => {
        navigator.clipboard.writeText(hex);
        // In a real app, trigger a toast notification here
    };

    return (
        <div className="flex h-screen w-full bg-[#050505] text-white overflow-hidden relative">

            {/* Background Noise Texture (Optional if not in layout) */}
            <div className="absolute inset-0 opacity-[0.03] pointer-events-none z-0"
                style={{ backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.65' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)'/%3E%3C/svg%3E")` }}
            />

            {/* --- LEFT SIDEBAR: CONTROLS --- */}
            <aside className="w-80 flex-shrink-0 border-r border-white/10 bg-black/40 backdrop-blur-xl z-10 flex flex-col">
                <div className="p-6 border-b border-white/10">
                    <h1 className="text-xl font-bold bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent flex items-center gap-2">
                        <Sparkles className="w-5 h-5 text-purple-400" />
                        Chromix AI
                    </h1>
                </div>

                <div className="p-6 flex-1 overflow-y-auto space-y-8">
                    {/* Mood Selector */}
                    <div>
                        <label className="text-xs font-semibold text-gray-400 uppercase tracking-wider mb-3 block">
                            Select Mood
                        </label>
                        <div className="flex flex-wrap gap-2">
                            {MOODS.map((mood) => (
                                <button
                                    key={mood}
                                    onClick={() => setSelectedMood(mood)}
                                    className={cn(
                                        "px-3 py-1.5 text-sm rounded-full transition-all duration-200 border",
                                        selectedMood === mood
                                            ? "bg-white text-black border-white shadow-[0_0_15px_rgba(255,255,255,0.3)]"
                                            : "bg-transparent text-gray-400 border-white/10 hover:border-white/30 hover:text-white"
                                    )}
                                >
                                    {mood}
                                </button>
                            ))}
                        </div>
                    </div>

                    {/* Advanced / Description Input */}
                    <div>
                        <label className="text-xs font-semibold text-gray-400 uppercase tracking-wider mb-3 block">
                            Description (Optional)
                        </label>
                        <textarea
                            className="w-full bg-white/5 border border-white/10 rounded-lg p-3 text-sm text-gray-200 focus:outline-none focus:ring-1 focus:ring-purple-500/50 resize-none h-24 placeholder:text-gray-600"
                            placeholder="e.g. A futuristic tech startup based in Tokyo..."
                        />
                    </div>
                </div>

                {/* Generate Button Area */}
                <div className="p-6 border-t border-white/10 bg-black/20">
                    <button
                        onClick={handleGenerate}
                        disabled={isGenerating}
                        className="group relative w-full flex items-center justify-center gap-2 bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-500 hover:to-blue-500 text-white font-medium py-4 rounded-xl transition-all duration-300 shadow-[0_0_20px_rgba(168,85,247,0.3)] hover:shadow-[0_0_30px_rgba(168,85,247,0.5)] disabled:opacity-70 disabled:cursor-not-allowed"
                    >
                        {isGenerating ? (
                            <RefreshCw className="w-5 h-5 animate-spin" />
                        ) : (
                            <Wand2 className="w-5 h-5 group-hover:scale-110 transition-transform" />
                        )}
                        {isGenerating ? "Dreaming..." : "Generate Palette"}
                    </button>
                </div>
            </aside>

            {/* --- MAIN STAGE: COLOR DISPLAY --- */}
            <main className="flex-1 flex flex-col h-full relative z-0 bg-[#050505] p-6 lg:p-10">

                {/* Top Header (Floating above) */}
                <header className="flex items-center justify-between mb-8">
                    <div>
                        <h2 className="text-2xl font-bold text-white">Generator</h2>
                        <p className="text-gray-400 text-sm">Create perfect consistency.</p>
                    </div>
                    <div className="flex items-center gap-3">
                        <button className="p-2.5 text-gray-400 hover:text-white hover:bg-white/10 rounded-xl transition-colors border border-transparent hover:border-white/10">
                            <Share2 className="w-5 h-5" />
                        </button>
                        <button
                            onClick={() => setIsExportOpen(true)}
                            className="px-6 py-2.5 bg-white text-black hover:bg-gray-200 text-sm font-bold rounded-xl transition-colors shadow-[0_0_20px_rgba(255,255,255,0.2)]"
                        >
                            Export Palette
                        </button>
                    </div>
                </header>

                {/* The Palette Card (Floating & Rounded) */}
                <div className="flex-1 w-full max-w-[1600px] mx-auto min-h-0">
                    <div className="w-full h-full rounded-3xl overflow-hidden shadow-[0_20px_60px_-15px_rgba(0,0,0,0.5)] border border-white/5 flex ring-1 ring-white/10">
                        <AnimatePresence mode="wait">
                            {palette.map((color, index) => (
                                <motion.div
                                    key={`${index}-${color.hex}`}
                                    initial={{ opacity: 0, scaleY: 0.9 }}
                                    animate={{ opacity: 1, scaleY: 1 }}
                                    transition={{ duration: 0.4, delay: index * 0.05, ease: "backOut" }}
                                    className="group relative flex-1 h-full flex flex-col justify-end items-center pb-12 transition-[flex] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] hover:flex-[1.8]"
                                    style={{ backgroundColor: color.hex }}
                                >

                                    {/* Floating Action Pill (Visible on Hover) */}
                                    <div className="flex flex-col items-center gap-3 opacity-0 group-hover:opacity-100 transition-all duration-300 translate-y-8 group-hover:translate-y-0">

                                        {/* Controls */}
                                        <div className="flex items-center gap-2 p-1.5 rounded-full bg-black/10 backdrop-blur-md border border-white/10 shadow-lg">
                                            <button
                                                onClick={() => toggleLock(index)}
                                                className="p-2.5 rounded-full hover:bg-white/20 text-white transition-all active:scale-90"
                                            >
                                                {color.locked ? <Lock className="w-4 h-4 fill-white" /> : <Unlock className="w-4 h-4" />}
                                            </button>
                                            <div className="w-px h-4 bg-white/20"></div>
                                            <button
                                                onClick={() => copyToClipboard(color.hex)}
                                                className="p-2.5 rounded-full hover:bg-white/20 text-white transition-all active:scale-90"
                                            >
                                                <Copy className="w-4 h-4" />
                                            </button>
                                        </div>

                                        {/* Text Data */}
                                        <div className="text-center">
                                            <div
                                                onClick={() => copyToClipboard(color.hex)}
                                                className="cursor-pointer text-xl font-bold text-white/90 tracking-widest uppercase font-mono hover:scale-105 transition-transform drop-shadow-sm"
                                            >
                                                {color.hex}
                                            </div>
                                            <span className="text-xs font-medium text-white/50 uppercase tracking-wider mt-1 block">
                                                {color.locked ? "Locked" : "Generated"}
                                            </span>
                                        </div>

                                    </div>
                                </motion.div>
                            ))}
                        </AnimatePresence>
                    </div>
                </div>

                {/* Optional: History / Recommendations Strip could go here later */}
                <div className="h-12"></div>
            </main>

            <ExportModal
                isOpen={isExportOpen}
                onClose={() => setIsExportOpen(false)}
                colors={palette.map(c => c.hex)}
            />
        </div>
    );
}
