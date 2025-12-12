"use client";

import { Modal } from "@/app/components/ui/Modal";

interface EmodeModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export function EmodeModal({ isOpen, onClose }: EmodeModalProps) {
  return (
    <Modal isOpen={isOpen} onClose={onClose} title="">
      <div className="flex flex-col items-center text-center space-y-6 p-4">
        <div className="bg-muted/20 p-1 rounded-lg flex text-xs font-medium">
            <button className="bg-muted text-foreground px-4 py-1.5 rounded-md shadow-sm">Explore</button>
            <button className="text-muted-foreground px-4 py-1.5 hover:text-foreground transition-colors">Strategies</button>
        </div>

        <div className="space-y-2">
            <h2 className="text-2xl font-medium text-foreground flex items-center justify-center gap-2">
                Explore <span className="text-[#DCE85D]">⚡</span> e-mode pairs
            </h2>
            <p className="text-muted-foreground text-sm max-w-xs mx-auto">
                View e-mode pairs and boosted weights.<br/>
                For more information <a href="#" className="underline hover:text-foreground">read the documentation</a>.
            </p>
        </div>

        <div className="flex items-center gap-3 text-lg text-foreground font-medium pt-2">
            <span className="text-muted-foreground font-normal">I would like to</span>
            
            <div className="relative group">
                <button className="flex items-center gap-2 border-b border-muted-foreground/30 pb-0.5 hover:border-foreground transition-colors">
                    borrow <span className="text-[10px] text-muted-foreground">▼</span>
                </button>
            </div>

            <div className="relative group">
                <button className="flex items-center gap-2 border-b border-muted-foreground/30 pb-0.5 hover:border-foreground transition-colors text-muted-foreground">
                    select a bank <span className="text-[10px]">▼</span>
                </button>
            </div>
        </div>
        
        <div className="h-4"></div>
      </div>
    </Modal>
  );
}
