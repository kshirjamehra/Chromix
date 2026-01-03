"use client";

import { Palette } from "@/types";
import { Copy, Heart, Share2 } from "lucide-react";
import { useState } from "react";
import { motion } from "framer-motion";

interface PaletteCardProps {
    palette: Palette;
}

export function PaletteCard({ palette }: PaletteCardProps) {
    const [copiedColor, setCopiedColor] = useState<string | null>(null);

    const copyToClipboard = (color: string) => {
        navigator.clipboard.writeText(color);
        setCopiedColor(color);
        setTimeout(() => setCopiedColor(null), 1500);
    };

    return (
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            whileHover={{ y: -5 }}
            className="glass-card rounded-2xl overflow-hidden group"
        >
            {/* Color Strips */}
            <div className="h-40 flex w-full cursor-pointer">
                {palette.colors.map((color, index) => (
                    <div
                        key={index}
                        className="h-full flex-1 relative group/color"
                        style={{ backgroundColor: color }}
                        onClick={() => copyToClipboard(color)}
                    >
                        <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover/color:opacity-100 transition-opacity bg-black/10 backdrop-blur-[2px]">
                            <span className="text-white text-xs font-mono font-bold uppercase tracking-wider">
                                {copiedColor === color ? "Copied!" : color}
                            </span>
                        </div>
                    </div>
                ))}
            </div>

            {/* Info */}
            <div className="p-4">
                <div className="flex items-center justify-between mb-2">
                    <h3 className="font-semibold text-lg">{palette.name}</h3>
                    <span className="text-xs px-2 py-1 rounded-full bg-white/10 text-muted-foreground border border-white/10">
                        {palette.category}
                    </span>
                </div>

                <div className="flex items-center justify-between text-muted-foreground">
                    <div className="flex gap-2">
                        <button className="hover:text-pink-500 transition-colors flex items-center gap-1 text-sm">
                            <Heart size={16} />
                            <span>{palette.likes}</span>
                        </button>
                        <button className="hover:text-blue-500 transition-colors">
                            <Share2 size={16} />
                        </button>
                    </div>
                    <button
                        className="text-xs uppercase hover:text-foreground transition-colors flex items-center gap-1"
                        onClick={() => copyToClipboard(palette.colors.join(", "))}
                    >
                        <Copy size={14} />
                        Copy All
                    </button>
                </div>
            </div>
        </motion.div>
    );
}
