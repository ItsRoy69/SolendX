"use client";

import { useEffect, useState } from "react";
import { X, Copy, LogOut, Send, ArrowDownLeft, RefreshCw, ArrowRightLeft, Settings, ExternalLink } from "lucide-react";
import { useWallet } from "@solana/wallet-adapter-react";
import { cn } from "@/app/lib/utils";

interface WalletSidebarProps {
  isOpen: boolean;
  onClose: () => void;
}

type Tab = "tokens" | "points" | "activity";

export function WalletSidebar({ isOpen, onClose }: WalletSidebarProps) {
  const { publicKey, disconnect } = useWallet();
  const [activeTab, setActiveTab] = useState<Tab>("tokens");
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) return null;

  const shortenAddress = (address: string) => {
    return `${address.slice(0, 4)}...${address.slice(-4)}`;
  };

  const copyAddress = () => {
    if (publicKey) {
      navigator.clipboard.writeText(publicKey.toBase58());
    }
  };

  return (
    <>
      <div 
        className={cn(
          "fixed inset-0 bg-black/50 backdrop-blur-sm z-[60] transition-opacity duration-300",
          isOpen ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none"
        )}
        onClick={onClose}
      />

      <div 
        className={cn(
          "fixed top-0 right-0 h-full w-full sm:w-[380px] bg-[#09090b] border-l border-[#27272a] z-[70] transform transition-transform duration-300 ease-in-out flex flex-col shadow-2xl",
          isOpen ? "translate-x-0" : "translate-x-full"
        )}
      >
        <div className="p-6 pb-2">
          <div className="flex items-center justify-between mb-6">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 rounded bg-[#1f1f22] flex items-center justify-center border border-white/10">
                 <svg width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" className="text-[#DCE85D]">
                    <path d="M12 2L2 7L12 12L22 7L12 2Z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                    <path d="M2 17L12 22L22 17" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                    <path d="M2 12L12 17L22 12" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                 </svg>
              </div>
            </div>
            
            <button 
              onClick={onClose}
              className="p-2 text-muted-foreground hover:text-white transition-colors rounded-full hover:bg-white/5"
            >
              <LogOut className="w-5 h-5 rotate-180" />
            </button>
          </div>

          <div className="flex items-center gap-6 mb-8 pt-2">
            <button 
              onClick={() => setActiveTab("tokens")}
              className={cn(
                "text-sm font-medium transition-colors pb-1 relative",
                activeTab === "tokens" ? "text-white" : "text-muted-foreground hover:text-white"
              )}
            >
              Tokens
              {activeTab === "tokens" && (
                <div className="absolute -bottom-1 left-0 w-full h-[2px] bg-white/20 rounded-full" />
              )}
            </button>
            <button 
              onClick={() => setActiveTab("points")}
              className={cn(
                "text-sm font-medium transition-colors pb-1 relative",
                activeTab === "points" ? "text-white" : "text-muted-foreground hover:text-white"
              )}
            >
              Points
              {activeTab === "points" && (
                 <div className="absolute -bottom-1 left-0 w-full h-[2px] bg-white/20 rounded-full" />
              )}
            </button>
            <button 
              onClick={() => setActiveTab("activity")}
              className={cn(
                "text-sm font-medium transition-colors pb-1 relative",
                activeTab === "activity" ? "text-white" : "text-muted-foreground hover:text-white"
              )}
            >
              Activity
              {activeTab === "activity" && (
                 <div className="absolute -bottom-1 left-0 w-full h-[2px] bg-white/20 rounded-full" />
              )}
            </button>
          </div>

          <div className="text-center mb-8">
            <h2 className="text-4xl font-medium text-white mb-2">$0.00</h2>
            
            <div className="flex items-center justify-center gap-2 text-xs text-muted-foreground mb-1">
               <span>Available to deposit</span>
               <div className="w-3 h-3 rounded-full border border-muted-foreground/50 flex items-center justify-center text-[8px]">i</div>
            </div>
             <div className="flex items-center justify-center gap-2 text-xs text-muted-foreground">
               <span>Portfolio balance</span>
               <span className="text-white">$0.00</span>
               <div className="w-3 h-3 rounded-full border border-muted-foreground/50 flex items-center justify-center text-[8px]">i</div>
            </div>
          </div>

          <div className="flex items-center justify-center gap-6 mb-8">
            <ActionButton icon={<ArrowRightLeft className="w-4 h-4 -rotate-90" />} label="Send" />
            <ActionButton icon={<ArrowDownLeft className="w-4 h-4" />} label="Receive" />
            <ActionButton icon={<RefreshCw className="w-4 h-4" />} label="Swap" />
            <ActionButton icon={<ArrowRightLeft className="w-4 h-4" />} label="Bridge" />
          </div>

          <div className="relative mb-4">
             <input 
                type="text" 
                placeholder="Search tokens" 
                className="w-full bg-transparent border border-[#27272a] rounded-lg px-4 py-3 pl-10 text-sm text-white placeholder:text-muted-foreground focus:outline-none focus:border-white/20 transition-colors"
             />
              <svg 
                className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground"
                fill="none" 
                viewBox="0 0 24 24" 
                stroke="currentColor"
              >
                 <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
              </svg>
          </div>
        </div>

        <div className="flex-1 overflow-y-auto px-6 pb-6">
           <div className="space-y-1">
              <TokenItem symbol="SOL" name="Solana" balance="0 SOL" />
              <TokenItem symbol="USDC" name="USDC" balance="0 USDC" />
              <TokenItem symbol="JitoSOL" name="JitoSOL" balance="0 JitoSOL" />
              <TokenItem symbol="mSOL" name="Marinade" balance="0 mSOL" />
              <TokenItem symbol="LST" name="Liquid Staking" balance="0 LST" />
              <TokenItem symbol="Bonk" name="Bonk" balance="0 Bonk" />
           </div>
        </div>
        
        {publicKey && (
           <div className="p-4 border-t border-[#27272a] bg-[#09090b]">
               <div className="flex items-center justify-between bg-[#1f1f22] rounded-lg p-3 border border-white/5">
                   <div className="flex items-center gap-3">
                       <div className="w-8 h-8 rounded-full bg-gradient-to-tr from-[#DCE85D] to-[#9CA3AF] opacity-80" />
                       <div className="flex flex-col">
                           <span className="text-sm font-medium text-white">{shortenAddress(publicKey.toBase58())}</span>
                       </div>
                   </div>
                   <div className="flex gap-2">
                       <button onClick={copyAddress} className="p-1.5 hover:bg-white/10 rounded-md text-muted-foreground hover:text-white transition-colors">
                           <Copy className="w-4 h-4" />
                       </button>
                       <button onClick={disconnect} className="p-1.5 hover:bg-white/10 rounded-md text-muted-foreground hover:text-[#E03F3F] transition-colors">
                           <LogOut className="w-4 h-4" />
                       </button>
                   </div>
               </div>
           </div>
        )}
      </div>
    </>
  );
}

function ActionButton({ icon, label }: { icon: React.ReactNode, label: string }) {
  return (
    <button className="flex flex-col items-center gap-2 group">
      <div className="w-10 h-10 rounded-full bg-[#1f1f22] border border-white/10 flex items-center justify-center text-white group-hover:bg-[#27272a] group-hover:border-white/20 transition-all">
        {icon}
      </div>
      <span className="text-[11px] font-medium text-muted-foreground group-hover:text-white transition-colors">
        {label}
      </span>
    </button>
  );
}

function TokenItem({ symbol, name, balance }: { symbol: string, name: string, balance: string }) {
    return (
        <div className="flex items-center justify-between p-3 rounded-lg hover:bg-[#1f1f22] transition-colors cursor-pointer group">
            <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-full bg-[#27272a] flex items-center justify-center text-[10px] text-white font-bold border border-white/5">
                    {symbol.slice(0, 1)}
                </div>
                <div className="flex flex-col">
                    <span className="text-sm font-medium text-white">{symbol}</span>
                    <span className="text-xs text-muted-foreground">{name}</span>
                </div>
            </div>
            <div className="flex flex-col items-end">
                <span className="text-sm font-medium text-white">{balance}</span>
                <span className="text-xs text-muted-foreground group-hover:text-[#DCE85D] transition-colors">$0.00</span>
            </div>
        </div>
    )
}
