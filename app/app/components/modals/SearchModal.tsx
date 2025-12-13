"use client";

import { X, Search } from "lucide-react";
import { cn } from "@/app/lib/utils";
import { useState, useEffect } from "react";

const GLOBAL_POOLS = [
    { symbol: "hyloSOL", name: "hyloSOL", apy: "0.00%", sub: "+6.27% stake yield", icon: "https://raw.githubusercontent.com/solana-labs/token-list/main/assets/mainnet/So11111111111111111111111111111111111111112/logo.png" },
    { symbol: "hyUSD", name: "hyUSD", apy: "3.98%", sub: "", icon: "https://raw.githubusercontent.com/solana-labs/token-list/main/assets/mainnet/EPjFWdd5AufqSSqeM2qN1xzybapC8G4wEGGkZwyTDt1v/logo.png" },
    { symbol: "BulkSOL", name: "BulkSOL", apy: "0.00%", sub: "+6.62% stake yield", icon: "https://raw.githubusercontent.com/solana-labs/token-list/main/assets/mainnet/So11111111111111111111111111111111111111112/logo.png" },
    { symbol: "MET", name: "MET", apy: "0.00%", sub: "", icon: "https://raw.githubusercontent.com/solana-labs/token-list/main/assets/mainnet/Es9vMFrzaCERmJfrF4H2FYD4KCoNkY11McCe8BenwNYB/logo.png" },
    { symbol: "ZZ", name: "ZZ", apy: "0.00%", sub: "", icon: "https://raw.githubusercontent.com/solana-labs/token-list/main/assets/mainnet/So11111111111111111111111111111111111111112/logo.png" },
    { symbol: "CASH", name: "CASH", apy: "0.00%", sub: "", icon: "https://raw.githubusercontent.com/solana-labs/token-list/main/assets/mainnet/EPjFWdd5AufqSSqeM2qN1xzybapC8G4wEGGkZwyTDt1v/logo.png" },
    { symbol: "dzSOL", name: "dzSOL", apy: "0.00%", sub: "", type: "e-mode", icon: "https://raw.githubusercontent.com/solana-labs/token-list/main/assets/mainnet/So11111111111111111111111111111111111111112/logo.png" },
];

interface SearchModalProps {
    isOpen: boolean;
    onClose: () => void;
}

export function SearchModal({ isOpen, onClose }: SearchModalProps) {
    if (!isOpen) return null;

    return (
        <div className="fixed inset-0 z-[100] flex items-start justify-center pt-32 px-4">
            <div className="fixed inset-0 bg-black/60 backdrop-blur-[2px] transition-opacity" onClick={onClose} />

            <div className="relative w-full max-w-[400px] bg-[#131416] rounded-xl border border-white/10 shadow-2xl overflow-hidden animate-in fade-in zoom-in-95 duration-200">
                <div className="flex items-center px-4 py-4 border-b border-white/5">
                    <Search className="w-4 h-4 text-muted-foreground mr-3" />
                    <input 
                        type="text" 
                        placeholder="Search token.." 
                        className="flex-1 bg-transparent text-sm text-foreground outline-none placeholder:text-muted-foreground/50"
                        autoFocus
                    />
                    <button onClick={onClose} className="p-1 hover:bg-white/5 rounded-md text-muted-foreground transition-colors">
                        <X className="w-4 h-4" />
                    </button>
                </div>

                <div className="py-2">
                    <div className="px-4 py-2 text-xs text-muted-foreground/50 font-medium">Global pools</div>
                    <div className="max-h-[400px] overflow-y-auto">
                        {GLOBAL_POOLS.map((pool) => (
                            <div key={pool.symbol} className="flex items-center gap-3 px-4 py-3 hover:bg-[#1f1f22] cursor-pointer transition-colors group">
                                <img src={pool.icon} className="w-8 h-8 rounded-full" />
                                <div className="flex flex-col">
                                    <span className="text-sm font-medium text-white flex items-center gap-2">
                                        {pool.symbol}
                                        {pool.type === "e-mode" && <span className="text-[10px] text-yellow-200 flex items-center gap-0.5"><span className="text-xs">⚡</span> e-mode</span>}
                                    </span>
                                    <span className="text-xs text-muted-foreground">
                                        <span className="text-[#a3e635]">{pool.apy}</span>
                                        {pool.sub && <span className="text-[#3b82f6] ml-1">{pool.sub}</span>}
                                    </span>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </div>
    );
}
