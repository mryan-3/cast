"use client";

import { motion } from "framer-motion";
import { FilmStrip } from "@phosphor-icons/react";

export function LoadingView() {
    return (
        <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 flex flex-col items-center justify-center bg-zinc-950 z-40"
        >
            <motion.div
                animate={{ rotate: [0, 15, 0] }}
                transition={{ repeat: Infinity, duration: 1.5, ease: "easeInOut" }}
                className="mb-8 text-zinc-700"
            >
                <FilmStrip size={64} weight="duotone" />
            </motion.div>
            <p className="font-sans text-xs tracking-[0.3em] uppercase text-zinc-500 animate-pulse">
                The casting director is reading your file...
            </p>
        </motion.div>
    );
}
