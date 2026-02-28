"use client";

import { RefObject, useState } from "react";
import { toPng } from "html-to-image";
import { Download } from "@phosphor-icons/react";

interface ShareActionProps {
    captureRef: RefObject<HTMLDivElement | null>;
    filename: string;
}

export function ShareAction({ captureRef, filename }: ShareActionProps) {
    const [isExporting, setIsExporting] = useState(false);

    const handleExport = async () => {
        if (!captureRef.current) return;
        setIsExporting(true);

        try {
            const image = await toPng(captureRef.current, {
                backgroundColor: "#09090b",
                pixelRatio: 2,
            });

            const link = document.createElement("a");
            link.href = image;
            link.download = filename;
            link.click();
        } catch (err) {
            console.error("Export failed:", err);
        } finally {
            setIsExporting(false);
        }
    };

    return (
        <button
            onClick={handleExport}
            disabled={isExporting}
            className="flex items-center gap-3 px-6 py-4 bg-zinc-100 text-black hover:bg-white transition-all font-sans text-xs tracking-[0.2em] uppercase font-semibold disabled:opacity-50"
        >
            <Download weight="bold" size={16} />
            {isExporting ? "Capturing..." : "Share Your Brief"}
        </button>
    );
}
