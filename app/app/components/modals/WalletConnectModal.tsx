"use client";

import { Modal } from "@/app/components/ui/Modal";
import Image from "next/image";

interface WalletConnectModalProps {
  isOpen: boolean;
  onClose: () => void;
  onConnect: () => void;
}

export function WalletConnectModal({ isOpen, onClose, onConnect }: WalletConnectModalProps) {
  return (
    <Modal isOpen={isOpen} onClose={onClose} title="Connect Wallet">
      <div className="space-y-4">
        <p className="text-muted-foreground text-sm">
          Connect your wallet to start lending and earning yield.
        </p>
        
        <button 
          onClick={onConnect}
          className="w-full flex items-center justify-between p-4 rounded-xl border border-border bg-muted/20 hover:bg-muted/50 hover:border-primary/50 transition-all group"
        >
          <div className="flex items-center gap-3">
             <div className="w-10 h-10 relative">
                <img src="https://upload.wikimedia.org/wikipedia/commons/9/9a/Phantom_wallet_logo.png" alt="Phantom" className="object-contain" />
             </div>
             <span className="font-bold text-lg">Phantom</span>
          </div>
          <div className="text-xs font-mono text-muted-foreground group-hover:text-primary">Detected</div>
        </button>
        
        <div className="mt-4 text-xs text-center text-muted-foreground">
            By connecting, you agree to the Terms of Service.
        </div>
      </div>
    </Modal>
  );
}
