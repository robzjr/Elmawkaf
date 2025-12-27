"use client";

import { motion } from "framer-motion";
import { useEffect, useState } from "react";

export function Particles() {
    const [particles, setParticles] = useState<{ id: number; x: number; y: number; duration: number }[]>([]);

    useEffect(() => {
        // Generate static random particles on mount to avoid hydration mismatch
        const initialParticles = Array.from({ length: 20 }).map((_, i) => ({
            id: i,
            x: Math.random() * 100, // %
            y: Math.random() * 100, // %
            duration: Math.random() * 10 + 10, // 10-20s float time
        }));
        setParticles(initialParticles);
    }, []);

    return (
        <div className="absolute inset-0 pointer-events-none overflow-hidden z-10">
            {particles.map((p) => (
                <motion.div
                    key={p.id}
                    className="absolute w-1 h-1 bg-white/20 rounded-full blur-[1px]"
                    initial={{ left: `${p.x}%`, top: `${p.y}%`, opacity: 0 }}
                    animate={{
                        top: [`${p.y}%`, `${p.y - 20}%`], // Float up
                        opacity: [0, 0.4, 0],
                    }}
                    transition={{
                        duration: p.duration,
                        repeat: Infinity,
                        ease: "linear",
                    }}
                />
            ))}
        </div>
    );
}
