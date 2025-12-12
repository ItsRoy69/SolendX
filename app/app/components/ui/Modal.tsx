"use client";

import { X } from "lucide-react";
import { useEffect, useState } from "react";
import { cn } from "@/app/lib/utils";

interface ModalProps {
  isOpen: boolean;
  onClose: () => void;
  title: string;
  children: React.ReactNode;
  hideStyles?: boolean;
}

export function Modal({ isOpen, onClose, title, children, hideStyles = false }: ModalProps) {
  const [show, setShow] = useState(isOpen);

  useEffect(() => {
    setShow(isOpen);
  }, [isOpen]);

  if (!show) return null;

  if (hideStyles) {
    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm animate-in fade-in duration-200">
             <div className="relative animate-in zoom-in-95 duration-200" onClick={(e) => e.stopPropagation()}>
                <button 
                    onClick={onClose} 
                    className="absolute top-0 right-[-2.5rem] text-muted-foreground hover:text-foreground transition-colors p-2"
                >
                    <X className="w-6 h-6" /> 
                </button>
                {children}
             </div>
        </div>
    )
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm animate-in fade-in duration-200">
      <div 
        className="w-full max-w-lg bg-[#09090b] border border-white/10 rounded-xl shadow-2xl overflow-hidden animate-in zoom-in-95 duration-200"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex justify-between items-center p-4">
           {title && <h2 className="text-lg font-semibold text-foreground">{title}</h2>}
           <button onClick={onClose} className="ml-auto text-muted-foreground hover:text-foreground transition-colors">
              <X className="w-5 h-5" />
           </button>
        </div>
        <div className="p-6 pt-0">{children}</div>
      </div>
    </div>
  );
}
