"use client";

import { Send } from "lucide-react";

export function NotificationPopover() {
    return (
        <div className="absolute top-full right-0 mt-3 w-[320px] bg-[#09090b] rounded-xl border border-white/10 shadow-2xl p-6 z-50 animate-in fade-in slide-in-from-top-2 duration-200">
             <div className="absolute -top-1.5 right-4 w-3 h-3 bg-[#09090b] border-t border-l border-white/10 rotate-45"></div>
             
             <div className="flex flex-col items-center text-center space-y-4">
                 <div className="w-12 h-12 rounded-full overflow-hidden bg-black border border-white/10 flex items-center justify-center">
                     <svg viewBox="0 0 24 24" fill="none" className="w-8 h-8 text-white">
                        <path d="M12 2L3 7V12C3 17 12 22 12 22C12 22 21 17 21 12V7L12 2Z" fill="currentColor" fillOpacity="0.2" stroke="currentColor" strokeWidth="2"/>
                     </svg>
                 </div>
                 
                 <div className="space-y-1">
                     <h3 className="text-white font-medium text-lg">Solendx Watchbot</h3>
                     <p className="text-muted-foreground text-sm leading-relaxed">
                         Sign up for real time notifications with Solendx's telegram watchbot.
                     </p>
                 </div>

                 <button className="flex items-center gap-2 bg-[#27272a] hover:bg-[#323236] text-white px-4 py-2.5 rounded-lg text-sm font-medium transition-colors w-full justify-center">
                     <Send className="w-4 h-4" />
                     Open in Telegram
                 </button>
             </div>
        </div>
    );
}
