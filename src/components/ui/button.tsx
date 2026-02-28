"use client";

import { ButtonHTMLAttributes } from "react";

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
    variant?: "primary" | "secondary";
    className?: string;
}

export function Button({ variant = "primary", className = "", children, ...props }: ButtonProps) {
    const baseClasses = "inline-flex items-center justify-center font-sans px-8 py-3 text-sm font-medium tracking-wide transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed";

    const variants = {
        primary: "bg-zinc-100 text-black hover:bg-zinc-300",
        secondary: "bg-transparent text-zinc-400 hover:text-zinc-100",
    };

    return (
        <button
            className={`${baseClasses} ${variants[variant]} ${className}`}
            {...props}
        >
            {children}
        </button>
    );
}
