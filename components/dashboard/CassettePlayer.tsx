import { Play, Square, FastForward } from "lucide-react";

export function CassettePlayer() {
    return (
        <div className="w-full max-w-sm rounded bg-zinc-900 border-2 border-zinc-800 p-4 shadow-lg flex flex-col gap-3">
            {/* Digital Display */}
            <div className="bg-black border border-zinc-700 p-2 rounded relative overflow-hidden">
                <div className="absolute inset-0 bg-neon-green/5 animate-pulse pointer-events-none" />
                <p className="font-display text-neon-green text-xl tracking-widest text-center animate-flicker">
                    TRACK 01 <span className="text-xs ml-2">STOPPED</span>
                </p>
            </div>

            {/* Cassette Slot */}
            <div className="h-4 bg-zinc-950 rounded border-y border-zinc-800" />

            {/* Controls */}
            <div className="flex justify-center gap-4">
                <button className="h-10 w-10 flex items-center justify-center rounded bg-rust-dim text-black hover:bg-rust-glow transition-colors shadow-[0_0_10px_rgba(194,65,12,0.3)]">
                    <Play size={18} fill="currentColor" />
                </button>
                <button className="h-10 w-10 flex items-center justify-center rounded bg-zinc-800 text-zinc-400 hover:text-zinc-200 transition-colors">
                    <Square size={16} fill="currentColor" />
                </button>
                <button className="h-10 w-10 flex items-center justify-center rounded bg-zinc-800 text-zinc-400 hover:text-zinc-200 transition-colors">
                    <FastForward size={16} fill="currentColor" />
                </button>
            </div>
        </div>
    );
}
