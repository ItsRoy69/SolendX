"use client";

import * as React from "react";
import { cn } from "@/app/lib/utils";

interface TooltipProps {
  content: React.ReactNode;
  children: React.ReactNode;
}

export function Tooltip({ content, children }: TooltipProps) {
  const [isVisible, setIsVisible] = React.useState(false);

  return (
    <div 
        className="relative flex items-center"
        onMouseEnter={() => setIsVisible(true)}
        onMouseLeave={() => setIsVisible(false)}
    >
      {children}
      {isVisible && (
        <div className="absolute bottom-full left-1/2 -translate-x-1/2 mb-2 z-50 w-max max-w-[250px] animate-in fade-in zoom-in-95 duration-200">
            <div className="bg-[#18181b] text-zinc-100 text-xs rounded-md py-2 px-3 border border-zinc-800 shadow-xl text-center leading-relaxed normal-case tracking-normal">
                {content}
                <div className="absolute left-1/2 -translate-x-1/2 top-full w-0 h-0 border-l-[6px] border-l-transparent border-r-[6px] border-r-transparent border-t-[6px] border-t-zinc-800"></div>
            </div>
        </div>
      )}
    </div>
  );
}
