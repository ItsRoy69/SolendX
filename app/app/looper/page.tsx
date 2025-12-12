"use client";

import { useState } from "react";
import { Settings, ChevronDown, Info, Zap } from "lucide-react";
import { TokenSelectionModal } from "../components/modals/TokenSelectionModal";
import { cn } from "../lib/utils";

export default function LooperPage() {
    const [isTokenModalOpen, setIsTokenModalOpen] = useState(false);
    const [activeInput, setActiveInput] = useState<"deposit" | "borrow">("deposit");
    const [depositToken, setDepositToken] = useState<any>({ symbol: "SOL", logo: "https://raw.githubusercontent.com/solana-labs/token-list/main/assets/mainnet/So11111111111111111111111111111111111111112/logo.png" });
    const [borrowToken, setBorrowToken] = useState<any>({ symbol: "USDC", logo: "https://raw.githubusercontent.com/solana-labs/token-list/main/assets/mainnet/EPjFWdd5AufqSSqeM2qN1xzybapC8G4wEGGkZwyTDt1v/logo.png" });

    const [depositAmount, setDepositAmount] = useState("");
    const [borrowAmount, setBorrowAmount] = useState("");
    const [leverage, setLeverage] = useState(1);
    const [isDragging, setIsDragging] = useState(false);

    const handleTokenSelect = (token: any) => {
        if (activeInput === "deposit") {
            setDepositToken(token);
        } else {
            setBorrowToken(token);
        }
        setIsTokenModalOpen(false);
    };

    const openTokenModal = (type: "deposit" | "borrow") => {
        setActiveInput(type);
        setIsTokenModalOpen(true);
    };

    const baseApy = 7.5;
    const borrowApy = 3.2;
    const netApy = (baseApy * leverage) - (borrowApy * (leverage - 1));
    const totalExposure = depositAmount ? parseFloat(depositAmount) * leverage : 0;

    const handleSliderChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        setLeverage(parseFloat(e.target.value));
    };

    return (
        <div className="flex flex-col justify-center items-center min-h-[calc(100vh-64px)] w-full">
            <TokenSelectionModal
                isOpen={isTokenModalOpen}
                onClose={() => setIsTokenModalOpen(false)}
                onSelect={handleTokenSelect}
            />


            <div className="text-center mb-12 space-y-2">
                <h1 className="text-4xl font-normal text-white tracking-tight flex items-center justify-center gap-3">
                    Looper <span className="text-3xl">➿</span>
                </h1>
                <p className="text-muted-foreground text-sm font-normal">
                    Leverage your deposits to maximize yield.
                </p>
                <div className="flex items-center justify-center gap-1.5 text-sm">
                    <Zap size={14} className="text-[#a5b4fc] fill-[#a5b4fc]" />
                    <span className="text-[#a5b4fc]">e-mode</span>
                    <span className="text-muted-foreground">pairs increase leverage.</span>
                    <a href="#" className="underline decoration-1 underline-offset-2 text-muted-foreground hover:text-white transition-colors">explore e-mode pairs.</a>
                </div>
            </div>

            <div className="bg-[#131416] rounded-2xl w-full max-w-[480px] p-4 shadow-xl border border-white/5 relative">

                <div className="space-y-2 mb-2">
                    <label className="text-xs text-muted-foreground pl-1">You supply</label>
                    <div className="bg-[#09090b] rounded-xl p-3 flex items-center justify-between border border-white/5 h-[72px]">
                        <button
                            onClick={() => openTokenModal("deposit")}
                            className="flex items-center gap-2 bg-[#1f2023] hover:bg-[#2a2b2e] text-white px-3 py-2 rounded-lg transition-all min-w-[140px] justify-between border border-transparent"
                        >
                            <div className="flex items-center gap-2">
                                {depositToken.symbol !== "SOL" && <img src={depositToken.logo} className="w-5 h-5 rounded-full" />}
                                <span className="font-medium text-sm">{depositToken.symbol === "SOL" ? "Select token" : depositToken.symbol}</span>
                            </div>
                            <ChevronDown className="w-4 h-4 text-muted-foreground" />
                        </button>
                        <input
                            type="text"
                            placeholder="0"
                            value={depositAmount}
                            onChange={(e) => setDepositAmount(e.target.value)}
                            className="bg-transparent text-right text-lg font-medium outline-none text-muted-foreground placeholder:text-muted-foreground/30 w-full ml-4"
                        />
                    </div>
                </div>

                <div className="space-y-2 mb-2">
                    <label className="text-xs text-muted-foreground pl-1">You borrow</label>
                    <div className="bg-[#09090b] rounded-xl p-3 flex items-center justify-between border border-white/5 h-[72px]">
                        <button
                            onClick={() => openTokenModal("borrow")}
                            className="flex items-center gap-2 bg-[#1f2023] hover:bg-[#2a2b2e] text-white px-3 py-2 rounded-lg transition-all min-w-[140px] justify-between border border-transparent"
                        >
                            <div className="flex items-center gap-2">
                                <img src={borrowToken.logo} className="w-5 h-5 rounded-full" />
                                <span className="font-medium text-sm">{borrowToken.symbol}</span>
                            </div>
                            <ChevronDown className="w-4 h-4 text-muted-foreground" />
                        </button>
                        <input
                            type="text"
                            placeholder="0"
                            value={borrowAmount}
                            onChange={(e) => setBorrowAmount(e.target.value)}
                            className="bg-transparent text-right text-lg font-medium outline-none text-muted-foreground placeholder:text-muted-foreground/30 w-full ml-4"
                        />
                    </div>
                </div>

                <div className="flex justify-between items-center mb-2">
                    <div className="flex items-center gap-2 text-muted-foreground">
                        <span className="text-sm">Loop</span>
                        <span className="text-[#a5b4fc]">➿</span>
                    </div>
                </div>

                <div className="space-y-4 ">

                    <div className="relative flex items-center group">
                        <input
                            type="range"
                            min="1"
                            max="5"
                            step="0.01"
                            value={leverage}
                            onChange={handleSliderChange}
                            className="w-full absolute z-20 opacity-0 cursor-pointer h-full"
                        />
                        <div className="w-full h-1.5 bg-[#1f2023] rounded-full overflow-hidden">
                            <div
                                className="h-full bg-white transition-all duration-75 ease-out"
                                style={{ width: `${((leverage - 1) / 4) * 100}%` }}
                            />
                        </div>
                        <div
                            className="absolute h-5 w-5 bg-white rounded-full shadow-lg border-2 border-[#131416] transition-all duration-75 ease-out z-10 pointer-events-none"
                            style={{ left: `calc(${((leverage - 1) / 4) * 100}% - 10px)` }}
                        />
                    </div>
                    <div className="flex justify-between text-[10px] text-muted-foreground px-1 uppercase tracking-wider font-medium">
                         <span className="text-right">0.00x <span className="text-[#a3e635]">MAX</span></span>
                    </div>
                </div>

                <button className="w-full bg-[#E0E0E0] hover:bg-white text-black font-semibold py-3.5 rounded-lg transition-all text-sm mb-2 uppercase tracking-wide">
                    Start Looping
                </button>

                <div className="flex justify-end mt-2">
                    <button className="flex items-center gap-1.5 text-[11px] text-muted-foreground hover:text-white transition-colors bg-[#1f2023] px-2 py-1 rounded-md border border-white/5">
                        Settings <Settings size={12} />
                    </button>
                </div>

            </div>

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
