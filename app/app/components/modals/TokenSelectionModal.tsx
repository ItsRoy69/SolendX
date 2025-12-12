"use client";

import { Search, X } from "lucide-react";
import { useState, useEffect } from "react";
import { MOCK_ASSETS } from "@/app/lib/types";
import { createPortal } from "react-dom";
import { cn } from "@/app/lib/utils";

interface TokenSelectionModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSelect: (token: any) => void;
}

export function TokenSelectionModal({ isOpen, onClose, onSelect }: TokenSelectionModalProps) {
  const [search, setSearch] = useState("");
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    if (isOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "unset";
    }
    return () => { document.body.style.overflow = "unset"; };
  }, [isOpen]);

  if (!mounted) return null;
  if (!isOpen) return null;

  const filteredAssets = MOCK_ASSETS.filter(a => 
    a.symbol.toLowerCase().includes(search.toLowerCase()) || 
    a.name.toLowerCase().includes(search.toLowerCase())
  );

  const content = (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
      <div 
        className="absolute inset-0 bg-black/60 backdrop-blur-sm transition-opacity" 
        onClick={onClose}
      />

      <div className="relative w-full max-w-[400px] bg-[#1C1D21] border border-[#303035] rounded-xl shadow-2xl overflow-hidden animate-in fade-in zoom-in-95 duration-200 flex flex-col max-h-[600px]">
        
        <div className="p-4 flex items-center gap-3 border-b border-white/5 mx-2">
            <Search className="w-4 h-4 text-muted-foreground shrink-0" />
            <input 
                type="text" 
                placeholder="Search token..." 
                className="flex-1 bg-transparent text-sm text-white placeholder:text-muted-foreground focus:outline-none"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                autoFocus
            />
            <button 
                onClick={onClose}
                className="text-muted-foreground hover:text-white transition-colors"
            >
                <X className="w-4 h-4" />
            </button>
        </div>

        <div className="flex-1 overflow-y-auto px-2 py-4 custom-scrollbar">
            <div className="text-[11px] text-muted-foreground font-medium px-3 mb-2 uppercase tracking-wide">Global pools</div>
            
            <div className="space-y-0.5">
                {filteredAssets.map((asset) => (
                    <button 
                        key={asset.symbol}
                        onClick={() => {
                            onSelect(asset);
                            onClose();
                        }}
                        className="w-full flex items-center gap-3 p-3 rounded-lg hover:bg-[#27272a] transition-all group text-left"
                    >
                        <div className="w-8 h-8 rounded-full overflow-hidden bg-white/5 border border-white/5 shrink-0 flex items-center justify-center">
                            {asset.logo ? (
                                <img src={asset.logo} alt={asset.symbol} className="w-full h-full object-cover" />
                            ) : (
                                <span className="text-[10px] font-bold text-muted-foreground">{asset.symbol.substring(0, 1)}</span>
                            )}
                        </div>
                        <div className="flex flex-col">
                            <span className="font-semibold text-[14px] text-white tracking-tight">{asset.symbol}</span>
                            <div className="flex items-center gap-1.5 text-[11px]">
                                <span className={cn(
                                    "font-medium",
                                    asset.lendingApy > 0.5 ? "text-[#E07A5F]" : "text-[#DCE85D]" 
                                )}>
                                    {(asset.lendingApy * 100).toFixed(2)}%
                                </span>
                                {asset.symbol.includes("SOL") && (
                                     <span className="text-[#4F83F0] font-medium">+6.27% stake yield</span>
                                )}
                            </div>
                        </div>
                    </button>
                ))}
            </div>

             {filteredAssets.length === 0 && (
                <div className="py-8 text-center text-muted-foreground text-sm">
                    No tokens found
                </div>
            )}
        </div>
      </div>
    </div>
  );

  return createPortal(content, document.body);
}
