"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowLeft, ExternalLink, Share2, Info, Copy, Settings, Check, Triangle } from "lucide-react";
import { useParams } from "next/navigation";
import { cn } from "@/app/lib/utils";
import { MOCK_ASSETS } from "@/app/lib/types";

const MetricCard = ({ title, value, subValue, subColor = "text-muted-foreground", valueColor = "text-foreground" }: any) => (
    <div className="bg-[hsl(204_13%_10%)] border border-[#181D20] !rounded-[calc(var(--radius)-4px)] p-6 flex flex-col justify-center items-center text-center h-[128px] w-full min-w-[240px] shadow-sm gap-1">
        <div className="flex items-center gap-1.5 text-muted-foreground/60 mb-1 text-[12px] font-medium tracking-wide">
            {title}
            <Info className="w-3 h-3 opacity-50 cursor-help hover:opacity-100 transition-opacity" />
        </div>
        <div className={cn("text-[30px] font-medium tracking-tight", valueColor)}>{value}</div>
        {subValue && (
            <div className={cn("text-[13px] mt-0.5 font-medium", subColor)}>{subValue}</div>
        )}
    </div>
);

export default function BankPage() {
    const params = useParams();
    const symbol = (params.symbol as string).toUpperCase();
    const asset = MOCK_ASSETS.find((a) => a.symbol === symbol) || MOCK_ASSETS[0];

    const [activeTab, setActiveTab] = useState("Lend");
    const [copied, setCopied] = useState("");

    const handleCopy = (text: string, label: string) => {
        navigator.clipboard.writeText(text);
        setCopied(label);
        setTimeout(() => setCopied(""), 2000);
    };

    return (
        <div className="flex flex-col min-h-screen items-center pb-20 w-full font-sans bg-[#0A0B0B]">

            <div className="w-full mb-8">
                <Link
                    href="/"
                    className="inline-flex items-center gap-2 text-xs font-bold text-foreground px-4 py-2 bg-[#0A0B0B] border border-[#181D20] rounded-[6px] hover:bg-white/5 transition-colors"
                >
                    <ArrowLeft className="w-3.5 h-3.5" />
                    Back to banks
                </Link>
            </div>

            <div className="w-full flex flex-col gap-[32px] max-w-[1440px]">

                <div className="w-full grid grid-cols-1 xl:grid-cols-[auto_1fr] gap-[48px] items-start">
                    <div className="flex items-start gap-6 px-1 min-w-[320px]">
                        <div className="w-[72px] h-[72px] rounded-full bg-[hsl(204_13%_10%)] border border-[#181D20] p-1 shrink-0">
                            <img src={asset.logo} className="w-full h-full rounded-full object-cover" />
                        </div>
                        <div className="pt-1">
                            <div className="flex items-center gap-4 mb-3">
                                <h1 className="text-[40px] font-bold text-foreground tracking-tight leading-none">{asset.symbol}</h1>
                                <div className="flex gap-2">
                                    <button className="p-2 rounded-full bg-[#0A0B0B] border border-[#181D20] hover:bg-white/5 transition-colors group">
                                        <ExternalLink className="w-4 h-4 text-muted-foreground group-hover:text-foreground transition-colors" />
                                    </button>
                                    <button className="p-2 rounded-full bg-[#0A0B0B] border border-[#181D20] hover:bg-white/5 transition-colors group">
                                        <Share2 className="w-4 h-4 text-muted-foreground group-hover:text-foreground transition-colors" />
                                    </button>
                                </div>
                            </div>

                            <div className="space-y-1.5 text-[13px]">
                                <div className="flex items-center gap-2 text-muted-foreground/60">
                                    <span>Price:</span>
                                    <span className="text-foreground font-mono">${asset.price.toFixed(4)}</span>
                                    <Info className="w-3 h-3 opacity-50" />
                                </div>
                                <div className="flex items-center gap-2 text-muted-foreground/60 group cursor-pointer hover:text-foreground transition-colors"
                                    onClick={() => handleCopy("2s37akK2eyBbp8DZgCm7RtsaEz8eJP3Nxd4urLHQv7yB", "bank")}
                                >
                                    <span>Bank:</span>
                                    <span className="underline decoration-muted-foreground/30 font-mono text-muted-foreground">2s37...v7yB</span>
                                    {copied === "bank" ? <Check className="w-3 h-3 text-green-500" /> : <Copy className="w-3 h-3 opacity-0 group-hover:opacity-100 transition-opacity" />}
                                </div>
                                <div className="flex items-center gap-2 text-muted-foreground/60 group cursor-pointer hover:text-foreground transition-colors"
                                    onClick={() => handleCopy("EPjFWdd5AufqSSqeM2qN1xzybapC8G4wEGGkZwyTDt1v", "mint")}
                                >
                                    <span>Mint:</span>
                                    <span className="underline decoration-muted-foreground/30 font-mono text-muted-foreground">EPjF...Dtlv</span>
                                    {copied === "mint" ? <Check className="w-3 h-3 text-green-500" /> : <Copy className="w-3 h-3 opacity-0 group-hover:opacity-100 transition-opacity" />}
                                </div>
                            </div>
                        </div>
                    </div>


                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-[32px] w-full">
                        <MetricCard
                            title="Total Deposits"
                            value="35.68m"
                            subValue="($35.67m)"
                        />
                        <MetricCard
                            title="Total Borrows"
                            value="24.4m"
                            subValue="($24.39m)"
                        />
                        <MetricCard
                            title="Utilization"
                            value="68.38%"
                            valueColor="text-foreground"
                        />
                        <MetricCard
                            title="Collateral Weight"
                            value="100%"
                            valueColor="text-foreground"
                        />
                        <MetricCard
                            title="Loan-to-Value"
                            value="90.91%"
                            valueColor="text-foreground"
                        />
                        <MetricCard
                            title="Interest Rates (APY)"
                            value={
                                <span className="flex items-center gap-2">
                                    <span className="text-[#DCE85D]">3.97%</span>
                                    <span className="text-muted-foreground/40 text-xl font-light">/</span>
                                    <span className="text-[#E07A5F]">5.87%</span>
                                </span>
                            }
                        />
                    </div>
                </div>

                <div className="w-full grid grid-cols-1 xl:grid-cols-[1fr_448px] gap-[32px] items-start">

                    <div className="bg-[hsl(204_13%_10%)] border border-[#181D20] !rounded-[calc(var(--radius)-4px)] p-6 w-full h-[450px] flex flex-col relative shadow-sm overflow-hidden">
                        <div className="flex justify-between items-start mb-6">
                            <div>
                                <h3 className="text-lg font-bold text-foreground mb-1.5">TVL</h3>
                                <p className="text-[13px] text-muted-foreground/60">This chart is a historical view of the total locked value in the bank.</p>
                            </div>

                            <div className="flex items-center bg-black/20 p-1 rounded-[10px] border border-[#181D20]">
                                <div className="flex items-center gap-2 px-3 border-r border-[#181D20] mr-1 h-6">
                                    <span className="text-[11px] text-muted-foreground font-bold uppercase tracking-wider">USD</span>
                                    <div className="w-8 h-4 bg-muted rounded-full relative cursor-pointer">
                                        <div className="absolute right-0.5 top-0.5 w-3 h-3 bg-white/40 rounded-full"></div>
                                    </div>
                                </div>
                                <div className="flex gap-0.5">
                                    <button className="px-3 py-1 rounded-[6px] bg-secondary text-[11px] font-bold text-foreground shadow-sm border border-[#181D20]">TVL</button>
                                    <button className="px-3 py-1 rounded-[6px] hover:bg-white/5 text-[11px] font-bold text-muted-foreground transition-colors">Rates</button>
                                    <button className="px-3 py-1 rounded-[6px] hover:bg-white/5 text-[11px] font-bold text-muted-foreground transition-colors">IR Curve</button>
                                </div>
                            </div>
                        </div>

                        <div className="flex-1 w-full relative pl-2">
                            <div className="absolute left-0 top-0 bottom-8 w-8 flex flex-col justify-between text-[11px] text-muted-foreground/40 font-mono text-right pr-2">
                                <span>60m</span>
                                <span>45m</span>
                                <span>30m</span>
                                <span>15m</span>
                                <span>0</span>
                            </div>

                            <div className="absolute left-10 right-0 top-2 bottom-8">
                                <svg className="w-full h-full overflow-visible" preserveAspectRatio="none">
                                    {[0.25, 0.5, 0.75, 1].map((opacity, i) => (
                                        <line
                                            key={i}
                                            x1="0"
                                            y1={`${(i + 1) * 25}%`}
                                            x2="100%"
                                            y2={`${(i + 1) * 25}%`}
                                            stroke="currentColor"
                                            className="text-white/5"
                                            strokeDasharray="0"
                                        />
                                    ))}

                                    <foreignObject x="-40" y="35%" width="20" height="100" className="overflow-visible">
                                        <div className="-rotate-90 text-[10px] font-bold text-muted-foreground/40 tracking-widest whitespace-nowrap">TOKENS</div>
                                    </foreignObject>

                                    <path
                                        d="M0,80 C50,78 100,75 150,75 C200,75 250,68 300,70 C350,72 400,70 450,70 C500,70 550,75 600,75 C650,75 700,72 750,72 C800,70 850,68 900,68"
                                        fill="none"
                                        stroke="#DCE85D"
                                        strokeWidth="2"
                                        vectorEffect="non-scaling-stroke"
                                    />

                                    <path
                                        d="M0,120 C50,118 100,116 150,115 C200,115 250,116 300,116 C350,116 400,118 450,118 C500,118 550,125 600,125 C650,125 700,125 750,122 C800,120 850,120 900,118"
                                        fill="none"
                                        stroke="#E07A5F"
                                        strokeWidth="2"
                                        vectorEffect="non-scaling-stroke"
                                    />
                                </svg>
                            </div>

                            <div className="absolute left-10 right-0 bottom-0 flex justify-between text-[11px] text-muted-foreground/40 font-mono pt-3 border-t border-white/5">
                                {["Nov 12", "Nov 15", "Nov 18", "Nov 21", "Nov 24", "Nov 27", "Nov 30", "Dec 3", "Dec 6", "Dec 9"].map((date) => (
                                    <span key={date}>{date}</span>
                                ))}
                            </div>
                        </div>

                        <div className="flex justify-center gap-6 mt-1 absolute bottom-6 left-1/2 -translate-x-1/2">
                            <div className="flex items-center gap-2 text-[11px] text-muted-foreground font-bold">
                                <div className="w-2.5 h-2.5 bg-[#DCE85D] rounded-[1px]"></div>
                                Total Deposits
                            </div>
                            <div className="flex items-center gap-2 text-[11px] text-muted-foreground font-bold">
                                <div className="w-2.5 h-2.5 bg-[#E07A5F] rounded-[1px]"></div>
                                Total Borrows
                            </div>
                        </div>
                    </div>

                    <div className="w-[448px]">
                        <div className="bg-[hsl(204_13%_10%)] border border-[#181D20] !rounded-[calc(var(--radius)-4px)] p-8 shadow-2xl min-h-[640px] flex flex-col relative sticky top-24">

                            <div className="flex items-center justify-between mb-8">
                                <div className="flex bg-black/20 p-1 rounded-[10px] border border-[#181D20]">
                                    <button
                                        onClick={() => setActiveTab("Lend")}
                                        className={cn(
                                            "px-8 py-2 rounded-[4px] text-[14px] font-medium transition-all",
                                            activeTab === "Lend" ? "bg-[#242B2D] text-[#FCFCFC] shadow-sm border border-[#181D20]" : "text-muted-foreground hover:text-foreground"
                                        )}
                                    >
                                        Lend
                                    </button>
                                    <button
                                        onClick={() => setActiveTab("Borrow")}
                                        className={cn(
                                            "px-8 py-2 rounded-[4px] text-[14px] font-medium transition-all",
                                            activeTab === "Borrow" ? "bg-[#242B2D] text-[#FCFCFC] shadow-sm border border-[#181D20]" : "text-muted-foreground hover:text-foreground"
                                        )}
                                    >
                                        Borrow
                                    </button>
                                </div>
                                <button className="text-xs text-muted-foreground flex items-center gap-1.5 hover:text-foreground transition-colors font-medium group">
                                    <div className="p-1 rounded bg-secondary group-hover:bg-white/10 transition-colors"><span className="text-[10px] block rotate-90">⇄</span></div>
                                    Deposit Swap
                                </button>
                            </div>

                            <div className="mb-4">
                                <div className="flex justify-between items-baseline mb-3 px-1">
                                    <div className="text-3xl font-medium text-foreground flex items-baseline gap-2">
                                        0 <span className="text-lg text-muted-foreground font-normal">{asset.symbol}</span>
                                    </div>
                                    <div className="text-sm text-foreground font-mono">$0.00</div>
                                </div>

                                <div className="bg-secondary/50 rounded-[12px] p-4 flex items-center justify-between border border-[#181D20] hover:border-white/10 transition-colors cursor-pointer group">
                                    <div className="flex items-center gap-3">
                                        <img src={asset.logo} className="w-10 h-10 rounded-full" />
                                        <div>
                                            <div className="font-bold text-base text-foreground group-hover:text-[#DCE85D] transition-colors">{asset.symbol}</div>
                                            <div className="text-[#DCE85D] text-xs font-bold mt-0.5">3.97% APY</div>
                                        </div>
                                    </div>
                                    <div className="text-right">
                                        <div className="text-sm font-bold text-foreground">0</div>
                                        <div className="text-[11px] text-muted-foreground font-medium mt-0.5">0 {asset.symbol} MAX</div>
                                    </div>
                                </div>
                            </div>

                            <div className="flex-1 min-h-[80px]">
                                <div className="text-[11px] text-muted-foreground/60 mb-2 ml-1 font-medium">Wallet:</div>
                                <div className="bg-[#1C1208]/80 border border-[#42200E] rounded-[8px] p-4 flex items-start gap-3 mb-6">
                                    <div className="mt-0.5 text-[#FFA500]"><Triangle className="w-4 h-4 fill-[#FFA500] stroke-none" /></div>
                                    <div className="flex-1">
                                        <div className="flex justify-between items-center mb-1">
                                            <h4 className="text-[#FFA500] text-[13px] font-bold">Warning</h4>
                                            <span className="text-[#6D391A] text-[10px] font-mono">Code 140</span>
                                        </div>
                                        <p className="text-[#CC8245] text-[12px] leading-relaxed">Insufficient {asset.symbol} in wallet.</p>
                                    </div>
                                </div>
                            </div>

                            <div className="flex justify-between text-[13px] text-muted-foreground mb-6 pt-5 border-t border-[#181D20]">
                                <span>Available collateral</span>
                                <span className="font-mono text-foreground">$0.00</span>
                            </div>

                            <button
                                disabled
                                className="w-full bg-[#303035] text-[#71717A] cursor-not-allowed font-bold py-4 rounded-[10px] transition-colors text-sm mb-4 border border-white/5"
                            >
                                Supply
                            </button>

                            <div className="flex justify-end mb-8">
                                <button className="text-[11px] text-muted-foreground flex items-center gap-1.5 hover:text-foreground transition-colors group bg-secondary pl-2.5 pr-1.5 py-1 rounded-md border border-transparent hover:border-white/10">
                                    Settings <Settings className="w-3.5 h-3.5 group-hover:rotate-90 transition-transform duration-500 text-muted-foreground" />
                                </button>
                            </div>

                            <div className="space-y-3 text-[12px] text-muted-foreground font-medium border-t border-[#181D20] pt-5 pb-2">
                                <div className="flex justify-between items-center">
                                    <span className="text-muted-foreground/60">Total</span>
                                    <span className="text-foreground font-bold">0 {asset.symbol}</span>
                                </div>
                                <div className="flex justify-between items-center">
                                    <span className="text-muted-foreground/60">USD Value</span>
                                    <span className="text-foreground font-mono">$0.00</span>
                                </div>
                                <div className="flex justify-between items-center">
                                    <span className="text-muted-foreground/60">Lending Rate</span>
                                    <span className="text-[#DCE85D] font-mono">3.97%</span>
                                </div>
                                <div className="flex justify-between items-center">
                                    <span className="text-muted-foreground/60">Health</span>
                                    <span className="text-[#DCE85D] font-mono">100.00%</span>
                                </div>
                                <div className="flex justify-between items-center">
                                    <span className="text-muted-foreground/60">Pool size</span>
                                    <span className="text-foreground font-bold">35.68m</span>
                                </div>
                                <div className="flex justify-between items-center">
                                    <span className="text-muted-foreground/60">Type</span>
                                    <span className="text-foreground font-medium">Global pool</span>
                                </div>
                                <div className="flex justify-between items-center">
                                    <span className="text-muted-foreground/60">Oracle</span>
                                    <div className="flex items-center gap-1 text-foreground font-bold">
                                        Pyth <ExternalLink className="w-3 h-3 text-muted-foreground" />
                                    </div>
                                </div>
                            </div>

                        </div>
                    </div>

                </div>
            </div></div>
    );
}
