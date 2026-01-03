import { Palette } from "@/types";
import { PaletteCard } from "./PaletteCard";

interface PaletteGridProps {
    palettes: Palette[];
}

export function PaletteGrid({ palettes }: PaletteGridProps) {
    return (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {palettes.map((palette) => (
                <PaletteCard key={palette.id} palette={palette} />
            ))}
        </div>
    );
}
