"use client";

import { useState, useRef } from "react";
import { motion } from "framer-motion";
import { UploadCloud, Image as ImageIcon, X, Copy } from "lucide-react";

export default function ImageAnalysisPage() {
    const [imagePreview, setImagePreview] = useState<string | null>(null);
    const [extractedColors, setExtractedColors] = useState<string[]>([]);
    const [isDragging, setIsDragging] = useState(false);
    const fileInputRef = useRef<HTMLInputElement>(null);

    // --- The Engine: Extracts colors from image using Canvas ---
    const extractColors = (imageSrc: string) => {
        const img = new Image();
        img.src = imageSrc;
        img.crossOrigin = "Anonymous";

        img.onload = () => {
            const canvas = document.createElement("canvas");
            const ctx = canvas.getContext("2d");
            if (!ctx) return;

            // Resize for faster processing (we don't need 4k resolution to find colors)
            canvas.width = 100;
            canvas.height = 100;
            ctx.drawImage(img, 0, 0, 100, 100);

            const imageData = ctx.getImageData(0, 0, 100, 100).data;
            const colors: string[] = [];

            // Simple sampling strategy: Pick 5 distinct points
            // (In a real app, use 'colorthief' or 'quantization' logic)
            for (let i = 0; i < imageData.length; i += 4 * 400) { // Skip pixels
                const r = imageData[i];
                const g = imageData[i + 1];
                const b = imageData[i + 2];
                const hex = `#${((1 << 24) + (r << 16) + (g << 8) + b).toString(16).slice(1).toUpperCase()}`;

                // Basic deduping
                if (!colors.includes(hex) && colors.length < 5) {
                    colors.push(hex);
                }
            }

            // If we didn't get enough (e.g. solid white image), fill with placeholders
            while (colors.length < 5) colors.push("#000000");

            setExtractedColors(colors);
        };
    };

    const handleFile = (file: File) => {
        if (file && file.type.startsWith("image/")) {
            const reader = new FileReader();
            reader.onload = (e) => {
                const result = e.target?.result as string;
                setImagePreview(result);
                extractColors(result);
            };
            reader.readAsDataURL(file);
        }
    };

    return (
        <div className="min-h-screen bg-[#050505] text-white p-6 md:p-12 flex flex-col lg:flex-row gap-12">

            {/* LEFT: Upload Zone */}
            <div className="w-full lg:w-1/2 flex flex-col">
                <h1 className="text-3xl font-bold mb-6">Image Analysis</h1>

                <div
                    className={`flex-1 min-h-[400px] border-2 border-dashed rounded-3xl flex flex-col items-center justify-center transition-all duration-300 relative overflow-hidden ${isDragging ? "border-purple-500 bg-purple-500/10" : "border-white/10 bg-white/5 hover:border-white/20"
                        }`}
                    onDragOver={(e) => { e.preventDefault(); setIsDragging(true); }}
                    onDragLeave={() => setIsDragging(false)}
                    onDrop={(e) => {
                        e.preventDefault();
                        setIsDragging(false);
                        if (e.dataTransfer.files[0]) handleFile(e.dataTransfer.files[0]);
                    }}
                >
                    {imagePreview ? (
                        <>
                            {/* Image Preview */}
                            <img src={imagePreview} alt="Preview" className="w-full h-full object-contain p-4" />

                            {/* Close Button */}
                            <button
                                onClick={() => { setImagePreview(null); setExtractedColors([]); }}
                                className="absolute top-4 right-4 p-2 bg-black/50 backdrop-blur-md rounded-full hover:bg-red-500/80 transition-colors"
                            >
                                <X className="w-5 h-5" />
                            </button>
                        </>
                    ) : (
                        <div className="text-center p-8">
                            <div className="w-16 h-16 bg-white/5 rounded-2xl flex items-center justify-center mx-auto mb-4 text-purple-400">
                                <UploadCloud className="w-8 h-8" />
                            </div>
                            <h3 className="text-xl font-medium mb-2">Upload Reference</h3>
                            <p className="text-gray-400 text-sm mb-6">
                                Drag & drop or click to upload.<br />JPG, PNG, WEBP supported.
                            </p>
                            <button
                                onClick={() => fileInputRef.current?.click()}
                                className="px-6 py-2.5 bg-white text-black font-bold rounded-lg hover:bg-gray-200 transition-colors"
                            >
                                Select File
                            </button>
                        </div>
                    )}
                    <input
                        type="file"
                        ref={fileInputRef}
                        className="hidden"
                        accept="image/*"
                        onChange={(e) => e.target.files?.[0] && handleFile(e.target.files[0])}
                    />
                </div>
            </div>

            {/* RIGHT: Results Zone */}
            <div className="w-full lg:w-1/2 flex flex-col justify-center">
                {!imagePreview ? (
                    <div className="flex flex-col items-center justify-center h-full text-gray-500 opacity-50">
                        <ImageIcon className="w-12 h-12 mb-4" />
                        <p>Upload an image to extract colors</p>
                    </div>
                ) : (
                    <div className="space-y-6">
                        <h2 className="text-2xl font-bold flex items-center gap-2">
                            <span className="w-2 h-8 bg-purple-500 rounded-full"></span>
                            Extracted Palette
                        </h2>

                        {/* Color Cards */}
                        <div className="grid gap-4">
                            {extractedColors.map((hex, i) => (
                                <motion.div
                                    key={i}
                                    initial={{ opacity: 0, x: 20 }}
                                    animate={{ opacity: 1, x: 0 }}
                                    transition={{ delay: i * 0.1 }}
                                    className="flex items-center gap-4 p-3 bg-white/5 border border-white/5 rounded-xl hover:bg-white/10 transition-colors group"
                                >
                                    <div
                                        className="w-16 h-16 rounded-lg shadow-lg"
                                        style={{ backgroundColor: hex }}
                                    />
                                    <div className="flex-1">
                                        <p className="text-lg font-mono font-medium">{hex}</p>
                                        <p className="text-xs text-gray-500">Dominant Shade {i + 1}</p>
                                    </div>
                                    <button
                                        onClick={() => navigator.clipboard.writeText(hex)}
                                        className="p-3 bg-black/20 rounded-lg opacity-0 group-hover:opacity-100 transition-opacity hover:bg-white hover:text-black"
                                    >
                                        <Copy className="w-5 h-5" />
                                    </button>
                                </motion.div>
                            ))}
                        </div>

                        <button className="w-full py-4 mt-4 bg-white/10 hover:bg-white/20 border border-white/5 rounded-xl font-bold transition-all">
                            Save to Collection
                        </button>
                    </div>
                )}
            </div>

        </div>
    );
}
