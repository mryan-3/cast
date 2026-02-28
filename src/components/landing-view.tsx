"use client";

import { useState, useRef, useEffect } from "react";
import { CinematicInput } from "./ui/cinematic-input";
import { Button } from "./ui/button";
import { motion } from "framer-motion";

interface LandingViewProps {
    onSubmit: (situation: string) => void;
    isLoading: boolean;
}

export function LandingView({ onSubmit, isLoading }: LandingViewProps) {
    const [situation, setSituation] = useState("");
    const inputRef = useRef<HTMLTextAreaElement>(null);
    const [timecode, setTimecode] = useState("00:00:00:00");

    useEffect(() => {
        inputRef.current?.focus();

        // 24fps cinematic timecode simulator
        let frames = 0;
        let seconds = 0;
        let minutes = 0;
        let hours = 0;

        const interval = setInterval(() => {
            frames++;
            if (frames >= 24) { frames = 0; seconds++; }
            if (seconds >= 60) { seconds = 0; minutes++; }
            if (minutes >= 60) { minutes = 0; hours++; }

            const pad = (n: number) => n.toString().padStart(2, '0');
            setTimecode(`${pad(hours)}:${pad(minutes)}:${pad(seconds)}:${pad(frames)}`);
        }, 1000 / 24);

        return () => clearInterval(interval);
    }, []);

    return (
        <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="w-full min-h-screen flex flex-col justify-center px-6 md:px-12 py-24 mx-auto relative overflow-hidden"
        >
            {/* Background massive CAST watermarks */}
            <h1 className="absolute -top-4 -left-4 md:-top-10 md:-left-10 text-[8rem] sm:text-[15rem] md:text-[25rem] font-serif font-bold text-zinc-900/50 -z-10 select-none tracking-tighter pointer-events-none leading-none">
                CAST
            </h1>

            <div className="w-full max-w-4xl mx-auto z-10">
                <div className="mb-12 sm:mb-20">
                    <div className="flex items-center gap-4 sm:gap-6 mb-8 sm:mb-16">
                        <div className="flex items-center gap-2 sm:gap-3">
                            <div className="w-2 h-2 sm:w-3 sm:h-3 bg-red-600 rounded-full animate-pulse shadow-[0_0_8px_rgba(220,38,38,0.7)]" />
                            <span className="font-sans text-[9px] sm:text-[10px] tracking-[0.3em] sm:tracking-[0.4em] text-red-500 font-bold uppercase">REC</span>
                        </div>
                        <span className="font-mono text-[9px] sm:text-[10px] tracking-[0.2em] text-zinc-500 tabular-nums">
                            {timecode}
                        </span>
                    </div>

                    <h2 className="text-zinc-500 font-sans text-[10px] sm:text-xs tracking-[0.2em] sm:tracking-[0.3em] uppercase mb-8 sm:mb-10 w-full sm:max-w-md leading-relaxed">
                        Felt like your life is a movie?<br /> Let's cast it.
                    </h2>

                    {/* Viewfinder Frame constraints */}
                    <div className="relative p-4 sm:p-10 min-h-[160px] before:absolute before:inset-0 before:border-zinc-800 before:border before:opacity-30">
                        {/* Viewfinder Corners */}
                        <div className="absolute top-0 left-0 w-6 h-6 sm:w-12 sm:h-12 border-t-2 sm:border-t-2 border-l-2 sm:border-l-2 border-zinc-500 pointer-events-none" />
                        <div className="absolute top-0 right-0 w-6 h-6 sm:w-12 sm:h-12 border-t-2 sm:border-t-2 border-r-2 sm:border-r-2 border-zinc-500 pointer-events-none" />
                        <div className="absolute bottom-0 left-0 w-6 h-6 sm:w-12 sm:h-12 border-b-2 sm:border-b-2 border-l-2 sm:border-l-2 border-zinc-500 pointer-events-none" />
                        <div className="absolute bottom-0 right-0 w-6 h-6 sm:w-12 sm:h-12 border-b-2 sm:border-b-2 border-r-2 sm:border-r-2 border-zinc-500 pointer-events-none" />

                        <CinematicInput
                            ref={inputRef}
                            value={situation}
                            onChange={(e) => setSituation(e.target.value)}
                            placeholder="Describe a real situation... a workplace betrayal, a friendship falling apart, a family dinner that went sideways."
                            rows={4}
                            disabled={isLoading}
                            className="relative z-10 bg-transparent placeholder:opacity-50"
                        />

                        {/* Camera Specs */}
                        <div className="absolute -bottom-5 sm:-bottom-6 left-0 sm:left-2 font-sans text-[7px] sm:text-[9px] tracking-[0.2em] sm:tracking-[0.3em] text-zinc-600 uppercase pointer-events-none">
                            50mm Lens
                        </div>
                        <div className="absolute -bottom-5 sm:-bottom-6 right-0 sm:right-2 font-sans text-[7px] sm:text-[9px] tracking-[0.2em] sm:tracking-[0.3em] text-zinc-600 uppercase pointer-events-none">
                            ISO 800 • f / 1.4
                        </div>
                    </div>
                </div>

                <div className="flex justify-end pr-4 sm:pr-0">
                    <Button
                        onClick={() => onSubmit(situation)}
                        disabled={situation.trim().length === 0 || isLoading}
                        className="group"
                    >
                        {isLoading ? "Casting..." : "Cast Scene"}
                    </Button>
                </div>
            </div>
        </motion.div>
    );
}
