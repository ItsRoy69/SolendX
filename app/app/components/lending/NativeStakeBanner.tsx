import { Plus } from "lucide-react";
import Link from "next/link";

export const NativeStakeBanner = () => {
  return (
    <div className="h-[143px] rounded-lg bg-gradient-to-br from-[#111518] to-[#2C363D] w-full">
      <div 
        className="flex items-center justify-between space-y-2 w-full h-full bg-cover bg-center px-8 rounded-lg" 
        style={{ backgroundImage: 'url("/assets/native-stake-header.png")' }}
      >
        <div className="space-y-3">
          <h2 className="flex items-center gap-2 text-3xl font-medium text-white">
            Native Stake Collateral
          </h2>
          <div className="text-muted-foreground">
            <div className="md:max-w-[400px] text-sm text-gray-400">
              Collateralize your native stake on any of the validators listed below.{" "}
              <a 
                target="_blank" 
                rel="noreferrer" 
                className="text-white border-b border-white/50 transition-colors hover:border-transparent" 
                href="https://do/staked-collateral"
              >
                Read the docs
              </a>{" "}
              for more information.
            </div>
          </div>
        </div>
        <Link href="/staked-assets/create">
          <button className="relative inline-flex gap-2 items-center justify-center whitespace-nowrap rounded-md text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring disabled:pointer-events-none disabled:opacity-50 bg-white text-black shadow hover:bg-white/90 h-9 px-4 py-2">
            <Plus className="w-4 h-4" />
            List your validator
          </button>
        </Link>
      </div>
    </div>
  );
};
