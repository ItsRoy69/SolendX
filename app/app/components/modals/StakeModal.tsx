"use client";

import { Modal } from "@/app/components/ui/Modal";
import { useState } from "react";
import { ChevronDown, Settings, Rocket, AlertTriangle } from "lucide-react"; 
import { cn } from "@/app/lib/utils";

interface StakeModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export function StakeModal({ isOpen, onClose }: StakeModalProps) {
  const [activeTab, setActiveTab] = useState<"stake" | "unstake" | "instant">("stake");
  const [amount, setAmount] = useState("");

  return (
    <Modal isOpen={isOpen} onClose={onClose} title="" hideStyles={true}>
      <div className="bg-mfi-action-box-background shadow-lg rounded-lg p-1 w-full max-w-[480px]">
        <div className="flex flex-col items-center">
            <div className="bg-mfi-action-box-background p-2 md:p-3 text-bg-mfi-action-box-foreground w-full rounded-lg relative py-5 max-h-[480px]">
                
                {/* Header / Tabs */}
                <div className="mb-5">
                    <div className="flex flex-row items-center justify-between">
                        <div className="text-lg font-normal flex items-center justify-between w-full mb-2.5">
                            <div className="w-full flex justify-center">
                                <div role="group" dir="ltr" className="flex items-center justify-center gap-1 bg-mfi-action-box-background-dark p-1.5 rounded-md" tabIndex={0} style={{ outline: 'none' }}>
                                    <button 
                                        type="button" 
                                        data-state={activeTab === 'stake' ? 'on' : 'off'}
                                        onClick={() => setActiveTab('stake')}
                                        className="inline-flex items-center justify-center rounded-sm text-sm font-normal transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring disabled:pointer-events-none disabled:opacity-50 text-muted-foreground data-[state=on]:font-medium px-3 gap-1.5 data-[state=on]:bg-mfi-action-box-accent data-[state=on]:text-mfi-action-box-accent-foreground hover:bg-mfi-action-box-accent/50 capitalize h-[1.65rem]"
                                    >
                                        Stake
                                    </button>
                                    <button 
                                        type="button" 
                                        data-state={activeTab === 'unstake' ? 'on' : 'off'}
                                        onClick={() => setActiveTab('unstake')}
                                        className="inline-flex items-center justify-center rounded-sm text-sm font-normal transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring disabled:pointer-events-none disabled:opacity-50 text-muted-foreground data-[state=on]:font-medium px-3 gap-1.5 data-[state=on]:bg-mfi-action-box-accent data-[state=on]:text-mfi-action-box-accent-foreground hover:bg-mfi-action-box-accent/50 capitalize h-[1.65rem]"
                                    >
                                        <span>Unstake <span className="text-[11px] text-muted-foreground">(1-2 days)</span></span>
                                    </button>
                                    <button 
                                        type="button" 
                                        data-state={activeTab === 'instant' ? 'on' : 'off'}
                                        onClick={() => setActiveTab('instant')}
                                        className="inline-flex items-center justify-center rounded-sm text-sm font-normal transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring disabled:pointer-events-none disabled:opacity-50 text-muted-foreground data-[state=on]:font-medium px-3 gap-1.5 data-[state=on]:bg-mfi-action-box-accent data-[state=on]:text-mfi-action-box-accent-foreground hover:bg-mfi-action-box-accent/50 capitalize h-[1.65rem]"
                                    >
                                        <Rocket className="w-4 h-4" />
                                        Instant Unstake
                                    </button>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Input Section */}
                <div className="relative flex flex-col">
                    <div className="mb-5">
                        <div className="bg-background rounded-lg p-2.5">
                            <div className="flex justify-center gap-1 items-center font-medium text-3xl">
                                <div className="w-full flex-auto max-w-[162px]">
                                    {activeTab === 'stake' ? (
                                        <button className="relative inline-flex whitespace-nowrap rounded-md focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring disabled:pointer-events-none disabled:opacity-50 shadow h-9 bg-mfi-action-box-accent text-mfi-action-box-accent-foreground w-full font-normal text-left text-base items-center gap-2.5 transition-colors hover:bg-mfi-action-box-accent/80 justify-start py-6 px-3 xs:pr-2.5 xs:pl-3.5 xs:py-6 xs:justify-center">
                                            Select token
                                            <ChevronDown className="w-5 h-5 shrink-0" />
                                        </button>
                                    ) : (
                                        <div className="flex gap-3 w-full items-center">
                                            <img src="https://storage.googleapis.com/mrgn-public/mrgn-token-icons/LSTxxxnJzKDFSLr4dUkPcmCf5VyryEqzPLz5j4bpxFp.png" alt="Liquid Staking Token" width="30" height="30" className="rounded-full w-6 h-6" />
                                            <div className="flex flex-col gap-1 mr-auto xs:mr-0 min-w-14">
                                                <p className="leading-none text-sm text-white">LST</p>
                                            </div>
                                        </div>
                                    )}
                                </div>
                                <div className="flex-auto flex flex-col gap-0 items-end">
                                    <input 
                                        type="text" 
                                        className="flex w-full rounded-md border border-input px-3 transition-colors file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-muted-foreground/75 focus-visible:ring-ring disabled:cursor-not-allowed disabled:opacity-50 bg-transparent shadow-none min-w-[130px] h-auto py-0 pr-0 text-right outline-none focus-visible:outline-none focus-visible:ring-0 border-none text-base font-medium text-white" 
                                        placeholder="0" 
                                        value={amount}
                                        onChange={(e) => setAmount(e.target.value)}
                                    />
                                    {activeTab === 'stake' ? (
                                        <div className="text-xs text-muted-foreground mt-1 text-right pr-3">$0.00</div>
                                    ) : null}
                                </div>
                            </div>
                            {activeTab !== 'stake' && (
                                <ul className="flex flex-col gap-0.5 mt-2 text-xs w-full text-muted-foreground">
                                    <li className="flex justify-between items-center gap-1.5">
                                        <strong className="mr-auto font-normal">Wallet: </strong>
                                        <div className="flex space-x-1">
                                            <div className="text-white">0 LST</div>
                                            <button className="cursor-pointer border-b border-transparent transition text-mfi-action-box-highlight hover:border-mfi-action-box-highlight" disabled>MAX</button>
                                        </div>
                                    </li>
                                </ul>
                            )}
                        </div>
                    </div>

                    <div className="mb-5">
                        <div className="flex flex-col gap-6">
                            <dl className="grid grid-cols-2 gap-y-2 text-sm">
                                <dt className="text-muted-foreground">You will receive</dt>
                                <dd className="flex justify-end text-right items-center gap-2 text-white">
                                    {activeTab === 'stake' ? '- $LST' : '- SOL'}
                                </dd>
                            </dl>
                        </div>
                    </div>

                    {activeTab === 'unstake' && (
                        <div className="pb-6">
                            <div className="relative flex space-x-2 py-2.5 px-3.5 rounded-lg gap-1 text-sm bg-[#161008] text-[#F3BA63]">
                                <AlertTriangle className="w-4 h-4 shrink-0 translate-y-0.5" />
                                <div className="w-full">
                                    <div className="space-y-2.5 text-sm w-4/5">
                                        <p>This will withdraw and deactivate stake which will be available in your wallet and accessible at the end of the epoch.</p>
                                    </div>
                                </div>
                            </div>
                        </div>
                    )}

                    <div className="mb-3">
                        <button className="relative inline-flex gap-2 items-center justify-center whitespace-nowrap rounded-md text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring disabled:pointer-events-none disabled:opacity-50 bg-primary text-primary-foreground shadow hover:bg-primary/90 h-9 px-4 w-full py-5">
                            {activeTab === 'stake' ? 'Stake' : 'Unstake'}
                        </button>
                    </div>

                    <div className="flex items-center justify-between">
                        <div className="flex justify-between ml-auto">
                            <div className="flex justify-end gap-2 ml-auto">
                                <button className="text-xs text-muted-foreground gap-1 px-2 py-1 flex items-center rounded-full bg-mfi-action-box-accent hover:text-foreground/80">
                                    Settings <Settings className="w-3.5 h-3.5" />
                                </button>
                            </div>
                        </div>
                    </div>

                    <div>
                        <dl className="grid grid-cols-6 gap-y-2 pt-6 text-xs text-white">
                            <dt className="text-muted-foreground col-span-2">Supply</dt>
                            <dd className="flex justify-end text-right items-center gap-2 col-span-4 font-mono">15.96m</dd>
                            {activeTab === 'stake' && (
                                <>
                                    <dt className="text-muted-foreground col-span-2">Projected APY</dt>
                                    <dd className="flex justify-end text-right items-center gap-2 col-span-4 font-mono">6.65%</dd>
                                </>
                            )}
                            <dt className="text-muted-foreground col-span-2">Current Price</dt>
                            <dd className="flex justify-end text-right items-center gap-2 col-span-4 font-mono">1 $LST = 1.48 SOL</dd>
                            <dt className="text-muted-foreground col-span-2">Commission</dt>
                            <dd className="flex justify-end text-right items-center gap-2 col-span-4 font-mono">0%</dd>
                        </dl>
                    </div>
                </div>
            </div>
        </div>
      </div>
    </Modal>
  );
}
