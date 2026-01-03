"use client";

import { useState, useEffect } from "react";
import { generatePalettes, GeneratedPalette } from "@/app/actions/generate-palette";
import { Loader2, Sparkles, Wand2 } from "lucide-react";
import { PaletteCard } from "./PaletteCard";
import { motion, AnimatePresence } from "framer-motion";
import { PaletteCategory } from "@/types";
import { usePaletteStore } from "@/store/paletteStore";

// Mock data for "Live Preview" changes
const MOCK_COLORS = [
    ["#FF5733", "#C70039", "#900C3F", "#581845", "#FFC300"],
    ["#DAF7A6", "#FFC300", "#FF5733", "#C70039", "#900C3F"],
    ["#2C3E50", "#E74C3C", "#ECF0F1", "#3498DB", "#2980B9"],
    ["#00b4d8", "#0077b6", "#03045e", "#90e0ef", "#caf0f8"],
    ["#2a9d8f", "#e9c46a", "#f4a261", "#e76f51", "#264653"],
];

export function GeneratorForm() {
    const [mood, setMood] = useState("");
    const [keywords, setKeywords] = useState("");
    const [isGenerating, setIsGenerating] = useState(false);
    const [generatedPalette, setGeneratedPalette] = useState<GeneratedPalette | null>(null);

    const handleGenerate = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!mood) return;

        setIsGenerating(true);
        setGeneratedPalette(null); // Clear previous

        // Simulation delay for "perfect loading animation"
        setTimeout(() => {
            const randomColors = MOCK_COLORS[Math.floor(Math.random() * MOCK_COLORS.length)];
            const newPalette = {
                name: `${mood} Magic`,
                colors: randomColors,
                description: `A ${mood.toLowerCase()} inspired palette.`,
                category: "Generated" as PaletteCategory,
            };
            setGeneratedPalette(newPalette);

            // Push to global store so Editor picks it up
            usePaletteStore.getState().setPalette(randomColors);

            setIsGenerating(false);
        }, 1000); // 1 second delay
    };

    const moods = [
        "Energetic",
        "Calm",
        "Romantic",
        "Melancholic",
        "Futuristic",
        "Vintage",
        "Professional",
    ];

    return (
        <div className="w-full max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 items-start">
            {/* Left Side: Controls */}
            <div className="glass rounded-3xl p-8">
                <h2 className="text-2xl font-bold mb-6 flex items-center gap-2">
                    <Wand2 className="text-purple-400" />
                    Configuration
                </h2>
                <form onSubmit={handleGenerate} className="space-y-8">
                    <div>
                        <label className="block text-sm font-medium mb-3 text-muted-foreground">
                            Select a Mood
                        </label>
                        <div className="flex flex-wrap gap-2">
                            {moods.map((m) => (
                                <button
                                    type="button"
                                    key={m}
                                    onClick={() => setMood(m)}
                                    className={`px-4 py-2 rounded-full text-sm font-medium transition-all ${mood === m
                                        ? "bg-foreground text-background scale-105 shadow-md"
                                        : "bg-white/5 hover:bg-white/10 text-muted-foreground"
                                        }`}
                                >
                                    {m}
                                </button>
                            ))}
                        </div>
                    </div>

                    <div>
                        <label className="block text-sm font-medium mb-3 text-muted-foreground">
                            Keywords (Optional)
                        </label>
                        <input
                            type="text"
                            value={keywords}
                            onChange={(e) => setKeywords(e.target.value)}
                            placeholder="e.g., sunset, cyberpunk, forest..."
                            className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-purple-500/50 transition-all placeholder:text-muted-foreground/50"
                        />
                    </div>

                    <button
                        type="submit"
                        disabled={!mood || isGenerating}
                        className="w-full bg-gradient-to-r from-purple-500 to-blue-600 text-white py-4 rounded-xl font-bold text-lg hover:opacity-90 hover:scale-[1.02] transition-all disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:scale-100 shadow-lg shadow-purple-500/20 flex items-center justify-center gap-2"
                    >
                        {isGenerating ? (
                            <>
                                <Loader2 className="animate-spin" />
                                Dreaming Colors...
                            </>
                        ) : (
                            <>
                                <Sparkles />
                                Generate Palette
                            </>
                        )}
                    </button>
                </form>
            </div>

            {/* Right Side: Live Preview */}
            <div className="relative min-h-[400px] flex items-center justify-center p-8 rounded-3xl border border-white/10 bg-black/20 overflow-hidden">
                {/* Abstract Background Elements */}
                {!generatedPalette && !isGenerating && (
                    <div className="absolute inset-0 flex flex-col items-center justify-center text-muted-foreground/30 pointer-events-none">
                        <PaletteCard
                            palette={{
                                id: "preview-placeholder",
                                name: "Preview",
                                colors: ["#333", "#444", "#555", "#666", "#777"],
                                category: "Futuristic",
                                tags: [],
                                likes: 0,
                                createdAt: "",
                            }}
                        />
                        <p className="mt-4 text-sm font-medium">Your palette will appear here</p>
                    </div>
                )}

                <AnimatePresence mode="wait">
                    {isGenerating ? (
                        <motion.div
                            key="loader"
                            initial={{ opacity: 0, scale: 0.8 }}
                            animate={{ opacity: 1, scale: 1 }}
                            exit={{ opacity: 0, scale: 0.8 }}
                            className="flex flex-col items-center gap-4"
                        >
                            <div className="relative w-24 h-24">
                                <div className="absolute inset-0 rounded-full border-t-4 border-purple-500 animate-spin"></div>
                                <div className="absolute inset-2 rounded-full border-r-4 border-blue-500 animate-spin animation-delay-200"></div>
                                <div className="absolute inset-4 rounded-full border-b-4 border-pink-500 animate-spin animation-delay-400"></div>
                            </div>
                            <p className="text-lg font-medium animate-pulse bg-clip-text text-transparent bg-gradient-to-r from-purple-400 to-pink-600">
                                AI is mixing colors...
                            </p>
                        </motion.div>
                    ) : generatedPalette ? (
                        <motion.div
                            key="result"
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ type: "spring", stiffness: 200, damping: 20 }}
                            className="w-full max-w-md"
                        >
                            <h3 className="text-center text-xl font-bold mb-6 text-white/90">
                                {generatedPalette.name}
                            </h3>
                            <PaletteCard
                                palette={{
                                    id: "generated-preview",
                                    ...generatedPalette,
                                    tags: [mood, "Generated"],
                                    likes: 0,
                                    createdAt: new Date().toISOString(),
                                }}
                            />
                            <p className="text-center text-sm text-muted-foreground mt-6 italic">
                                &quot;{generatedPalette.description}&quot;
                            </p>
                        </motion.div>
                    ) : null}
                </AnimatePresence>
            </div>
        </div>
    );
}
