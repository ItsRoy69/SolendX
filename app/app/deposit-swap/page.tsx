"use client";

import { useState } from "react";
import { ArrowDownLeft, Settings, ChevronDown, Repeat } from "lucide-react";
import { TokenSelectionModal } from "../components/modals/TokenSelectionModal";
import { cn } from "../lib/utils";

export default function DepositSwapPage() {
  const [isTokenModalOpen, setIsTokenModalOpen] = useState(false);
  const [activeInput, setActiveInput] = useState<"from" | "to">("from");
  const [fromToken, setFromToken] = useState<any>({ symbol: "SOL", logo: "https://raw.githubusercontent.com/solana-labs/token-list/main/assets/mainnet/So11111111111111111111111111111111111111112/logo.png" });
  const [toToken, setToToken] = useState<any>({ symbol: "USDC", logo: "https://raw.githubusercontent.com/solana-labs/token-list/main/assets/mainnet/EPjFWdd5AufqSSqeM2qN1xzybapC8G4wEGGkZwyTDt1v/logo.png" });
  
  const [fromAmount, setFromAmount] = useState("");
  const [toAmount, setToAmount] = useState("");

  const handleTokenSelect = (token: any) => {
    if (activeInput === "from") {
      setFromToken(token);
    } else {
      setToToken(token);
    }
    setIsTokenModalOpen(false);
  };

  const openTokenModal = (type: "from" | "to") => {
    setActiveInput(type);
    setIsTokenModalOpen(true);
  };

  return (
    <div className="flex flex-col min-h-[calc(100vh-64px)] w-full bg-black">
      <TokenSelectionModal 
        isOpen={isTokenModalOpen} 
        onClose={() => setIsTokenModalOpen(false)}
        onSelect={handleTokenSelect}
      />

      <main className="flex-1 flex flex-col items-center justify-center -mt-20 px-4">
        
        {/* Header Section */}
        <div className="text-center mb-12 space-y-2">
            <h1 className="text-4xl font-normal text-white tracking-tight">
                Deposit Swap
            </h1>
            <p className="text-muted-foreground text-sm font-normal">
                Swap any token and deposit in your chosen collateral.
            </p>
        </div>

        {/* Main Card */}
        <div className="bg-[#131416] rounded-2xl w-full max-w-[480px] p-4 shadow-xl border border-white/5 relative">
            
            {/* Swap Section */}
            <div className="space-y-2 mb-4">
                <label className="text-xs text-muted-foreground pl-1">Swap</label>
                <div className="bg-[#09090b] rounded-xl p-3 flex items-center justify-between border border-white/5 h-[72px]">
                     <button 
                        onClick={() => openTokenModal("from")}
                        className="flex items-center gap-2 bg-[#1f2023] hover:bg-[#2a2b2e] text-white px-3 py-2 rounded-lg transition-all min-w-[140px] justify-between border border-transparent"
                     >
                        <div className="flex items-center gap-2">
                            {fromToken.symbol !== "SOL" && <img src={fromToken.logo} className="w-5 h-5 rounded-full" />}
                            <span className="font-medium text-sm">{fromToken.symbol === "SOL" ? "Select token" : fromToken.symbol}</span>
                        </div>
                        <ChevronDown className="w-4 h-4 text-muted-foreground" />
                     </button>
                     <input 
                        type="text" 
                        placeholder="0" 
                        value={fromAmount}
                        onChange={(e) => setFromAmount(e.target.value)}
                        className="bg-transparent text-right text-lg font-medium outline-none text-muted-foreground placeholder:text-muted-foreground/30 w-full ml-4"
                     />
                </div>
            </div>

            {/* Deposit Section */}
            <div className="space-y-2 mb-8">
                <label className="text-xs text-muted-foreground pl-1">Deposit</label>
                <div className="bg-[#09090b] rounded-xl p-3 flex items-center justify-between border border-white/5 h-[72px]">
                     <button 
                        onClick={() => openTokenModal("to")}
                        className="flex items-center gap-2 bg-[#1f2023] hover:bg-[#2a2b2e] text-white px-3 py-2 rounded-lg transition-all min-w-[140px] justify-between border border-transparent"
                     >
                        <div className="flex items-center gap-2">
                             {toToken.symbol !== "USDC" && <img src={toToken.logo} className="w-5 h-5 rounded-full" />}
                            <span className="font-medium text-sm">{toToken.symbol === "USDC" ? "Select token" : toToken.symbol}</span>
                        </div>
                        <ChevronDown className="w-4 h-4 text-muted-foreground" />
                     </button>
                     <input 
                        type="text" 
                        placeholder="0" 
                        value={toAmount}
                        onChange={(e) => setToAmount(e.target.value)}
                        className="bg-transparent text-right text-lg font-medium outline-none text-muted-foreground placeholder:text-muted-foreground/30 w-full ml-4"
                     />
                </div>
            </div>

            {/* Action Button */}
            <button className="w-full bg-[#E0E0E0] hover:bg-white text-black font-semibold py-3.5 rounded-lg transition-all text-sm mb-2">
                Supply
            </button>

            {/* Settings */}
            <div className="flex justify-end mt-2">
                 <button className="flex items-center gap-1.5 text-[11px] text-muted-foreground hover:text-white transition-colors bg-[#1f2023] px-2 py-1 rounded-md border border-white/5">
                    Settings <Settings size={12} />
                </button>
            </div>

        </div>

      </main>

      <footer className="w-full border-t border-white/5 bg-black py-4 px-6 mt-auto">
          <div className="flex justify-between items-center text-[11px] text-muted-foreground max-w-[1213px] mx-auto w-full">
              <div className="flex items-center gap-2 opacity-50 hover:opacity-100 transition-opacity">
                  <div className="w-1.5 h-1.5 rounded-full bg-green-500/80"></div>
                  Powered by Project 0
              </div>
              <div className="flex gap-4">
                  <span className="cursor-pointer hover:text-foreground transition-colors">X</span>
                  <span className="cursor-pointer hover:text-foreground transition-colors">Discord</span>
                  <span className="cursor-pointer hover:text-foreground transition-colors">Github</span>
                  <span className="cursor-pointer hover:text-foreground transition-colors">Docs</span>
              </div>
          </div>
      </footer>
    </div>
  );
}
