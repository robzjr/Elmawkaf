"use client";

import { motion, PanInfo } from "framer-motion";
import { ReactNode } from "react";
import clsx from "clsx";

export type CardType = "PROBLEM" | "TOOL" | "MONEY";

export interface CardData {
    id: string;
    type: CardType;
    title: string;
    description: string;
    cost: number;
    imageIcon: ReactNode;
}

interface CardProps extends CardData {
    index?: number; // For hand positioning
    onDragEnd?: (event: MouseEvent | TouchEvent | PointerEvent, info: PanInfo) => void;
    isDraggable?: boolean;
}

export function Card({ type, title, description, cost, imageIcon, index = 0, onDragEnd, isDraggable = false }: CardProps) {

    const typeStyles = {
        PROBLEM: "border-rust-glow bg-gradient-to-br from-red-950/80 to-black text-rust-glow",
        TOOL: "border-neon-blue bg-gradient-to-br from-cyan-950/80 to-black text-neon-blue",
        MONEY: "border-neon-green bg-gradient-to-br from-green-950/80 to-black text-neon-green",
    };

    return (
        <motion.div
            layoutId={`card-${index}`} // For identifying cards in animations
            className={clsx(
                "relative w-40 h-60 rounded-xl border-2 p-3 flex flex-col justify-between select-none touch-none",
                "shadow-[0_0_10px_rgba(0,0,0,0.5)] backdrop-blur-sm",
                typeStyles[type],
                isDraggable ? "cursor-grab active:cursor-grabbing" : "cursor-default"
            )}
            drag={isDraggable}
            dragSnapToOrigin={true}
            onDragEnd={onDragEnd}
            whileDrag={{ scale: 1.2, zIndex: 100, rotate: 0, cursor: "grabbing" }}
            initial={{ rotate: 0 }}
            whileHover={!isDraggable ? undefined : {
                scale: 1.1,
                zIndex: 10,
                rotate: 0,
                boxShadow: "0 0 20px rgba(0,0,0,0.8)"
            }}
            whileTap={{ scale: 0.95, rotate: Math.random() * 4 - 2 }}
            transition={{ type: "spring", stiffness: 300, damping: 20 }}
        >
            {/* Dirty Overlay / Coffee Stain Effect */}
            <div className="absolute inset-0 opacity-10 pointer-events-none bg-[url('https://www.transparenttextures.com/patterns/stardust.png')]" />

            {/* Header */}
            <div className="flex justify-between items-start border-b border-current/20 pb-2">
                <span className="font-display font-bold uppercase tracking-wider text-sm leading-none">{title}</span>
                <div className="flex items-center justify-center w-6 h-6 rounded-full border border-current bg-black/50 text-xs font-mono">
                    {cost}
                </div>
            </div>

            {/* Image / Icon Area */}
            <div className="flex-1 flex items-center justify-center py-4 text-current/80">
                {imageIcon}
            </div>

            {/* Description */}
            <div className="text-[0.65rem] font-mono leading-tight bg-black/40 p-2 rounded border border-current/10">
                {description}
            </div>

            {/* Type Tag */}
            <div className="absolute -bottom-3 left-1/2 -translate-x-1/2 px-2 py-0.5 rounded-full bg-black border border-current text-[0.6rem] font-bold tracking-widest uppercase">
                {type}
            </div>
        </motion.div>
    );
}
