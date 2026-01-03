import Link from "next/link";
import { Github, Twitter, Instagram } from "lucide-react";

export function Footer() {
    return (
        <footer className="border-t border-white/10 bg-black/5 mt-auto">
            <div className="max-w-7xl mx-auto px-6 py-12">
                <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
                    <div className="col-span-1 md:col-span-2">
                        <h3 className="font-bold text-lg mb-4 bg-clip-text text-transparent bg-gradient-to-r from-purple-400 to-blue-600">
                            Chromix
                        </h3>
                        <p className="text-muted-foreground max-w-sm">
                            The AI-powered color palette engine for digital creators. Discover,
                            generate, and analyze colors with the power of artificial
                            intelligence.
                        </p>
                    </div>

                    <div>
                        <h4 className="font-semibold mb-4">Product</h4>
                        <ul className="space-y-2 text-sm text-muted-foreground">
                            <li><Link href="/explore" className="hover:text-foreground transition-colors">Explore</Link></li>
                            <li><Link href="/generator" className="hover:text-foreground transition-colors">Generator</Link></li>
                            <li><Link href="/brand-ai" className="hover:text-foreground transition-colors">Brand AI</Link></li>
                            <li><Link href="/pricing" className="hover:text-foreground transition-colors">Pricing</Link></li>
                        </ul>
                    </div>

                    <div>
                        <h4 className="font-semibold mb-4">Legal</h4>
                        <ul className="space-y-2 text-sm text-muted-foreground">
                            <li><Link href="/privacy" className="hover:text-foreground transition-colors">Privacy Policy</Link></li>
                            <li><Link href="/terms" className="hover:text-foreground transition-colors">Terms of Service</Link></li>
                        </ul>
                    </div>
                </div>

                <div className="border-t border-white/10 pt-8 flex flex-col md:flex-row items-center justify-between gap-4">
                    <p className="text-sm text-muted-foreground">
                        © {new Date().getFullYear()} Chromix. All rights reserved.
                    </p>
                    <div className="flex items-center gap-4 text-muted-foreground">
                        <Link href="#" className="hover:text-foreground transition-colors"><Twitter size={20} /></Link>
                        <Link href="#" className="hover:text-foreground transition-colors"><Github size={20} /></Link>
                        <Link href="#" className="hover:text-foreground transition-colors"><Instagram size={20} /></Link>
                    </div>
                </div>
            </div>
        </footer>
    );
}
