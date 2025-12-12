"use client";

import { useWallet } from "@solana/wallet-adapter-react";
import dynamic from "next/dynamic";
import { useEffect, useState } from "react";
import { cn } from "@/app/lib/utils";

const WalletMultiButton = dynamic(
  async () => (await import("@solana/wallet-adapter-react-ui")).WalletMultiButton,
  { ssr: false }
);

interface WalletButtonProps {
  onOpenSidebar: () => void;
}

export function WalletButton({ onOpenSidebar }: WalletButtonProps) {
  const { connected, publicKey } = useWallet();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) {
    return (
        <div className="h-[36px] w-[140px] bg-[#1f1f22] rounded-lg animate-pulse" />
    );
  }

  if (!connected || !publicKey) {
    return (
      <div className="wallet-adapter-dropdown">
        <WalletMultiButton style={{ 
            backgroundColor: 'transparent',
            color: 'white',
            height: '36px',
            borderRadius: '8px',
            border: '1px solid rgba(255,255,255,0.1)',
            fontWeight: 500,
            fontSize: '13px',
            fontFamily: 'var(--font-sans)',
            padding: '0 16px',
         }} />
      </div>
    );
  }

  return (
    <button 
      onClick={onOpenSidebar}
      className={cn(
        "flex items-center gap-2 px-3 py-1.5 h-[36px] rounded-lg border border-white/10 bg-transparent hover:bg-white/5 transition-all group",
        "text-sm font-medium text-white"
      )}
    >
      <div className="w-5 h-5 rounded flex items-center justify-center bg-[#DCE85D] text-black">
         <svg width="14" height="14" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M12 2L2 7L12 12L22 7L12 2Z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
            <path d="M2 17L12 22L22 17" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
            <path d="M2 12L12 17L22 12" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
         </svg>
      </div>
      
      <span>
        {publicKey.toBase58().slice(0, 4)}...{publicKey.toBase58().slice(-4)}
      </span>
    </button>
  );
}
