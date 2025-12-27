export function SteeringWheel() {
    return (
        <div className="relative h-48 w-48 sm:h-64 sm:w-64 rounded-full border-[1.5rem] border-zinc-900 bg-transparent flex items-center justify-center shadow-xl transform -rotate-12 cursor-pointer hover:rotate-0 transition-transform duration-700 ease-out origin-center">
            {/* Inner Spokes */}
            <div className="absolute w-full h-8 bg-zinc-900" />
            <div className="absolute h-full w-8 bg-zinc-900" />

            {/* Center Cap / Menu Button */}
            <div className="absolute z-10 h-20 w-20 rounded-full bg-zinc-800 border-4 border-zinc-950 flex items-center justify-center shadow-inner hover:bg-rust-dim transition-colors group">
                <span className="font-display text-zinc-500 font-bold tracking-tighter text-lg group-hover:text-white">MENU</span>
            </div>

            {/* Texture overlay for grip */}
            <div className="absolute inset-0 rounded-full border-[1.5rem] border-dashed border-white/5 pointer-events-none" />
        </div>
    );
}
