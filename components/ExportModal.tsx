"use client";
import { useState } from "react";
import { motion } from "framer-motion";
import { X, Check, Copy, Code, FileJson } from "lucide-react";

type ExportModalProps = {
    isOpen: boolean;
    onClose: () => void;
    colors: string[]; // ['#FFFFFF', '#000000', ...]
};

export default function ExportModal({ isOpen, onClose, colors }: ExportModalProps) {
    const [activeTab, setActiveTab] = useState<'css' | 'tailwind' | 'json'>('css');
    const [copied, setCopied] = useState(false);

    if (!isOpen) return null;

    // Generators
    const getCode = () => {
        if (activeTab === 'css') {
            return `:root {\n${colors.map((c, i) => `  --color-${i + 1}: ${c};`).join('\n')}\n}`;
        }
        if (activeTab === 'tailwind') {
            return `module.exports = {\n  theme: {\n    extend: {\n      colors: {\n${colors.map((c, i) => `        'brand-${i + 1}': '${c}',`).join('\n')}\n      }\n    }\n  }\n}`;
        }
        return JSON.stringify(colors, null, 2);
    };

    const handleCopy = () => {
        navigator.clipboard.writeText(getCode());
        setCopied(true);
        setTimeout(() => setCopied(false), 2000);
    };

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            <div className="absolute inset-0 bg-black/60 backdrop-blur-sm" onClick={onClose} />

            <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                className="relative w-full max-w-lg bg-[#111] border border-white/10 rounded-2xl shadow-2xl overflow-hidden"
            >
                {/* Header */}
                <div className="flex items-center justify-between p-6 border-b border-white/10">
                    <h2 className="text-xl font-bold text-white">Export Palette</h2>
                    <button onClick={onClose} className="p-2 hover:bg-white/10 rounded-full text-gray-400 transition">
                        <X className="w-5 h-5" />
                    </button>
                </div>

                {/* Tabs */}
                <div className="flex border-b border-white/10">
                    {[
                        { id: 'css', label: 'CSS', icon: Code },
                        { id: 'tailwind', label: 'Tailwind', icon: Code },
                        { id: 'json', label: 'JSON', icon: FileJson },
                    ].map((tab) => (
                        <button
                            key={tab.id}
                            onClick={() => setActiveTab(tab.id as 'css' | 'tailwind' | 'json')}
                            className={`flex-1 py-4 text-sm font-medium flex items-center justify-center gap-2 transition-colors ${activeTab === tab.id
                                ? 'text-white border-b-2 border-purple-500 bg-white/5'
                                : 'text-gray-500 hover:text-white hover:bg-white/5'
                                }`}
                        >
                            <tab.icon className="w-4 h-4" /> {tab.label}
                        </button>
                    ))}
                </div>

                {/* Code Block */}
                <div className="p-6 bg-black relative group">
                    <pre className="text-sm font-mono text-gray-300 overflow-x-auto p-4 rounded-lg bg-[#0A0A0A] border border-white/5">
                        {getCode()}
                    </pre>

                    <button
                        onClick={handleCopy}
                        className="absolute top-8 right-8 p-2 bg-white text-black rounded-lg hover:bg-gray-200 transition-all flex items-center gap-2 text-xs font-bold shadow-lg"
                    >
                        {copied ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
                        {copied ? "Copied" : "Copy Code"}
                    </button>
                </div>
            </motion.div>
        </div>
    );
}
