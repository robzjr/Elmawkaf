export function WindshieldFrame() {
    return (
        <div className="pointer-events-none fixed inset-0 z-50 overflow-hidden">
            {/* Dirty Glass Texture is handled by global .texture-noise, but we add edge vignette/dirt here */}
            <div className="absolute inset-0 shadow-[inset_0_0_100px_rgba(0,0,0,0.9)] opacity-80" />
            {/* Top Gradient for Sun Visor feel */}
            <div className="absolute top-0 left-0 right-0 h-32 bg-gradient-to-b from-black/80 to-transparent" />
            {/* Bottom Gradient for Dashboard fade */}
            <div className="absolute bottom-0 left-0 right-0 h-48 bg-gradient-to-t from-black/90 to-transparent" />
            {/* Random grime spots (optional) */}
            <div className="absolute top-10 right-20 h-32 w-32 rounded-full bg-rust/5 blur-3xl" />
        </div>
    );
}
