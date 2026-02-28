"use client";

import { motion } from "framer-motion";
import { CastingBrief } from "@/types/brief";
import { TypewriterReveal } from "./ui/typewriter-reveal";
import { CastMemberCard } from "./cast-member-card";
import { MoviePoster } from "./movie-poster";
import dynamic from "next/dynamic";
import { useRef } from "react";

const ShareAction = dynamic(() => import("./share-action").then(m => m.ShareAction), { ssr: false });

export function ResultsView({ brief }: { brief: CastingBrief }) {
    const briefRef = useRef<HTMLDivElement>(null);

    return (
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="w-full max-w-5xl mx-auto py-8 sm:py-12 px-4 sm:px-6 lg:px-0 flex flex-col gap-8 sm:gap-12">
            <div ref={briefRef} className="bg-zinc-950 p-6 sm:p-10 md:p-16 relative overflow-hidden flex flex-col gap-12 sm:gap-20">
                <div className="absolute inset-0 film-grain z-0 opacity-10" />

                <div className="relative z-10 flex flex-col md:flex-row gap-8 sm:gap-12 items-center md:items-start">
                    <div className="w-2/3 sm:w-1/2 md:w-1/3 lg:w-2/5 mx-auto md:mx-0">
                        <MoviePoster prompt={brief.poster_prompt} />
                    </div>

                    <div className="w-full md:w-2/3 lg:w-3/5 flex flex-col gap-8 sm:gap-10 text-center md:text-left">
                        <TypewriterReveal delay={0.2}>
                            <h1 className="font-serif text-4xl sm:text-5xl md:text-6xl lg:text-7xl text-zinc-50 tracking-tighter leading-[0.9]">{brief.show_title}</h1>
                            <p className="font-sans text-lg sm:text-xl text-zinc-400 mt-6 font-light italic">"{brief.tagline}"</p>
                        </TypewriterReveal>

                        <TypewriterReveal delay={0.6} className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-6 border-t border-zinc-800 pt-6 text-left">
                            <div><span className="block font-sans text-[10px] tracking-widest text-zinc-600 uppercase mb-1">Tone</span><span className="font-serif text-xl border-b border-zinc-800 pb-1">{brief.tone}</span></div>
                            <div><span className="block font-sans text-[10px] tracking-widest text-zinc-600 uppercase mb-1">Genre</span><span className="font-serif text-xl border-b border-zinc-800 pb-1">{brief.genre}</span></div>
                            <div className="col-span-2"><span className="block font-sans text-[10px] tracking-widest text-zinc-600 uppercase mb-2">Comps</span>
                                <div className="flex flex-wrap gap-x-6 gap-y-2">{brief.comp_titles.map((c, i) => <span key={i} className="font-serif text-lg text-zinc-300">× {c}</span>)}</div>
                            </div>
                        </TypewriterReveal>
                    </div>
                </div>

                <TypewriterReveal delay={1.2} className="relative z-10 grid md:grid-cols-3 gap-6 sm:gap-8 items-start border-t border-zinc-800 pt-12 sm:pt-16">
                    <h3 className="font-sans text-[10px] sm:text-xs tracking-[0.3em] text-zinc-500 uppercase">Pilot Synopsis</h3>
                    <p className="md:col-span-2 font-serif text-xl sm:text-2xl md:text-3xl text-zinc-300 leading-relaxed font-light">{brief.episode_1_synopsis}</p>
                </TypewriterReveal>

                <TypewriterReveal delay={1.4} className="relative z-10 grid md:grid-cols-3 gap-6 sm:gap-8 items-start border-t border-zinc-800 pt-12 sm:pt-16">
                    <h3 className="font-sans text-[10px] sm:text-xs tracking-[0.3em] text-zinc-500 uppercase">The Real Theme</h3>
                    <p className="md:col-span-2 font-serif text-2xl sm:text-3xl md:text-4xl text-zinc-200 leading-snug">{brief.the_real_theme}</p>
                </TypewriterReveal>

                <TypewriterReveal delay={1.8} className="relative z-10 border-t border-zinc-800 pt-12 sm:pt-16">
                    <h3 className="font-sans text-[10px] sm:text-xs tracking-[0.3em] text-zinc-500 uppercase mb-8 sm:mb-12 text-center">Ensemble Breakdown</h3>
                    <div className="flex flex-col gap-10 sm:gap-12">{brief.cast.map((m, i) => <CastMemberCard key={i} member={m} />)}</div>
                </TypewriterReveal>
            </div>

            <TypewriterReveal delay={2.4} className="flex flex-col sm:flex-row items-center justify-end pt-8 border-t border-zinc-800">
                <ShareAction captureRef={briefRef} filename={`${brief.show_title.toLowerCase().replace(/\s+/g, '-')}-brief.png`} />
            </TypewriterReveal>
        </motion.div>
    );
}
