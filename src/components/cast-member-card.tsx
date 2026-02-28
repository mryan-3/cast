"use client";

import { CastMember } from "@/types/brief";
import { UserCircle } from "@phosphor-icons/react";

export function CastMemberCard({ member }: { member: CastMember }) {
    return (
        <div className="flex flex-col md:flex-row gap-6 md:gap-12 pb-12 border-b border-zinc-800/50 last:border-0 last:pb-0">
            <div className="md:w-1/3 flex flex-col gap-2 relative">
                <h4 className="font-sans text-[10px] tracking-[0.2em] text-zinc-500 uppercase">The Role</h4>
                <h3 className="font-serif text-2xl sm:text-3xl md:text-4xl text-zinc-100 leading-tight md:leading-none">{member.their_role}</h3>

                <div className="mt-4">
                    <span className="font-sans text-[10px] uppercase tracking-widest px-3 py-1 border border-zinc-700 text-zinc-400 inline-block">
                        {member.energy}
                    </span>
                </div>
            </div>

            <div className="md:w-2/3 flex flex-col gap-4 justify-start">
                <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
                    <UserCircle size={24} weight="light" className="text-zinc-500 shrink-0" />
                    <p className="font-sans text-xs tracking-widest text-zinc-400 uppercase">
                        Based on <span className="text-zinc-200">{member.real_person}</span>
                    </p>
                </div>

                <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
                    <span className="font-sans text-xs tracking-[0.2em] text-zinc-500 uppercase whitespace-nowrap">Played By</span>
                    <span className="font-serif text-xl sm:text-2xl text-zinc-300 italic">{member.played_by}</span>
                </div>

                <p className="font-sans text-sm text-zinc-400 leading-relaxed max-w-lg mt-2 font-light">
                    {member.reason}
                </p>
            </div>
        </div>
    );
}
