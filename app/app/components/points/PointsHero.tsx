"use client";

import { Info } from "lucide-react";
import { Tooltip } from "@/app/components/ui/Tooltip";

export function PointsHero() {
  return (
    <div className="w-full max-w-[1213px] mx-auto px-4 md:px-6 pt-12 pb-8">
      <div className="flex flex-col gap-4">
        
        {/* Top Row: Total Points & Global Rank */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="bg-[#131416] border border-white/5 rounded-xl p-6 md:p-8 flex flex-col justify-center min-h-[160px]">
                <div className="flex items-center gap-2 text-muted-foreground text-sm font-medium mb-3">
                    <span>Total Points</span>
                    <Tooltip content="Your total accumulated points from all activities">
                        <Info size={14} className="opacity-50 hover:opacity-100 transition-opacity cursor-help" />
                    </Tooltip>
                </div>
                <div className="text-4xl md:text-5xl font-bold text-white tracking-tight">
                    0
                </div>
            </div>

            <div className="bg-[#131416] border border-white/5 rounded-xl p-6 md:p-8 flex flex-col justify-center min-h-[160px]">
                <div className="flex items-center gap-2 text-muted-foreground text-sm font-medium mb-3">
                    <span>Global Rank</span>
                </div>
                <div className="text-4xl md:text-5xl font-bold text-white tracking-tight">
                    -
                </div>
            </div>
        </div>

        {/* Bottom Row: Breakdown */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
             <StatCard label="Lending Points" value="0" />
             <StatCard label="Borrowing Points" value="0" />
             <StatCard label="Referral Points" value="0" />
        </div>

        {/* Disclaimer */}
        <div className="text-center pt-4 pb-2">
            <p className="text-[11px] text-muted-foreground/60">
                We reserve the right to update point calculations at any time. <span className="underline cursor-pointer hover:text-muted-foreground">Terms</span>.
            </p>
        </div>

      </div>
    </div>
  );
}

function StatCard({ label, value }: { label: string, value: string }) {
    return (
        <div className="bg-[#131416] border border-white/5 rounded-xl p-6 md:p-8 flex flex-col justify-center min-h-[120px]">
            <div className="flex items-center gap-2 text-muted-foreground text-sm font-medium mb-2">
                {label}
                <Tooltip content={`Your total ${label.toLowerCase()}`}>
                    <Info size={14} className="opacity-50 hover:opacity-100 transition-opacity cursor-help" />
                </Tooltip>
            </div>
            <div className="text-3xl font-bold text-white tracking-tight">
                {value}
            </div>
        </div>
    )
}
