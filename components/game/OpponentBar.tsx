import { User, Wallet, Swords } from "lucide-react";
import { forwardRef } from "react";

interface OpponentData {
    id: string;
    name: string;
    moneyOnStreet: number;
    cardsInHand: number;
}

const MOCK_OPPONENTS: OpponentData[] = [
    { id: "op1", name: "DRIVER X", moneyOnStreet: 20, cardsInHand: 4 },
    { id: "op2", name: "MAD MAX", moneyOnStreet: 50, cardsInHand: 2 },
    { id: "op3", name: "THE GHOST", moneyOnStreet: 0, cardsInHand: 5 },
];

export const OpponentBar = forwardRef<HTMLDivElement>((props, ref) => {
    return (
        <div ref={ref} className="absolute top-4 left-4 right-4 flex justify-between px-4 z-20" id="opponent-zone">
            {MOCK_OPPONENTS.map((op) => (
                <div key={op.id} className="flex flex-col items-center gap-1 group cursor-crosshair">
                    {/* Avatar */}
                    <div className="w-12 h-12 rounded-full border-2 border-zinc-800 bg-zinc-900 flex items-center justify-center shadow-lg group-hover:border-rust transition-colors group-hover:shadow-[0_0_15px_rgba(194,65,12,0.6)]">
                        <User size={20} className="text-zinc-500 group-hover:text-rust" />
                    </div>

                    {/* Name */}
                    <span className="bg-black/80 px-2 py-0.5 rounded text-[0.6rem] font-display tracking-widest text-zinc-400 group-hover:text-white transition-colors">
                        {op.name}
                    </span>

                    {/* Stats */}
                    <div className="flex gap-2">
                        <div className="flex items-center gap-0.5 text-xs font-mono text-neon-green">
                            <Wallet size={10} />
                            <span>{op.moneyOnStreet}</span>
                        </div>
                        <div className="flex items-center gap-0.5 text-xs font-mono text-dust">
                            <Swords size={10} />
                            <span>{op.cardsInHand}</span>
                        </div>
                    </div>
                </div>
            ))}
        </div>
    );
});

OpponentBar.displayName = "OpponentBar";
