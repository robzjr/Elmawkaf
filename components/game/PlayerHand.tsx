"use client";

import { motion, PanInfo } from "framer-motion";
import { CardData, Card } from "./Card";

interface PlayerHandProps {
    cards: CardData[];
    onCardDrop?: (card: CardData, point: { x: number; y: number }) => void;
    isMyTurn?: boolean;
}

export function PlayerHand({ cards, onCardDrop, isMyTurn = true }: PlayerHandProps) {

    const handleDragEnd = (card: CardData) => (event: MouseEvent | TouchEvent | PointerEvent, info: PanInfo) => {
        if (onCardDrop) {
            // We pass the screen coordinates of the pointer
            onCardDrop(card, info.point);
        }
    };

    return (
        <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex items-end justify-center perspective-[1000px] h-48 w-full max-w-2xl z-40">
            {cards.map((card, idx) => {
                // Calculate rotation for fan effect
                const total = cards.length;
                const center = (total - 1) / 2;
                const rotate = (idx - center) * 5; // 5 degrees spread
                const yOffset = Math.abs(idx - center) * 10; // Arch effect

                return (
                    <motion.div
                        key={card.id}
                        layoutId={card.id} // Important for smooth reordering/removal
                        className="relative -ml-12 first:ml-0 origin-bottom"
                        initial={{ y: 200, opacity: 0 }}
                        animate={{
                            y: yOffset,
                            rotate: rotate,
                            opacity: 1
                        }}
                        exit={{ y: 200, opacity: 0, scale: 0.5, transition: { duration: 0.2 } }}
                        transition={{
                            delay: idx * 0.05,
                            type: "spring",
                            stiffness: 100
                        }}
                        style={{ zIndex: idx }}
                    >
                        <Card
                            {...card}
                            index={idx}
                            isDraggable={isMyTurn}
                            onDragEnd={handleDragEnd(card)}
                        />
                    </motion.div>
                );
            })}
        </div>
    );
}
