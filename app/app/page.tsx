"use client";
import { AssetTable } from "./components/lending/AssetTable";
import Link from "next/link";
import { Settings, Info, Search, Filter, ChevronDown } from "lucide-react";
import { useState, useEffect } from "react";
import { cn } from "./lib/utils";
import { TokenSelectionModal } from "./components/modals/TokenSelectionModal";
import { NativeStakeBanner } from "./components/lending/NativeStakeBanner";
import { EmodeBanner } from "./components/lending/EmodeBanner";
import { Tooltip } from "./components/ui/Tooltip";
import { useConnection, useWallet } from "@solana/wallet-adapter-react";

export default function Home() {
    const [activeTab, setActiveTab] = useState("Lend");
    const [activePoolType, setActivePoolType] = useState<"Global" | "Isolated" | "Native Stake" | "E-Mode">("Global");
    const [isTokenModalOpen, setIsTokenModalOpen] = useState(false);
    const [selectedToken, setSelectedToken] = useState<any>(null);
    const { connection } = useConnection();
    const { publicKey } = useWallet();
    const [balance, setBalance] = useState<number>(0);

    useEffect(() => {
        const fetchBalance = async () => {
            if (!publicKey) {
                setBalance(0);
                return;
            }
            try {
                if (selectedToken?.symbol === "SOL") {
                   const bal = await connection.getBalance(publicKey);
                   setBalance(bal / 1e9);
                } else {
                   setBalance(0);
                }
            } catch (e) {
                console.error("Failed to fetch balance", e);
                setBalance(0);
            }
        };
        fetchBalance();
    }, [publicKey, connection, selectedToken]);

    const isInputDisabled = !publicKey || balance === 0 || !selectedToken;

    return (
        <div className="flex flex-col min-h-[calc(100vh-64px)] w-full">
            <TokenSelectionModal
                isOpen={isTokenModalOpen}
                onClose={() => setIsTokenModalOpen(false)}
                onSelect={(token) => setSelectedToken(token)}
            />

            <main className="flex-1 flex flex-col items-center pt-12 pb-16 px-4 md:px-6 space-y-10 max-w-[1213px] mx-auto w-full">

                <div className="bg-[#0F1111] border border-white/10 rounded-[28px] w-full max-w-[480px] p-5 shadow-2xl relative z-10">
                    <div className="flex items-center justify-between mb-6">
                        <div className="flex bg-black/40 p-1 rounded-lg">
                            <button
                                onClick={() => setActiveTab("Lend")}
                                className={cn(
                                    "px-6 py-1.5 rounded-md text-sm font-medium transition-colors",
                                    activeTab === "Lend" ? "bg-[#27272a] text-foreground shadow-sm" : "text-muted-foreground hover:text-foreground"
                                )}
                            >
                                Lend
                            </button>
                            {activePoolType === "Native Stake" ? (
                                <Tooltip content="Native stake is not available in borrow mode.">
                                    <button
                                        disabled
                                        className={cn(
                                            "px-6 py-1.5 rounded-md text-sm font-medium transition-colors text-muted-foreground opacity-50 cursor-not-allowed"
                                        )}
                                    >
                                        Borrow
                                    </button>
                                </Tooltip>
                            ) : (
                                <button
                                    onClick={() => setActiveTab("Borrow")}
                                    className={cn(
                                        "px-6 py-1.5 rounded-md text-sm font-medium transition-colors",
                                        activeTab === "Borrow" ? "bg-[#27272a] text-foreground shadow-sm" : "text-muted-foreground hover:text-foreground"
                                    )}
                                >
                                    Borrow
                                </button>
                            )}
                        </div>
                        {activeTab === "Lend" && (
                            <Link href="/deposit-swap" className="text-xs text-muted-foreground flex items-center gap-1.5 hover:text-foreground transition-colors font-medium">
                                <span className="text-[10px]">⇄</span> Deposit Swap
                            </Link>
                        )}
                    </div>

                    <div className="bg-black/40 rounded-xl p-4 mb-4 border border-transparent hover:border-white/5 transition-colors group">
                        <div className="flex justify-between items-center mb-2">
                            <button
                                onClick={() => setIsTokenModalOpen(true)}
                                className="flex items-center gap-2 bg-[#27272a] hover:bg-[#323236] text-foreground px-3 py-2 rounded-lg transition-colors font-medium text-sm group/btn"
                            >
                                {selectedToken ? (
                                    <div className="flex items-center gap-2">
                                        <img src={selectedToken.logo} className="w-5 h-5 rounded-full" />
                                        <span>{selectedToken.symbol}</span>
                                    </div>
                                ) : (
                                    <span>Select token</span>
                                )}
                                <ChevronDown className="w-3 h-3 opacity-50 group-hover/btn:opacity-100 transition-opacity" />
                            </button>
                            <input
                                type="text"
                                placeholder="0"
                                disabled={isInputDisabled}
                                className={cn(
                                    "bg-transparent text-right text-2xl font-medium outline-none text-foreground placeholder:text-muted-foreground/30 w-32 group-focus-within:placeholder:text-muted-foreground/50",
                                    isInputDisabled && "cursor-not-allowed opacity-50"
                                )}
                            />
                        </div>
                        <div className="flex justify-between text-xs text-muted-foreground">
                            <span>Available collateral</span>
                            <span className="font-mono">{selectedToken ? `${balance.toFixed(4)} ${selectedToken.symbol}` : "$0.00"}</span>
                        </div>
                    </div>

                    <button 
                        disabled={isInputDisabled}
                        className={cn(
                            "w-full font-bold py-3.5 rounded-lg transition-colors text-sm mb-3",
                            isInputDisabled 
                                ? "bg-white/10 text-white/30 cursor-not-allowed" 
                                : "bg-white/90 hover:bg-white text-black"
                        )}
                    >
                        {activeTab === "Lend" ? "Supply" : "Borrow"}
                    </button>

                    <div className="flex justify-end">
                        <button className="text-[11px] text-muted-foreground flex items-center gap-1 hover:text-foreground transition-colors group">
                            Settings <Settings className="w-3 h-3 group-hover:rotate-90 transition-transform duration-500" />
                        </button>
                    </div>
                </div>

                <div className="w-full space-y-4">
                    <div className="flex flex-col md:flex-row justify-between items-end md:items-center gap-4">

                        <div className="flex gap-2">
                            <div className="flex bg-[#1f1f22] p-1 rounded-lg items-center">
                                <button
                                    onClick={() => setActivePoolType("Global")}
                                    className={cn(
                                        "px-4 py-1.5 rounded-md text-xs font-semibold transition-colors",
                                        activePoolType === "Global" ? "bg-[#27272a] text-foreground shadow-sm" : "text-muted-foreground hover:text-foreground font-medium"
                                    )}
                                >
                                    Global
                                </button>
                                <button
                                    onClick={() => setActivePoolType("Isolated")}
                                    className={cn(
                                        "px-4 py-1.5 rounded-md text-xs font-semibold transition-colors",
                                        activePoolType === "Isolated" ? "bg-[#27272a] text-foreground shadow-sm" : "text-muted-foreground hover:text-foreground font-medium"
                                    )}
                                >
                                    Isolated
                                </button>
                                <button
                                    onClick={() => {
                                        setActivePoolType("Native Stake");
                                        setActiveTab("Lend");
                                    }}
                                    className={cn(
                                        "px-4 py-1.5 rounded-md text-xs font-semibold transition-colors",
                                        activePoolType === "Native Stake" ? "bg-[#27272a] text-foreground shadow-sm" : "text-muted-foreground hover:text-foreground font-medium"
                                    )}
                                >
                                    Native Stake
                                </button>
                                <button
                                    onClick={() => setActivePoolType("E-Mode")}
                                    className={cn(
                                        "flex items-center gap-1.5 px-4 py-1.5 rounded-md text-xs font-medium transition-colors",
                                        activePoolType === "E-Mode" ? "bg-[#27272a] text-foreground shadow-sm" : "text-muted-foreground hover:text-foreground"
                                    )}
                                >
                                    e-mode <img src="/assets/icons/emode.svg" alt="e-mode" className="w-3 h-3 text-[#DCE85D]" />
                                </button>
                            </div>
                        </div>

                        <div className="absolute left-1/2 -translate-x-1/2 hidden md:flex items-center gap-3">
                            <span className={cn("text-sm font-medium transition-colors cursor-pointer", activeTab === "Lend" ? "text-foreground" : "text-muted-foreground")} onClick={() => setActiveTab("Lend")}>Lend</span>
                            {activePoolType === "Native Stake" ? (
                                <div className="opacity-50 cursor-not-allowed">
                                    <Tooltip content="Native stake is not available in borrow mode.">
                                        <button
                                            disabled
                                            className="w-11 h-6 rounded-full relative transition-colors duration-300 focus:outline-none border border-black/20 bg-[#DCE85D]"
                                        >
                                            <div className="absolute top-0.5 w-4 h-4 bg-black rounded-full shadow-sm left-0.5"></div>
                                        </button>
                                    </Tooltip>
                                </div>
                            ) : (
                                <button
                                    onClick={() => setActiveTab(activeTab === "Lend" ? "Borrow" : "Lend")}
                                    className={cn(
                                        "w-11 h-6 rounded-full relative transition-colors duration-300 focus:outline-none border border-black/20",
                                        activeTab === "Lend" ? "bg-[#DCE85D]" : "bg-[#E07A5F]"
                                    )}
                                >
                                    <div className={cn(
                                        "absolute top-0.5 w-4 h-4 bg-black rounded-full shadow-sm transition-transform duration-300",
                                        activeTab === "Lend" ? "left-0.5" : "left-[22px]"
                                    )}></div>
                                </button>
                            )}
                            <span className={cn("text-sm font-medium transition-colors cursor-pointer", activeTab === "Borrow" ? "text-foreground" : "text-muted-foreground")} onClick={() => setActiveTab("Borrow")}>Borrow</span>
                        </div>

                        <div className="flex gap-2">
                            <button className="p-2 rounded-lg text-muted-foreground hover:bg-white/5 hover:text-foreground transition-colors">
                                <Search className="w-4 h-4" strokeWidth={1.5} />
                            </button>
                            <button className="flex items-center gap-2 px-4 py-1.5 rounded-full bg-transparent text-xs font-medium text-foreground border border-white/20 hover:border-white/40 hover:bg-white/5 transition-all">
                                <Filter className="w-3 h-3" strokeWidth={1.5} />
                                All tokens
                                <ChevronDown className="w-3 h-3 opacity-50 ml-1" />
                            </button>
                        </div>
                    </div>

                    {activePoolType === "Native Stake" && <NativeStakeBanner />}
                    {activePoolType === "E-Mode" && <EmodeBanner />}
                    <AssetTable mode={activeTab === "Lend" ? "lend" : "borrow"} poolType={activePoolType} />
                </div>
            </main>

            <footer className="w-full border-t border-white/5 bg-[#09090b] py-4 px-6 mt-auto">
                <div className="flex justify-between items-center text-[11px] text-muted-foreground max-w-[1213px] mx-auto w-full">
                    <div className="flex items-center gap-2 opacity-50 hover:opacity-100 transition-opacity">
                        <div className="w-1.5 h-1.5 rounded-full bg-green-500/80"></div>
                        Powered by SolendX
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
