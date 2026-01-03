"use client";

import { Palette } from "@/types";
import { PaletteCard } from "./PaletteCard";

interface MasonryGridProps {
    palettes: Palette[];
}

export function MasonryGrid({ palettes }: MasonryGridProps) {
    return (
        <div className="columns-1 md:columns-2 lg:columns-3 xl:columns-4 gap-6 space-y-6 p-4">
            {palettes.map((palette) => (
                <div key={palette.id} className="break-inside-avoid">
                    <PaletteCard palette={palette} />
                </div>
            ))}
        </div>
    );
}
