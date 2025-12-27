import { CardData, Card } from "./Card";
import { forwardRef } from "react";

interface StreetZoneProps {
    playedCards: CardData[];
}

export const StreetZone = forwardRef<HTMLDivElement, StreetZoneProps>(({ playedCards }, ref) => {
    return (
        <div ref={ref} className="w-full h-full flex items-center justify-center p-4 border border-white/5 bg-white/5 rounded-2xl transition-colors hover:bg-white/10" id="street-zone">
            {playedCards.length === 0 ? (
                <div className="border-2 border-dashed border-zinc-700/50 rounded-xl p-8 text-zinc-600 font-mono text-sm tracking-widest uppercase pointer-events-none">
                    DROP MONEY HERE
                </div>
            ) : (
                <div className="flex -space-x-4">
                    {playedCards.map((card, idx) => (
                        <div key={card.id} className="transform hover:translate-y-[-10px] transition-transform duration-300">
                            <Card {...card} index={idx} />
                        </div>
                    ))}
                </div>
            )}
        </div>
    );
});

StreetZone.displayName = "StreetZone";
