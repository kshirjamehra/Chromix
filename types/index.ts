export interface Color {
    hex: string;
    name?: string;
    rgb?: string;
}

export type PaletteCategory =
    | "Luxury"
    | "Cozy"
    | "Futuristic"
    | "Retro/Y2K"
    | "Natural"
    | "Corporate"
    | "Pastel"
    | "Generated";

export interface Palette {
    id: string;
    name: string;
    colors: string[]; // Array of HEX codes
    category: PaletteCategory;
    tags: string[];
    likes: number;
    createdAt: string;
}
