"use client";

import { createContext, useContext, useState, ReactNode } from "react";
import { Asset } from "@/app/lib/types";
import { WalletConnectModal } from "@/app/components/modals/WalletConnectModal";
import { SupplyModal } from "@/app/components/modals/SupplyModal";

interface ModalContextType {
  openWalletModal: () => void;
  openSupplyModal: (asset: Asset) => void;
  closeModals: () => void;
}

const ModalContext = createContext<ModalContextType | undefined>(undefined);

export function ModalProvider({ children }: { children: ReactNode }) {
  const [isWalletOpen, setIsWalletOpen] = useState(false);
  const [isSupplyOpen, setIsSupplyOpen] = useState(false);
  const [selectedAsset, setSelectedAsset] = useState<Asset | null>(null);

  const openWalletModal = () => setIsWalletOpen(true);
  const openSupplyModal = (asset: Asset) => {
    setSelectedAsset(asset);
    setIsSupplyOpen(true);
  };
  const closeModals = () => {
    setIsWalletOpen(false);
    setIsSupplyOpen(false);
    setSelectedAsset(null);
  };

  return (
    <ModalContext.Provider value={{ openWalletModal, openSupplyModal, closeModals }}>
      {children}
      <WalletConnectModal 
        isOpen={isWalletOpen} 
        onClose={() => setIsWalletOpen(false)} 
        onConnect={() => {
            setIsWalletOpen(false);
            console.log("Connected Phantom");
        }}
      />
      <SupplyModal 
        isOpen={isSupplyOpen} 
        onClose={() => setIsSupplyOpen(false)} 
        asset={selectedAsset} 
      />
    </ModalContext.Provider>
  );
}

export function useModals() {
  const context = useContext(ModalContext);
  if (context === undefined) {
    throw new Error("useModals must be used within a ModalProvider");
  }
  return context;
}
