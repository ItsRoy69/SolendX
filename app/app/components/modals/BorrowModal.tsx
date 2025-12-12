"use client";

import { Modal } from "@/app/components/ui/Modal";
import { Asset } from "@/app/lib/types";
import { useState } from "react";
import { cn } from "@/app/lib/utils";
import { Settings } from "lucide-react";

interface BorrowModalProps {
    isOpen: boolean;
    onClose: () => void;
    asset: Asset | null;
}

export function BorrowModal({ isOpen, onClose, asset }: BorrowModalProps) {
    const [amount, setAmount] = useState("");

    if (!asset) return null;

    return (
        <Modal isOpen={isOpen} onClose={onClose} title="" hideStyles={true}>
            <div className="flex flex-col items-center">
                <div className="w-full max-w-[480px] rounded-lg relative py-2 space-y-4 bg-mfi-action-box-background p-4 shadow-lg border border-white/5">


                    <div className="rounded-lg bg-mfi-action-box-background-dark p-2 pt-0 border border-white/5">
                        <div className="flex justify-center gap-1 items-center font-medium text-3xl">
                            <div className="w-full flex-auto max-w-[162px]">
                                <div className="flex gap-3 w-full items-center">
                                    <img src={asset.logo} alt={asset.symbol} className="rounded-full w-8 h-8" />
                                    <div className="flex flex-col gap-0.5">
                                        <p className="leading-none text-base text-foreground font-medium">{asset.symbol}</p>
                                        <p className="text-xs font-normal text-[#DCE85D]">{new Intl.NumberFormat('en-US', { style: 'percent', minimumFractionDigits: 2 }).format(asset.lendingApy)} APY</p>
                                    </div>
                                </div>
                            </div>
                            <div className="flex-auto flex flex-col gap-0 items-end">
                                <input
                                    type="text"
                                    placeholder="0"
                                    value={amount}
                                    onChange={(e) => setAmount(e.target.value)}
                                    className="bg-transparent border-none focus:outline-none text-4xl font-medium w-full text-right placeholder:text-muted/20 text-foreground p-0 m-0"
                                />
                                <div className="text-xs text-muted-foreground mt-1">$0.00</div>
                            </div>
                        </div>
                        <ul className="flex flex-col gap-0.5 mt-2 text-xs w-full text-muted-foreground border-white/5 pt-2">
                            <li className="flex justify-between items-center gap-1.5">
                                <strong className="font-normal text-muted-foreground">Max Borrow:</strong>
                                <div className="flex items-center gap-1">
                                    <span className="text-foreground font-normal">0 {asset.symbol}</span>
                                    <button className="text-[#DCE85D] hover:text-[#DCE85D]/80 text-xs uppercase font-normal">MAX</button>
                                </div>
                            </li>
                        </ul>
                    </div>

                    
                    <div className="flex justify-between col-span-2 border-white/5 text-muted-foreground/80">
                        <dt className="font-normal text-xs">Available collateral</dt>
                        <dd className="font-mono tracking-wide text-white text-sm">$0.00</dd>
                    </div>
                    <div className="h-1.5 w-full bg-[#000000] rounded-full"></div>
                    <button
                        className="w-full py-2 rounded-md font-medium text-sm transition-all disabled:bg-[#A1A1AA] disabled:text-[#3f3f46] disabled:cursor-not-allowed bg-[#fff] text-black hover:opacity-90 active:scale-[0.98]"
                    >
                        Borrow
                    </button>

                    <div className="flex justify-end">
                        <button className="flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-[#18181b] border border-white/10 hover:border-white/20 transition-colors text-xs font-medium text-muted-foreground hover:text-foreground">
                            Settings <Settings className="w-3.5 h-3.5" />
                        </button>
                    </div>

                    <dl className="grid grid-cols-2 gap-y-1 text-xs font-light leading-[20px] text-white">


                        <div className="contents">
                            <dt className="opacity-40">Total</dt>
                            <dd className="text-right">0 {asset.symbol}</dd>
                        </div>
                        <div className="contents">
                            <dt className="opacity-40">USD Value</dt>
                            <dd className="text-right">$0.00</dd>
                        </div>
                        <div className="contents">
                            <dt className="opacity-40">Lending Rate</dt>
                            <dd className="text-[#DCE85D] text-right">{new Intl.NumberFormat('en-US', { style: 'percent', minimumFractionDigits: 2 }).format(asset.lendingApy)}</dd>
                        </div>
                        <div className="contents">
                            <dt className="opacity-40">Health</dt>
                            <dd className="text-[#DCE85D] text-right">100.00%</dd>
                        </div>
                        <div className="contents">
                            <dt className="opacity-40">Pool size</dt>
                            <dd className="text-right">{Intl.NumberFormat('en-US', { notation: "compact", maximumFractionDigits: 2 }).format(asset.totalDeposited.native)}</dd>
                        </div>
                        <div className="contents">
                            <dt className="opacity-40">Type</dt>
                            <dd className="text-right">Global pool</dd>
                        </div>
                        <div className="contents">
                            <dt className="opacity-40">Oracle</dt>
                            <dd className="text-right flex items-center justify-end gap-1">
                                Pyth <img src="/pyth.png" alt="Pyth" className="w-4 h-4 rounded-full bg-white/10" onError={(e) => e.currentTarget.style.display = 'none'} />
                            </dd>
                        </div>
                    </dl>
                </div>
            </div>
        </Modal>
    );
}
