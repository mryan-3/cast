"use client";

import { motion } from "framer-motion";
import { ReactNode } from "react";

interface TypewriterProps {
    children: ReactNode;
    delay?: number;
    className?: string;
}

export function TypewriterReveal({ children, delay = 0, className = "" }: TypewriterProps) {
    return (
        <motion.div
            initial={{ opacity: 0, filter: "blur(4px)", y: 10 }}
            animate={{ opacity: 1, filter: "blur(0px)", y: 0 }}
            transition={{ duration: 0.9, delay, ease: [0.21, 0.47, 0.32, 0.98] }}
            className={className}
        >
            {children}
        </motion.div>
    );
}
