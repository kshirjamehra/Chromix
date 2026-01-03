"use server";

import OpenAI from "openai";
import { PaletteCategory } from "@/types";

// Initialize OpenAI (will use env vars later)
// const openai = new OpenAI({ apiKey: process.env.OPENAI_API_KEY });

export interface GeneratedPalette {
    name: string;
    colors: string[];
    description: string;
    category: PaletteCategory;
}

export async function generatePalettes(
    mood: string,
    keywords: string
): Promise<GeneratedPalette[]> {
    // Simulate delay
    await new Promise((resolve) => setTimeout(resolve, 2000));

    // Placeholder mock response until API key is verified
    // In real implementation, this would call openai.chat.completions.create
    return [
        {
            name: `${mood} Vibes`,
            colors: ["#FF5733", "#C70039", "#900C3F", "#581845", "#FFC300"],
            description: `A dynamic palette inspired by ${mood} energy.`,
            category: "Generated" as PaletteCategory,
        },
        {
            name: `Soft ${mood}`,
            colors: ["#DAF7A6", "#FFC300", "#FF5733", "#C70039", "#900C3F"],
            description: `A softer take on ${mood} with pastel undertones.`,
            category: "Generated" as PaletteCategory,
        },
        {
            name: `${mood} Noir`,
            colors: ["#2C3E50", "#E74C3C", "#ECF0F1", "#3498DB", "#2980B9"],
            description: `Dark and mysterious interpretation of ${mood}.`,
            category: "Generated" as PaletteCategory,
        },
    ];
}
