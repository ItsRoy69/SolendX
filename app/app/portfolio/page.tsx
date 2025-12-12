"use client";

import { cn } from "@/app/lib/utils";
import { Info, Search } from "lucide-react";
import { useState } from "react";
import { EmodeModal } from "@/app/components/modals/EmodeModal";
import { Tooltip } from "@/app/components/ui/Tooltip";

export default function PortfolioPage() {
  const [activeTab, setActiveTab] = useState<"portfolio" | "analytics">("portfolio");
  const [showEmode, setShowEmode] = useState(false);

  return (
    <div className="w-full max-w-[1246px] mx-auto space-y-6 pt-10 text-sm">
      <EmodeModal isOpen={showEmode} onClose={() => setShowEmode(false)} />

      <div className="text-center space-y-1">
        <h1 className="text-3xl font-medium text-foreground tracking-tight">Portfolio</h1>
        <p className="text-muted-foreground text-base">Manage your solendx positions.</p>
      </div>

      <div className="bg-[#09090b] rounded-[1rem] border border-border/30 overflow-hidden relative shadow-2xl">
        <div className="p-6 space-y-6 bg-[#0e0e10]/50">
            
            <div className="flex justify-between items-center text-muted-foreground text-[13px]">
                <span className="font-medium">Account</span>
                <span className="flex items-center gap-2 hover:text-foreground cursor-pointer transition-colors">
                    Calculating rewards <span className="animate-spin text-[10px]">C</span>
                </span>
            </div>

            <div className="space-y-2">
                <div className="flex justify-between items-end">
                    <Tooltip content="Health factor is a numeric representation of the safety of your deposited assets against the borrowed assets and its underlying value.">
                        <div className="flex items-center gap-1.5 text-muted-foreground text-[13px] group cursor-help transition-colors hover:text-foreground">
                            Lend/borrow health factor
                            <Info className="w-3 h-3 group-hover:text-foreground" />
                        </div>
                    </Tooltip>
                    <div className="text-xl font-medium text-foreground">0%</div>
                </div>
                <div className="h-1.5 w-full bg-[#27272a] rounded-full overflow-hidden">
                    <div className="h-full bg-gradient-to-r from-[#DCE85D] to-[#DCE85D] w-0 rounded-full shadow-[0_0_10px_rgba(220,232,93,0.5)]"></div>
                </div>
            </div>

            <div className="grid grid-cols-4 gap-10 py-6 border-t border-b border-white/5">
                <StatItem 
                    label="Supplied" 
                    value="$0.00" 
                    subValue="+$0.00 (0.00%)" 
                    tooltip="Total value of assets supplied to the protocol."
                />
                <StatItem 
                    label="Borrowed" 
                    value="$0.00" 
                    subValue="+$0.00 (0.00%)" 
                    tooltip="Total value of assets borrowed from the protocol."
                />
                <StatItem 
                    label="Net value" 
                    value="$0.00" 
                    subValue="+$0.00 (0.00%)" 
                    tooltip="The value of your supplied assets minus the value of your borrowed assets."
                />
                <StatItem 
                    label="Net interest" 
                    value="$0.00" 
                    subValue="+$0.00 (0.00%)" 
                    tooltip="Net APY is the difference between the APY you earn on deposits and the APY you pay on borrows."
                />
            </div>
        </div>

        <div className="px-6 flex gap-6 border-b border-white/5 bg-[#0e0e10]/80 backdrop-blur-md sticky top-0 z-10">
            <button 
                onClick={() => setActiveTab("portfolio")}
                className={cn(
                    "py-4 text-[13px] font-medium transition-all relative",
                    activeTab === "portfolio" ? "text-foreground" : "text-muted-foreground hover:text-background-foreground"
                )}
            >
                Portfolio
                {activeTab === "portfolio" && <div className="absolute bottom-0 left-0 w-full h-[2px] bg-foreground rounded-t-full" />}
            </button>
            <button 
                onClick={() => setActiveTab("analytics")}
                className={cn(
                    "py-4 text-[13px] font-medium transition-all relative",
                    activeTab === "analytics" ? "text-foreground" : "text-muted-foreground hover:text-foreground"
                )}
            >
                Analytics
                {activeTab === "analytics" && <div className="absolute bottom-0 left-0 w-full h-[2px] bg-foreground rounded-t-full" />}
            </button>
        </div>

        {activeTab === "portfolio" ? (
            <div className="animate-in fade-in slide-in-from-bottom-2 duration-200">
                <div className="px-6 py-4">
                    <div className="flex items-center gap-4 text-[13px] text-muted-foreground">
                        <span className="flex items-center gap-1.5 opacity-60">
                            <span className="text-[14px]">⚡</span> e-mode inactive
                        </span>
                        <button 
                            onClick={() => setShowEmode(true)}
                            className="bg-[#1f1f22] text-foreground px-3 py-1.5 rounded-md text-[12px] font-medium hover:bg-[#27272a] transition-all border border-white/10 hover:border-white/20 flex items-center gap-2"
                        >
                            <Search className="w-3 h-3 text-muted-foreground" />
                            Explore e-mode pairs
                        </button>
                    </div>
                </div>

                <div className="grid grid-cols-2 gap-8 px-6 pb-12">
                    <div className="space-y-4">
                        <div className="flex justify-between items-center pb-2 border-b border-white/5">
                            <h3 className="text-lg font-medium text-foreground">Supplied</h3>
                            <span className="text-lg font-medium text-foreground tracking-tight">$0.00</span>
                        </div>
                        <div className="text-muted-foreground text-[13px] py-2 text-left">
                            No lending positions found. <span className="text-foreground border-b border-foreground/50 hover:border-foreground cursor-pointer transition-colors pb-0.5">Search the pools</span> to lend assets.
                        </div>
                    </div>

                    <div className="space-y-4">
                        <div className="flex justify-between items-center pb-2 border-b border-white/5">
                            <h3 className="text-lg font-medium text-foreground">Borrowed</h3>
                            <span className="text-lg font-medium text-foreground tracking-tight">$0.00</span>
                        </div>
                        <div className="text-muted-foreground text-[13px] py-2 text-left">
                           No borrow positions found. <span className="text-foreground border-b border-foreground/50 hover:border-foreground cursor-pointer transition-colors pb-0.5">Search the pools</span> and open a new borrow.
                        </div>
                    </div>
                </div>
            </div>
        ) : (
            <div className="p-12 text-center animate-in fade-in slide-in-from-bottom-2 duration-200">
                <div className="max-w-md mx-auto space-y-4">
                    <div className="w-16 h-16 bg-muted/10 rounded-full flex items-center justify-center mx-auto">
                        <div className="w-8 h-8 rounded-sm border-2 border-muted-foreground/30" />
                    </div>
                    <h3 className="text-lg font-medium text-foreground">Analytics View</h3>
                    <p className="text-muted-foreground text-sm">Detailed PnL analysis and historical performance tracking coming soon.</p>
                </div>
            </div>
        )}

      </div>
    </div>
  );
}

function StatItem({ label, value, subValue, tooltip }: { label: string, value: string, subValue: string, tooltip: string }) {
    return (
        <div className="space-y-3">
            <div className="text-[13px] text-muted-foreground font-medium">{label}</div>
            <div className="flex items-baseline gap-2">
                <div className="text-3xl font-medium text-foreground tracking-tight">{value}</div>
                <div className="flex items-center gap-1.5 text-[12px] text-muted-foreground">
                    <span>{subValue}</span>
                    <Tooltip content={tooltip}>
                        <Info className="w-3.5 h-3.5 cursor-help hover:text-foreground transition-colors" />
                    </Tooltip>
                </div>
            </div>
        </div>
    )
}
