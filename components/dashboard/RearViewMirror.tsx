import { AlertTriangle, Wifi } from "lucide-react";

export function RearViewMirror() {
    return (
        <div className="relative mx-auto mt-4 h-24 w-80 sm:w-96 rounded-[2rem] border-4 border-zinc-800 bg-zinc-900 shadow-2xl overflow-hidden z-40 transform hover:scale-105 transition-transform duration-500">
            {/* Glass Reflection */}
            <div className="absolute inset-0 bg-gradient-to-br from-white/10 to-transparent opacity-30 pointer-events-none" />

            {/* Content Area (Notifications/Log) */}
            <div className="flex h-full flex-col justify-center items-center p-4 text-center">
                <div className="flex items-center gap-2 text-neon-red animate-pulse">
                    <AlertTriangle size={16} />
                    <span className="font-display tracking-widest text-lg">WARNING</span>
                </div>
                <p className="font-mono text-xs text-neon-blue mt-1">
                    ZONE: NASR CITY - 3AM
                </p>
                <div className="absolute top-2 right-4 text-zinc-600">
                    <Wifi size={14} />
                </div>
            </div>
        </div>
    );
}
