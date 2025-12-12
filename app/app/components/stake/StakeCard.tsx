"use client";

import { ArrowRight, Check } from "lucide-react";
import Link from "next/link";
import { useState } from "react";
import { StakeModal } from "../modals/StakeModal";

export const StakeCard = () => {
  const [isStakeModalOpen, setIsStakeModalOpen] = useState(false);

  return (
    <>
      <div 
        className="rounded-xl shadow bg-card text-card-foreground w-full max-w-xl mx-auto py-2 md:py-4" 
        style={{
          background: "radial-gradient(50% 50%, rgba(53, 64, 66, 0.24) 10%, rgb(15, 17, 17) 80%)"
        }}
      >
        <div className="flex flex-col space-y-1.5 p-6 items-center text-center gap-3 pb-6">
          <svg width="56" height="56" viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M16 32C24.8366 32 32 24.8366 32 16C32 7.16344 24.8366 0 16 0C7.16344 0 0 7.16344 0 16C0 24.8366 7.16344 32 16 32Z" fill="#D9D9D9"></path>
            <path fillRule="evenodd" clipRule="evenodd" d="M9.8745 20.4139C9.93474 20.3477 10.0081 20.2948 10.0899 20.2586C10.1717 20.2223 10.2603 20.2036 10.3497 20.2035L25.0121 20.2155C25.0746 20.2157 25.1356 20.2339 25.1879 20.2681C25.2402 20.3022 25.2814 20.3509 25.3065 20.408C25.3317 20.4651 25.3397 20.5284 25.3296 20.59C25.3195 20.6516 25.2918 20.709 25.2497 20.7551L22.1273 24.1931C22.0671 24.2594 21.9936 24.3123 21.9118 24.3486C21.8299 24.3848 21.7413 24.4035 21.6517 24.4035L6.98971 24.3915C6.92727 24.3914 6.86621 24.3731 6.81395 24.339C6.76168 24.3048 6.72047 24.2562 6.69531 24.199C6.67015 24.1419 6.66211 24.0786 6.6722 24.017C6.68228 23.9554 6.71005 23.8981 6.75211 23.8519L9.8745 20.4139ZM25.2497 17.5519C25.2918 17.5981 25.3195 17.6554 25.3296 17.717C25.3397 17.7786 25.3317 17.8419 25.3065 17.899C25.2814 17.9562 25.2402 18.0048 25.1879 18.039C25.1356 18.0731 25.0746 18.0914 25.0121 18.0915L10.3501 18.1035C10.2606 18.1035 10.172 18.0848 10.0901 18.0486C10.0082 18.0123 9.93474 17.9594 9.8745 17.8931L6.75211 14.4531C6.71005 14.407 6.68228 14.3496 6.6722 14.288C6.66211 14.2264 6.67015 14.1631 6.69531 14.106C6.72047 14.0489 6.76168 14.0002 6.81395 13.9661C6.86621 13.9319 6.92727 13.9137 6.98971 13.9135L21.6521 13.9015C21.7416 13.9016 21.8301 13.9203 21.9119 13.9566C21.9938 13.9928 22.0671 14.0457 22.1273 14.1119L25.2497 17.5519ZM9.8745 7.81392C9.93474 7.7477 10.0081 7.69478 10.0899 7.65855C10.1717 7.62232 10.2603 7.60357 10.3497 7.60352L25.0121 7.61552C25.0746 7.61564 25.1356 7.6339 25.1879 7.66807C25.2402 7.70224 25.2814 7.75084 25.3065 7.80799C25.3317 7.86514 25.3397 7.92836 25.3296 7.98998C25.3195 8.0516 25.2918 8.10896 25.2497 8.15512L22.1273 11.5931C22.0671 11.6594 21.9936 11.7123 21.9118 11.7486C21.8299 11.7848 21.7413 11.8035 21.6517 11.8035L6.98971 11.7915C6.92727 11.7914 6.86621 11.7731 6.81395 11.739C6.76168 11.7048 6.72047 11.6562 6.69531 11.599C6.67015 11.5419 6.66211 11.4786 6.6722 11.417C6.68228 11.3554 6.71005 11.2981 6.75211 11.2519L9.8745 7.81392Z" fill="#080000"></path>
          </svg>
          <h3 className="font-medium tracking-tight text-lg md:text-xl">Stake your SOL with solendx validators<br className="hidden md:block" /> and mint our liquid staking token LST</h3>
          <p className="text-sm sr-only">Stake your SOL with solendx validators and mint our liquid staking token LST</p>
        </div>
        
        <div className="p-6 pt-0 font-normal flex flex-col items-center text-sm md:text-base">
          <ul className="space-y-2.5 mb-6 md:mb-8">
            <li className="flex items-center gap-1.5 text-muted-foreground">
              <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-[#DCE85D]"><path d="M5 12l5 5l10 -10"></path></svg>
              6.63% APY
            </li>
            <li className="flex items-center gap-1.5 text-muted-foreground">
              <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-[#DCE85D]"><path d="M5 12l5 5l10 -10"></path></svg>
              0% commissions
            </li>
            <li className="flex items-center gap-1.5 text-muted-foreground">
              <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-[#DCE85D]"><path d="M5 12l5 5l10 -10"></path></svg>
              Capture MEV rewards
            </li>
          </ul>
          <ul className="flex flex-col items-center md:items-start md:flex-row">
            <li className="text-muted-foreground md:mr-2 md:mb-2 text-xs md:text-sm">LST TVL</li>
            <li className="mb-4 md:mb-0 text-white font-mono">$17,949,402.25</li>
            <li className="text-muted-foreground md:mr-2 md:ml-4 md:mb-2 text-xs md:text-sm">LST Volume</li>
            <li className="text-white font-mono">$10,889.27</li>
          </ul>
        </div>

        <div className="items-center p-6 flex flex-col gap-4 pb-2 pt-2 md:pt-4">
          <div className="flex flex-row justify-center gap-4 w-full">
            <button 
              onClick={() => setIsStakeModalOpen(true)}
              className="relative inline-flex gap-2 items-center justify-center whitespace-nowrap text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring disabled:pointer-events-none disabled:opacity-50 bg-white text-black shadow hover:bg-white/90 h-10 rounded-md px-8 border-none flex-1" 
              type="button"
            >
              Stake
            </button>
            <button className="relative inline-flex gap-2 items-center justify-center whitespace-nowrap text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring disabled:pointer-events-none disabled:opacity-50 bg-[#1C1F22] text-white shadow-sm h-10 rounded-md px-8 flex-1" type="button">
              Unstake
            </button>
          </div>
          <button className="relative inline-flex gap-2 items-center justify-center whitespace-nowrap rounded-md text-sm transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring disabled:pointer-events-none disabled:opacity-50 underline-offset-4 h-9 px-4 py-2 text-muted-foreground font-normal underline hover:no-underline">
            Try our stake calculator
          </button>
        </div>
      </div>
      <StakeModal isOpen={isStakeModalOpen} onClose={() => setIsStakeModalOpen(false)} />
    </>
  );
};

