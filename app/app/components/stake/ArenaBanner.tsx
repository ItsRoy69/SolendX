import { LayoutGrid } from "lucide-react";
import Link from "next/link";

export const ArenaBanner = () => {
  return (
    <div className="flex flex-col items-center text-center space-y-6 max-w-3xl mx-auto mb-20">
      <div className="mb-2">
        <LayoutGrid className="w-12 h-12 text-white opacity-80" />
      </div>
      
      <h2 className="text-3xl font-medium text-white">
        LST in The Arena
      </h2>
      
      <p className="text-muted-foreground max-w-xl">
        The Arena is a permissionless trading platform that allows you to go levered long / short on any asset on Solana. With full support for LST as collateral.
      </p>

      <button className="bg-white text-black font-medium h-10 px-6 rounded hover:bg-white/90 transition-colors flex items-center gap-2 mt-4">
        <LayoutGrid className="w-4 h-4" />
        Enter The Arena
      </button>
    </div>
  );
};
