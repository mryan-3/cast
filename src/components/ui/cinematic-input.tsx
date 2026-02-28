"use client";

import { TextareaHTMLAttributes, forwardRef } from "react";

interface CinematicInputProps extends TextareaHTMLAttributes<HTMLTextAreaElement> { }

export const CinematicInput = forwardRef<HTMLTextAreaElement, CinematicInputProps>(
    ({ className = "", ...props }, ref) => {
        return (
            <textarea
                ref={ref}
                className={`
          w-full bg-transparent border-none outline-none resize-none
          font-sans text-xl sm:text-2xl md:text-4xl leading-tight text-zinc-100
          placeholder:text-zinc-700 placeholder:italic placeholder:font-sans
          ${className}
        `}
                {...props}
            />
        );
    }
);

CinematicInput.displayName = "CinematicInput";
