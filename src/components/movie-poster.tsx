"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { FilmStrip } from "@phosphor-icons/react";

interface MoviePosterProps {
    prompt: string;
}

export function MoviePoster({ prompt }: MoviePosterProps) {
    const [imageUrl, setImageUrl] = useState<string | null>(null);
    const [error, setError] = useState<string | null>(null);

    useEffect(() => {
        let isMounted = true;

        async function generatePoster() {
            try {
                const res = await fetch("/api/generate-poster", {
                    method: "POST",
                    headers: { "Content-Type": "application/json" },
                    body: JSON.stringify({ prompt }),
                });

                if (!res.ok) {
                    const errorText = await res.text();
                    console.error("Poster API Error:", res.status, errorText);
                    throw new Error(`Server returned ${res.status}`);
                }

                const data = await res.json();

                if (!isMounted) return;

                if (data.success && data.imageUrl) {
                    setImageUrl(data.imageUrl);
                } else {
                    setError(data.error || "Failed to generate poster.");
                }
            } catch (err: any) {
                if (isMounted) setError(err.message || "An error occurred.");
            }
        }

        // Ensure we handle missing prompts gracefully
        if (prompt) generatePoster();

        return () => { isMounted = false; };
    }, [prompt]);

    return (
        <div className="w-full aspect-[2/3] bg-zinc-900 border border-zinc-800 relative overflow-hidden flex flex-col items-center justify-center">
            <AnimatePresence mode="wait">
                {imageUrl ? (
                    <motion.img
                        key="poster"
                        initial={{ opacity: 0, scale: 1.05 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ duration: 1.5, ease: "easeOut" }}
                        src={imageUrl}
                        alt="AI Generated Movie Poster"
                        className="w-full h-full object-cover"
                    />
                ) : error ? (
                    <motion.div key="error" className="p-6 text-center text-red-500 font-sans text-xs uppercase tracking-widest leading-relaxed">
                        {error}
                    </motion.div>
                ) : (
                    <motion.div
                        key="loading"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        className="flex flex-col items-center gap-4 text-zinc-600"
                    >
                        <div className="animate-spin-slow">
                            <FilmStrip size={32} weight="light" />
                        </div>
                        <span className="font-sans text-[10px] tracking-[0.3em] uppercase">Developing Film...</span>
                    </motion.div>
                )}
            </AnimatePresence>
        </div>
    );
}
