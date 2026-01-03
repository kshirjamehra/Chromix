import { Playground } from "@/components/features/Playground";

export default function PlaygroundPage() {
    return (
        <div className="max-w-7xl mx-auto px-6 py-12">
            <div className="text-center mb-12">
                <h1 className="text-4xl font-bold mb-4 bg-clip-text text-transparent bg-gradient-to-r from-purple-400 to-blue-600">
                    Palette Playground
                </h1>
                <p className="text-muted-foreground max-w-2xl mx-auto">
                    Tweak, lock, and experiment with colors to create your perfect set.
                </p>
            </div>

            <Playground />
        </div>
    );
}
