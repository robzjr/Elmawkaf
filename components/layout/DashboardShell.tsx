import { ReactNode } from "react";
import { RearViewMirror } from "../dashboard/RearViewMirror";
import { SteeringWheel } from "../dashboard/SteeringWheel";
import { CassettePlayer } from "../dashboard/CassettePlayer";
import { WindshieldFrame } from "../ui/WindshieldFrame";
import { Particles } from "../ui/Particles";

interface DashboardShellProps {
    children: ReactNode;
    shake?: boolean;
}

export function DashboardShell({ children, shake = false }: DashboardShellProps) {
    return (
        <div className={`relative min-h-screen w-full bg-black overflow-hidden flex flex-col font-sans selection:bg-rust selection:text-white ${shake ? 'animate-[rattle_0.1s_ease-in-out_infinite]' : 'animate-[rattle_3s_ease-in-out_infinite]'}`}>
            {/* Global Visual Overlays */}
            <WindshieldFrame />
            <Particles />

            {/* --- TOP BAR: MIRROR --- */}
            <header className="relative z-30 pt-4 pb-2 px-4 flex justify-center shrink-0">
                <RearViewMirror />
            </header>

            {/* --- CENTER STAGE: THE ASPHALT (Game Area) --- */}
            <main className="relative z-20 flex-1 mx-2 sm:mx-8 my-2 rounded-lg bg-asphalt border-x-8 border-zinc-900 shadow-[inset_0_0_50px_rgba(0,0,0,1)] overflow-hidden flex flex-col items-center justify-center text-dust">
                {/* Road/Asphalt Texture Simulation */}
                <div className="absolute inset-0 opacity-20 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-zinc-700 via-zinc-900 to-black pointer-events-none mix-blend-overlay" />
                <div className="relative z-10 w-full h-full p-4">
                    {children}
                </div>
            </main>

            {/* --- BOTTOM BAR: DASHBOARD --- */}
            <footer className="relative z-30 shrink-0 bg-zinc-900 border-t-[6px] border-zinc-950 shadow-[0_-10px_30px_rgba(0,0,0,1)]">
                {/* Dashboard Top lip highlight */}
                <div className="absolute top-0 left-0 right-0 h-[1px] bg-zinc-700/50 shadow-[0_2px_10px_rgba(0,0,0,0.5)]" />

                <div className="container mx-auto px-4 py-4 sm:py-6 flex flex-col sm:flex-row items-center justify-between gap-6 sm:gap-12">

                    {/* Left: Steering Wheel (Nav Anchor) */}
                    <div className="order-2 sm:order-1 transform translate-y-4 sm:translate-y-0 scale-75 sm:scale-100 origin-bottom-left">
                        <SteeringWheel />
                    </div>

                    {/* Center: Cassette Player & Controls */}
                    <div className="order-1 sm:order-2 flex-1 flex flex-col items-center justify-center w-full">
                        <CassettePlayer />
                    </div>

                    {/* Right: Glovebox / Extra Space (Placeholder) */}
                    <div className="order-3 hidden sm:flex w-48 h-24 bg-zinc-950 rounded border border-zinc-800 opacity-50 items-center justify-center shadow-inner">
                        <span className="text-zinc-700 font-display text-2xl tracking-widest">GLOVEBOX</span>
                    </div>
                </div>
            </footer>
        </div>
    );
}
