"use client";

import { createContext, useContext, useState, ReactNode } from "react";
import { Asset } from "@/app/lib/types";
import { WalletConnectModal } from "@/app/components/modals/WalletConnectModal";
import { SupplyModal } from "@/app/components/modals/SupplyModal";
import { BorrowModal } from "@/app/components/modals/BorrowModal";

interface ModalContextType {
  openWalletModal: () => void;
  openSupplyModal: (asset: Asset) => void;
  openBorrowModal: (asset: Asset) => void;
  closeModals: () => void;
}

const ModalContext = createContext<ModalContextType | undefined>(undefined);

export function ModalProvider({ children }: { children: ReactNode }) {
  const [isWalletOpen, setIsWalletOpen] = useState(false);
  const [isSupplyOpen, setIsSupplyOpen] = useState(false);
  const [isBorrowOpen, setIsBorrowOpen] = useState(false);
  const [selectedAsset, setSelectedAsset] = useState<Asset | null>(null);

  const openWalletModal = () => setIsWalletOpen(true);
  const openSupplyModal = (asset: Asset) => {
    setSelectedAsset(asset);
    setIsSupplyOpen(true);
  };
  const openBorrowModal = (asset: Asset) => {
    setSelectedAsset(asset);
    setIsBorrowOpen(true);
  };
  const closeModals = () => {
    setIsWalletOpen(false);
    setIsSupplyOpen(false);
    setIsBorrowOpen(false);
    setSelectedAsset(null);
  };

  return (
    <ModalContext.Provider value={{ openWalletModal, openSupplyModal, openBorrowModal, closeModals }}>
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
      <BorrowModal
        isOpen={isBorrowOpen}
        onClose={() => setIsBorrowOpen(false)}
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
