"use client";

import { X } from "lucide-react";
import { cn } from "@/app/lib/utils";
import { useState } from "react";

interface SettingsModalProps {
    isOpen: boolean;
    onClose: () => void;
}

export function SettingsModal({ isOpen, onClose }: SettingsModalProps) {
    const [activeTab, setActiveTab] = useState<"Transaction" | "Swap">("Transaction");
    const [txMethod, setTxMethod] = useState("Dynamic");
    const [txPriority, setTxPriority] = useState("Normal");
    const [feeCap, setFeeCap] = useState("Dynamic");
    const [slippageMode, setSlippageMode] = useState("Dynamic");

    if (!isOpen) return null;

    return (
        <div className="fixed inset-0 z-[100] flex items-center justify-center px-4">
            <div className="fixed inset-0 bg-black/60 backdrop-blur-[2px] transition-opacity" onClick={onClose} />

            <div className="relative w-full max-w-[420px] bg-[#09090b] rounded-xl border border-white/10 shadow-2xl overflow-hidden animate-in fade-in zoom-in-95 duration-200 p-6">
                
                <div className="flex items-center justify-between mb-6">
                    <h2 className="text-lg font-medium text-white">Settings</h2>
                    <div className="flex bg-[#18181b] rounded-lg p-1">
                        <button 
                            onClick={() => setActiveTab("Transaction")}
                            className={cn(
                                "px-3 py-1 text-xs font-medium rounded-md transition-all",
                                activeTab === "Transaction" ? "bg-[#27272a] text-white" : "text-muted-foreground hover:text-white"
                            )}
                        >
                            Transaction
                        </button>
                        <button 
                            onClick={() => setActiveTab("Swap")}
                            className={cn(
                                "px-3 py-1 text-xs font-medium rounded-md transition-all",
                                activeTab === "Swap" ? "bg-[#27272a] text-white" : "text-muted-foreground hover:text-white"
                            )}
                        >
                            Swap
                        </button>
                    </div>
                    <button onClick={onClose} className="absolute top-6 right-6 text-muted-foreground hover:text-white">
                        <X className="w-5 h-5" />
                    </button>
                </div>

                {activeTab === "Transaction" ? (
                    <div className="space-y-6">
                        <div className="space-y-2">
                            <div className="text-sm font-medium text-white">Transaction Method</div>
                            <div className="text-xs text-muted-foreground mb-3">Set the method you want to use to send your transaction.</div>
                            <div className="grid grid-cols-3 gap-2">
                                {["Dynamic", "RPC", "Bundles"].map((method) => (
                                    <button
                                        key={method}
                                        onClick={() => setTxMethod(method)}
                                        className={cn(
                                            "py-2 text-xs font-medium rounded-md border transition-all",
                                            txMethod === method 
                                                ? "bg-transparent border-[#DCE85D] text-white" 
                                                : "bg-[#18181b] border-transparent text-muted-foreground hover:bg-[#27272a]"
                                        )}
                                    >
                                        {method}
                                    </button>
                                ))}
                            </div>
                        </div>

                        <div className="space-y-2">
                            <div className="text-sm font-medium text-white">Transaction Priority</div>
                            <div className="text-xs text-muted-foreground mb-3">Set the priority of your transaction.</div>
                            <div className="grid grid-cols-3 gap-2">
                                {["Normal", "High", "Mamas"].map((priority) => (
                                    <button
                                        key={priority}
                                        onClick={() => setTxPriority(priority)}
                                        className={cn(
                                            "py-2 text-xs font-medium rounded-md border transition-all",
                                            txPriority === priority 
                                                ? "bg-transparent border-[#DCE85D] text-white" 
                                                : "bg-[#18181b] border-transparent text-muted-foreground hover:bg-[#27272a]"
                                        )}
                                    >
                                        {priority}
                                    </button>
                                ))}
                            </div>
                        </div>

                        <div className="space-y-2">
                            <div className="text-sm font-medium text-white">Priority Fee Cap</div>
                            <div className="text-xs text-muted-foreground mb-3">Set the maximum fee you are willing to pay for a transaction.</div>
                            <div className="grid grid-cols-2 gap-2 mb-2">
                                {["Manual", "Dynamic"].map((cap) => (
                                    <button
                                        key={cap}
                                        onClick={() => setFeeCap(cap)}
                                        className={cn(
                                            "py-2 text-xs font-medium rounded-md border transition-all",
                                            feeCap === cap 
                                                ? "bg-transparent border-[#DCE85D] text-white" 
                                                : "bg-[#18181b] border-transparent text-muted-foreground hover:bg-[#27272a]"
                                        )}
                                    >
                                        {cap}
                                    </button>
                                ))}
                            </div>
                            {feeCap === "Manual" && (
                                <div className="relative">
                                    <input 
                                        type="text" 
                                        defaultValue="0" 
                                        className="w-full bg-[#18181b] rounded-md py-2.5 px-4 text-sm text-white outline-none border border-transparent focus:border-white/10"
                                    />
                                    <span className="absolute right-4 top-1/2 -translate-y-1/2 text-xs text-muted-foreground">SOL</span>
                                </div>
                            )}
                        </div>
                    </div>
                ) : (
                    <div className="space-y-6">
                        <div className="space-y-4">
                            <div>
                                <div className="text-sm font-medium text-white mb-1">Slippage mode</div>
                                <div className="text-xs text-muted-foreground">Set a fixed slippage or let us calculate optimal slippage for you.</div>
                            </div>
                            
                            <div className="grid grid-cols-2 gap-2">
                                {["Dynamic", "Fixed"].map((mode) => (
                                    <button
                                        key={mode}
                                        onClick={() => setSlippageMode(mode)}
                                        className={cn(
                                            "py-2.5 text-sm font-medium rounded-lg border transition-all",
                                            slippageMode === mode 
                                                ? "bg-transparent border-[#DCE85D] text-white" 
                                                : "bg-[#18181b] border-transparent text-muted-foreground hover:bg-[#27272a] hover:text-white"
                                        )}
                                    >
                                        {mode}
                                    </button>
                                ))}
                            </div>

                             {slippageMode === "Fixed" && (
                                <div className="space-y-4 animate-in fade-in slide-in-from-top-1 duration-200">
                                    <div className="grid grid-cols-3 gap-2">
                                        <button className="bg-[#18181b] hover:bg-[#27272a] rounded-lg py-3 flex flex-col items-center gap-1 border border-transparent transition-all group">
                                            <span className="text-xs text-muted-foreground group-hover:text-white transition-colors">Low</span>
                                            <span className="text-sm font-bold text-white">0.5 %</span>
                                        </button>
                                        <button className="bg-transparent border border-[#DCE85D] rounded-lg py-3 flex flex-col items-center gap-1 transition-all">
                                            <span className="text-xs text-white">Normal</span>
                                            <span className="text-sm font-bold text-white">1 %</span>
                                        </button>
                                        <button className="bg-[#18181b] hover:bg-[#27272a] rounded-lg py-3 flex flex-col items-center gap-1 border border-transparent transition-all group">
                                            <span className="text-xs text-muted-foreground group-hover:text-white transition-colors">High</span>
                                            <span className="text-sm font-bold text-white">1.5 %</span>
                                        </button>
                                    </div>

                                    <div>
                                        <div className="text-sm font-medium text-white mb-2">Or set manually</div>
                                        <div className="relative">
                                            <input 
                                                type="text" 
                                                placeholder="0" 
                                                className="w-full bg-[#18181b] rounded-lg py-3 px-4 text-sm text-white outline-none border border-transparent focus:border-white/10 transition-colors placeholder:text-muted-foreground/30"
                                            />
                                            <span className="absolute right-4 top-1/2 -translate-y-1/2 text-sm text-muted-foreground">%</span>
                                        </div>
                                    </div>
                                </div>
                            )}
                        </div>
                    </div>
                )}

            </div>
        </div>
    );
}
