"use client";

import { motion } from "framer-motion";
import { Heart, TrendingUp, Filter } from "lucide-react";
import { useState } from "react";

// --- Mock Data: 12 Pre-made palettes ---
const MOCK_EXPLORE = Array.from({ length: 12 }).map((_, i) => ({
    id: i,
    title: ["Sunset Vibes", "Neon Tokyo", "Matcha Latte", "Deep Space", "Corporate Clean", "Soft Pastel"][i % 6],
    likes: Math.floor(Math.random() * 500) + 50,
    colors: [
        '#' + Math.floor(Math.random() * 16777215).toString(16).padStart(6, '0'),
        '#' + Math.floor(Math.random() * 16777215).toString(16).padStart(6, '0'),
        '#' + Math.floor(Math.random() * 16777215).toString(16).padStart(6, '0'),
        '#' + Math.floor(Math.random() * 16777215).toString(16).padStart(6, '0'),
        '#' + Math.floor(Math.random() * 16777215).toString(16).padStart(6, '0'),
    ]
}));

export default function ExplorePage() {
    const [liked, setLiked] = useState<number[]>([]);

    const toggleLike = (id: number) => {
        setLiked(prev => prev.includes(id) ? prev.filter(x => x !== id) : [...prev, id]);
    };

    return (
        <div className="min-h-screen bg-[#050505] text-white p-6 md:p-10">

            {/* Header with Filters */}
            <div className="flex flex-col md:flex-row md:items-center justify-between mb-10 gap-4">
                <div>
                    <h1 className="text-3xl font-bold flex items-center gap-2">
                        <TrendingUp className="text-purple-500" /> Trending Palettes
                    </h1>
                    <p className="text-gray-400 text-sm mt-1">Curated by the community this week.</p>
                </div>

                <div className="flex items-center gap-3">
                    <button className="px-4 py-2 bg-white/5 border border-white/10 rounded-lg text-sm hover:bg-white/10 transition flex items-center gap-2">
                        <Filter className="w-4 h-4" /> Filter
                    </button>
                    <div className="h-8 w-px bg-white/10"></div>
                    <span className="text-xs text-gray-500 font-mono">1,240 Palettes</span>
                </div>
            </div>

            {/* Masonry Grid */}
            <div className="columns-1 md:columns-2 lg:columns-3 xl:columns-4 gap-6 space-y-6">
                {MOCK_EXPLORE.map((item, i) => (
                    <motion.div
                        key={item.id}
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: i * 0.05 }}
                        className="break-inside-avoid group relative bg-[#111] border border-white/5 rounded-2xl overflow-hidden hover:border-white/20 transition-all duration-300 hover:-translate-y-1"
                    >
                        {/* Palette Preview */}
                        <div className="h-48 flex w-full">
                            {item.colors.map((c, idx) => (
                                <div key={idx} style={{ backgroundColor: c }} className="flex-1 h-full first:pl-2 last:pr-2 group-hover:first:pl-0 group-hover:last:pr-0 transition-all duration-500" />
                            ))}
                        </div>

                        {/* Meta Data */}
                        <div className="p-4 flex items-center justify-between">
                            <div>
                                <h3 className="font-medium text-white">{item.title}</h3>
                                <p className="text-xs text-gray-500 mt-0.5 font-mono">5 Colors</p>
                            </div>
                            <button
                                onClick={() => toggleLike(item.id)}
                                className={`p-2 rounded-full transition-colors ${liked.includes(item.id) ? 'text-red-500 bg-red-500/10' : 'text-gray-400 hover:bg-white/10'}`}
                            >
                                <Heart className={`w-5 h-5 ${liked.includes(item.id) ? 'fill-current' : ''}`} />
                            </button>
                        </div>

                        {/* Hover Overlay */}
                        <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none flex items-center justify-center">
                            <span className="px-4 py-2 bg-white text-black font-bold rounded-full text-sm transform translate-y-4 group-hover:translate-y-0 transition-transform duration-300">
                                View Palette
                            </span>
                        </div>
                    </motion.div>
                ))}
            </div>

        </div>
    );
}
