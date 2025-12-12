"use client";

import { Asset, MOCK_ASSETS } from "@/app/lib/types";
import { cn } from "@/app/lib/utils";
import { useModals } from "@/app/components/providers/ModalProvider";

export function AssetTable() {
  return (
    <div className="w-full bg-transparent">
      <div className="grid grid-cols-12 gap-4 px-6 py-3 text-[11px] font-medium text-muted-foreground/70 bg-transparent border-b border-white/5 uppercase tracking-wider">
        <div className="col-span-3 pl-4">Asset</div>
        <div className="col-span-1 text-right">Price</div>
        <div className="col-span-1 text-right">APY</div>
        <div className="col-span-1 text-right">Weight</div>
        <div className="col-span-2 text-right">Deposits</div>
        <div className="col-span-2 text-right">Global limit</div>
        <div className="col-span-1 text-right">Utilization</div>
        <div className="col-span-1"></div> 
      </div>

      <div className="divide-y divide-border/20">
        {MOCK_ASSETS.map((asset) => (
          <AssetRow key={asset.symbol} asset={asset} />
        ))}
      </div>
    </div>
  );
}

import Link from "next/link";
import { useRouter } from "next/navigation";

function AssetRow({ asset }: { asset: Asset }) {
  const { openSupplyModal } = useModals();
  const router = useRouter();


  const formatUSD = (val: number) =>
    new Intl.NumberFormat("en-US", {
      style: "currency",
      currency: "USD",
      minimumFractionDigits: val < 1 ? 4 : 2,
    }).format(val);

  const formatPercent = (val: number) =>
    new Intl.NumberFormat("en-US", {
      style: "percent",
      minimumFractionDigits: 2,
    }).format(val);

  const formatCompact = (val: number) =>
    new Intl.NumberFormat("en-US", {
      notation: "compact", 
      maximumFractionDigits: 2,
    }).format(val);


  const formatLimit = (val: number) => {
      if (val >= 1000000000) return (val / 1000000000).toFixed(2) + 'B';
      if (val >= 1000000) return (val / 1000000).toFixed(2) + 'M';
      return val.toLocaleString();
  }

  return (
    <div 
        className="group grid grid-cols-12 gap-4 px-6 py-4 items-center rounded-xl hover:bg-[#1f1f22] transition-all duration-200 cursor-pointer border-b border-white/5 hover:border-transparent" 
        onClick={() => router.push(`/banks/${asset.symbol}`)}
    >
      <div className="col-span-3 flex items-center gap-3 pl-2">
        <div className="relative h-7 w-7 overflow-hidden rounded-full bg-muted border border-white/10 shrink-0">
           <img
             src={asset.logo}
             alt={asset.symbol}
             className="h-full w-full object-cover"
             onError={(e) => (e.currentTarget.style.display = 'none')}
           />
        </div>
        <div className="text-[14px] font-medium text-foreground group-hover:text-[#DCE85D] transition-colors">{asset.symbol}</div>
      </div>

      <div className="col-span-1 text-right text-[13px] text-foreground">
        {asset.price < 0.01 ? formatUSD(asset.price) : `$${asset.price.toFixed(2)}`}
      </div>

      <div className="col-span-1 text-right">
        <div className="font-medium text-[13px] text-[#DCE85D]">{formatPercent(asset.lendingApy)}</div>
      </div>

      <div className="col-span-1 text-right text-[13px] text-muted-foreground">
        {formatPercent(asset.weight.initial)}
      </div>

      <div className="col-span-2 text-right">
         <div className="text-[13px] text-foreground">{formatCompact(asset.totalDeposited.usd)}</div>
         <div className="text-[11px] text-muted-foreground">{formatCompact(asset.totalDeposited.native)}</div>
      </div>

      <div className="col-span-2 text-right">
         <div className="text-[13px] text-foreground">{formatLimit(asset.totalDeposited.usd * 1.5)}</div>
         <div className="text-[11px] text-muted-foreground line-through decoration-muted-foreground/50">{formatLimit(asset.totalDeposited.usd * 1.2)}</div>
      </div>

      <div className="col-span-1 text-right text-[13px] text-foreground">
        {formatPercent(asset.utilization / 100)}
      </div>

      <div className="col-span-1 flex justify-end">
        <button 
            onClick={(e) => {
                e.preventDefault();
                e.stopPropagation();
                openSupplyModal(asset);
            }}
            className="h-8 px-4 rounded-lg bg-[#27272a] text-foreground text-[12px] font-medium hover:bg-white hover:text-black transition-all"
        >
          Supply
        </button>
      </div>
    </div>
  );
}
