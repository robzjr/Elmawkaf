"use client";

import { DashboardShell } from "@/components/layout/DashboardShell";
import { PlayerHand } from "@/components/game/PlayerHand";
import { CardData } from "@/components/game/Card";
import { StreetZone } from "@/components/game/StreetZone";
import { OpponentBar } from "@/components/game/OpponentBar";
import { Wrench, ShieldAlert, Coins, Skull, Zap } from "lucide-react";
import { useState, useRef } from "react";
import { toast, Toaster } from "sonner"; // Assuming sonner is available or we use simple alert for now

// --- MOCK DATA ---
const MOCK_HAND: CardData[] = [
  { id: "c1", type: "PROBLEM", title: "FLAT TIRE", description: "Target loses 1 turn to fix.", cost: 2, imageIcon: <Wrench size={48} strokeWidth={1.5} /> },
  { id: "c2", type: "MONEY", title: "FARE COLLECT", description: "Add +5 Pounds to your street.", cost: 0, imageIcon: <Coins size={48} strokeWidth={1.5} /> },
  { id: "c3", type: "TOOL", title: "NOS BOOST", description: "Avoid next attack.", cost: 3, imageIcon: <Zap size={48} strokeWidth={1.5} /> },
  { id: "c4", type: "PROBLEM", title: "POLICE RADAR", description: "All players lose 2 Money.", cost: 4, imageIcon: <ShieldAlert size={48} strokeWidth={1.5} /> },
  { id: "c5", type: "PROBLEM", title: "OIL SPILL", description: "Target crashes. Lose all money.", cost: 6, imageIcon: <Skull size={48} strokeWidth={1.5} /> },
];

const MOCK_STREET: CardData[] = [
  { id: "m1", type: "MONEY", title: "PASSENGER", description: "Standard fare.", cost: 0, imageIcon: <Coins size={48} strokeWidth={1.5} /> },
  { id: "m2", type: "MONEY", title: "VIP TRIP", description: "High roller.", cost: 0, imageIcon: <Coins size={48} strokeWidth={1.5} /> },
];

export default function Home() {
  const [hand, setHand] = useState<CardData[]>(MOCK_HAND);
  const [street, setStreet] = useState<CardData[]>(MOCK_STREET);
  const [isMyTurn, setIsMyTurn] = useState(true);
  const [isShaking, setIsShaking] = useState(false); // FOR ENGINE RUMBLE

  const streetRef = useRef<HTMLDivElement>(null);
  const opponentRef = useRef<HTMLDivElement>(null);

  const triggerShake = () => {
    setIsShaking(true);
    setTimeout(() => setIsShaking(false), 500);
  };

  const handleCardDrop = (card: CardData, point: { x: number; y: number }) => {
    // Basic collision detection using pointer coordinates
    const streetBounds = streetRef.current?.getBoundingClientRect();
    const opponentBounds = opponentRef.current?.getBoundingClientRect();

    let dropped = false;

    // 1. DROP ON STREET (Money)
    if (streetBounds &&
      point.x >= streetBounds.left && point.x <= streetBounds.right &&
      point.y >= streetBounds.top && point.y <= streetBounds.bottom) {

      if (card.type === "MONEY") {
        setStreet(prev => [...prev, card]);
        setHand(prev => prev.filter(c => c.id !== card.id));
        toast.success("FARE COLLECTED!");
        dropped = true;
      } else {
        toast.error("That belongs in the dashboard or on an enemy!");
      }
    }

    // 2. DROP ON OPPONENT (Attacks)
    else if (opponentBounds &&
      point.x >= opponentBounds.left && point.x <= opponentBounds.right &&
      point.y >= opponentBounds.top && point.y <= opponentBounds.bottom) {

      if (card.type === "PROBLEM") {
        setHand(prev => prev.filter(c => c.id !== card.id));
        toast.error(`ATTACK SENT: ${card.title}!`);
        triggerShake(); // VIBRATE THE BUS
        dropped = true;
      } else {
        toast.info("Only PROBLEMS can be thrown at rivals!");
      }
    }

    // 3. DROP ELSEWHERE (Reset)
    if (!dropped) {
      // Framer Motion dragSnapToOrigin handles the visual reset
    }
  };

  return (
    <DashboardShell shake={isShaking}>
      {/* Opponents Overlay */}
      <Toaster theme="dark" position="top-center" />
      <OpponentBar ref={opponentRef} />

      {/* Main Game Area */}
      <div className="h-full w-full flex flex-col items-center justify-between pb-24 relative">

        {/* Street / Play Zone (Center) */}
        <div className="flex-1 w-full flex items-center justify-center pointer-events-none">
          {/* Pointer events auto so we can drop on it */}
          <div className="w-full max-w-4xl h-64 pointer-events-auto">
            <StreetZone ref={streetRef} playedCards={street} />
          </div>
        </div>

        {/* Player Hand (Bottom Overlay) */}
        <PlayerHand
          cards={hand}
          onCardDrop={handleCardDrop}
          isMyTurn={isMyTurn}
        />

        {/* Turn Indicator */}
        <div className="absolute bottom-60 right-10 flex flex-col items-center gap-2">
          <div className={`w-3 h-3 rounded-full ${isMyTurn ? 'bg-neon-green animate-pulse shadow-[0_0_10px_#22c55e]' : 'bg-red-900'}`} />
          <span className="text-[0.6rem] font-display tracking-widest text-dust">
            {isMyTurn ? "YOUR TURN" : "WAITING"}
          </span>
        </div>

      </div>
    </DashboardShell>
  );
}
