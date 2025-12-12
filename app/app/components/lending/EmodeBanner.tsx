"use client";

import Link from "next/link";
import { Search } from "lucide-react";

export function EmodeBanner() {
  return (
    <div className="h-[143px] rounded-lg bg-gradient-to-br from-[#161A1D] to-[#130D1B] w-full">
      <div 
        className="flex items-center justify-between space-y-2 w-full h-full bg-cover bg-center px-8 rounded-lg bg-gradient-to-br from-[#161A1D] to-[#130D1B]" 
        style={{ backgroundImage: 'url("/assets/emode-header.png")' }}
      >
        <div className="space-y-3 p-4">
          <h2 className="flex items-center gap-3 text-3xl font-medium text-white">
            <img src="/assets/icons/purple-emode.svg" alt="e-mode" className="w-[38px] h-[38px]" />
             e-mode
          </h2>
          <div className="text-muted-foreground">
            Banks with e-mode pairings get boosted weights.<br className="hidden lg:block" />{" "}
            <span className="text-foreground border-b border-foreground/50 transition-colors cursor-pointer hover:border-transparent">
              Explore the groups
            </span>{" "}
            or{" "}
            <a 
              target="_blank" 
              rel="noreferrer" 
              className="text-foreground border-b border-foreground/50 transition-colors hover:border-transparent" 
              href="https://do.com/emode"
            >
              read the docs
            </a>{" "}
            for more information.
          </div>
        </div>
        
        <div className="py-2 flex items-end gap-2.5">
          <button className="relative inline-flex gap-2 items-center justify-center whitespace-nowrap rounded-md text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring disabled:pointer-events-none disabled:opacity-50 bg-white text-black shadow hover:bg-white/90 h-9 px-4 py-2">
            <Search className="w-4 h-4" />
            Explore e-mode
          </button>
        </div>
      </div>
    </div>
  );
}
