"use client";

import { useEffect } from "react";
import { Lock, Unlock, Copy, RefreshCw } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { useToast } from "@/components/ui/toast";
import { usePaletteStore } from "@/store/paletteStore";

export function Playground() {
    const { currentPalette, setPalette, toggleLock } = usePaletteStore();
    const { showToast } = useToast();

    const handleCopy = (color: string) => {
        navigator.clipboard.writeText(color);
        showToast(`Copied ${color}!`);
    };

    const generateNewColors = () => {
        // Generate new colors for unlocked slots
        const newColors = currentPalette.map((c) => {
            if (c.locked) return c.hex;
            return "#" + Math.floor(Math.random() * 16777215).toString(16).padStart(6, '0');
        });
        setPalette(newColors);
    };

    // Hydrate or ensure some initial state if empty (optional)
    useEffect(() => {
        if (currentPalette.length === 0) {
            generateNewColors();
        }
    }, []); // eslint-disable-line react-hooks/exhaustive-deps

    return (
        <div className="w-full h-[600px] flex flex-col rounded-3xl overflow-hidden shadow-2xl relative group">
            <div className="flex-1 flex w-full">
                {currentPalette.map((colorObj, index) => (
                    <div
                        key={index}
                        className="flex-1 h-full relative group/color transition-all hover:flex-[1.2] duration-300 flex flex-col items-center justify-center cursor-pointer"
                        style={{ backgroundColor: colorObj.hex }}
                        onClick={() => handleCopy(colorObj.hex)}
                    >
                        {/* Hover Overlay */}
                        <div className="opacity-0 group-hover/color:opacity-100 transition-opacity flex flex-col items-center gap-4 z-10">
                            <span className="text-white/90 font-mono text-xl font-bold uppercase tracking-wider mix-blend-difference">
                                {colorObj.hex}
                            </span>
                            <button className="text-white/80 hover:text-white transition-colors">
                                <Copy size={24} />
                            </button>
                        </div>

                        {/* Lock Button (Always visible if locked, else on hover) */}
                        <button
                            onClick={(e) => { e.stopPropagation(); toggleLock(index); }}
                            className={`absolute bottom-8 p-3 rounded-full backdrop-blur-md transition-all ${colorObj.locked
                                ? "bg-white/20 text-white opacity-100"
                                : "bg-black/10 text-white/50 opacity-0 group-hover/color:opacity-100 hover:bg-black/20 hover:text-white"
                                }`}
                        >
                            {colorObj.locked ? <Lock size={20} /> : <Unlock size={20} />}
                        </button>
                    </div>
                ))}
            </div>

            {/* Floating Action Bar */}
            <div className="absolute bottom-8 left-1/2 -translate-x-1/2 glass px-6 py-3 rounded-full flex items-center gap-4 opacity-0 group-hover:opacity-100 transition-opacity">
                <button
                    onClick={(e) => { e.stopPropagation(); generateNewColors(); }}
                    className="flex items-center gap-2 text-sm font-bold uppercase tracking-wider hover:text-purple-400 transition-colors"
                >
                    <RefreshCw size={16} /> Generate Unlocked
                </button>
            </div>
        </div>
    );
}
