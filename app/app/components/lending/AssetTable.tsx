"use client";

import { Asset, MOCK_ASSETS } from "@/app/lib/types";
import { cn } from "@/app/lib/utils";
import { useModals } from "@/app/components/providers/ModalProvider";
import { Info } from "lucide-react";
import { Tooltip } from "@/app/components/ui/Tooltip";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useBank } from "@/app/hooks/useBank";
import { useEffect, useState } from "react";

interface AssetTableProps {
  mode: "lend" | "borrow";
  poolType: "Global" | "Isolated" | "Native Stake" | "E-Mode";
}

export function AssetTable({ mode, poolType }: AssetTableProps) {
  const { banks, fetchBanks } = useBank();
  const [assets, setAssets] = useState<Asset[]>(MOCK_ASSETS);

  useEffect(() => {
    fetchBanks();
  }, [fetchBanks]);

  useEffect(() => {
    if (banks.length > 0) {
      const newAssets = [...MOCK_ASSETS];
      if (banks.length > 0) {
         // Update SOL (index 0) with bank data if available
         newAssets[0] = {
             ...newAssets[0],
             totalDeposited: {
                 native: banks[0].totalDeposits,
                 usd: banks[0].totalDeposits * newAssets[0].price
             },
             totalBorrowed: {
                 native: banks[0].totalBorrows,
                 usd: banks[0].totalBorrows * newAssets[0].price
             }
         };
      }
      setAssets(newAssets);
    }
  }, [banks]);

  const showWeight = mode === "borrow" || poolType !== "Isolated";
  const isNativeStake = poolType === "Native Stake";

  let assetColSpan = "col-span-6";
  if (!showWeight) assetColSpan = "col-span-8";
  if (isNativeStake) assetColSpan = "col-span-4";
  if (poolType === "E-Mode") assetColSpan = "col-span-6";

  const priceColSpan = isNativeStake ? "col-span-3" : "col-span-2";
  const validatorColSpan = "col-span-3";

  return (
    <div className="w-full bg-transparent">

      <div className="grid grid-cols-24 gap-4 px-6 py-3 text-[11px] font-medium text-muted-foreground/70 bg-transparent border-b border-white/5 tracking-wider">
        <div className={`${assetColSpan} pl-4`}>Asset</div>

        <div className={`${priceColSpan} text-right flex justify-end items-center gap-1 group cursor-help`}>
          Price
          <Tooltip content="Real-time market price of the asset">
            <Info size={12} className="text-muted-foreground/50 group-hover:text-foreground/80 transition-colors" />
          </Tooltip>
        </div>

        {isNativeStake && (
          <div className={`${validatorColSpan} text-right flex justify-end items-center gap-1 group cursor-help`}>
             Validator
             <Tooltip content="The validator node this stake is delegated to">
               <Info size={12} className="text-muted-foreground/50 group-hover:text-foreground/80 transition-colors" />
             </Tooltip>
          </div>
        )}

        <div className="col-span-2 text-right flex justify-end items-center gap-1 group cursor-help">
          {isNativeStake ? "Total APY" : "APY"}
          <Tooltip content={mode === "lend" ? "Annual Percentage Yield earned on deposits" : "Annual Percentage Yield (Borrow Interest Rate)"}>
            <Info size={12} className="text-muted-foreground/50 group-hover:text-foreground/80 transition-colors" />
          </Tooltip>
        </div>

        {showWeight && (
        <div className="col-span-2 text-right flex justify-end items-center gap-1 group cursor-help">
          {mode === "lend" ? "Weight" : "LTV"}
          <Tooltip content={mode === "lend" ? "Collateral weight determines borrowing power" : "Loan-To-Value ratio: Maximum borrowing power against this collateral"}>
            <Info size={12} className="text-muted-foreground/50 group-hover:text-foreground/80 transition-colors" />
          </Tooltip>
        </div>
        )}

        <div className="col-span-3 text-right flex justify-end items-center gap-1 group cursor-help">
          {mode === "lend" ? "Deposits" : "Borrows"}
          <Tooltip content={mode === "lend" ? "Total value of assets deposited in the pool" : "Total amount of this asset currently borrowed"}>
            <Info size={12} className="text-muted-foreground/50 group-hover:text-foreground/80 transition-colors" />
          </Tooltip>
        </div>

        <div className="col-span-3 text-right flex justify-end items-center gap-1 group cursor-help">
          {mode === "lend" ? "Global limit" : "Available"}
          <Tooltip content={mode === "lend" ? "Maximum total deposits allowed for this asset" : "Total liquidity available for borrowing"}>
            <Info size={12} className="text-muted-foreground/50 group-hover:text-foreground/80 transition-colors" />
          </Tooltip>
        </div>

        {!isNativeStake && (
          <div className="col-span-3 text-right flex justify-end items-center gap-1 group cursor-help">
            Utilization
            <Tooltip content={mode === "lend" ? "Percentage of deposited assets currently borrowed" : "Percentage of pool currently borrowed"}>
              <Info size={12} className="text-muted-foreground/50 group-hover:text-foreground/80 transition-colors" />
            </Tooltip>
          </div>
        )}

        <div className="col-span-3"></div>
      </div>


      <div className="divide-y divide-border/20">
      <div className="divide-y divide-border/20">
        {assets.filter(a => isNativeStake ? !!a.validator : !a.validator).map((asset) => (
          <AssetRow 
            key={asset.symbol} 
            asset={asset} 
            mode={mode} 
            showWeight={showWeight} 
            assetColSpan={assetColSpan}
            poolType={poolType}
          />
        ))}
      </div>
      </div>
    </div>
  );
}

function AssetRow({ asset, mode, showWeight, assetColSpan, poolType }: { asset: Asset; mode: "lend" | "borrow"; showWeight: boolean; assetColSpan: string; poolType: string }) {
  const { openSupplyModal, openBorrowModal } = useModals(); 
  console.log("AssetRow Modals:", { openSupplyModal, openBorrowModal });
  const router = useRouter();

  const formatUSD = (val: number) =>
    new Intl.NumberFormat("en-US", {
      style: "currency",
      currency: "USD",
      minimumFractionDigits: val < 0.01 ? 6 : 2,
      maximumFractionDigits: val < 0.01 ? 6 : 2,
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

  const isLend = mode === "lend";

  const apyValue = isLend ? asset.lendingApy : asset.borrowingApy;

  const apyColor = isLend
    ? (apyValue > 0.01 ? "text-[#DCE85D]" : "text-foreground")
    : (apyValue < 0.05 ? "text-[#DCE85D]" : "text-[#E0A64E]");

  const weightValue = asset.weight.initial;

  const amountNative = isLend ? asset.totalDeposited.native : asset.totalBorrowed.native;
  const amountUSD = isLend ? asset.totalDeposited.usd : asset.totalBorrowed.usd;

  const limitNative = isLend
    ? (asset.globalLimit || asset.totalDeposited.native * 1.5)
    : (asset.totalDeposited.native - asset.totalBorrowed.native);

  const limitUSD = isLend
    ? (asset.totalDeposited.usd * 1.5)
    : (asset.totalDeposited.usd - asset.totalBorrowed.usd);

  return (
    <div
      className="group grid grid-cols-24 gap-4 px-6 py-4 items-center rounded-xl hover:bg-[#1f1f22] transition-all duration-200 cursor-pointer border-b border-white/5 hover:border-transparent"
      onClick={() => router.push(`/banks/${asset.symbol}`)}
    >

      <div className={`${assetColSpan} flex items-center gap-3 pl-2`}>
        <div className="relative h-7 w-7 overflow-hidden rounded-full bg-muted border border-white/10 shrink-0">
          {asset.logo ? (
            <img
              src={asset.logo}
              alt={asset.symbol}
              className="h-full w-full object-cover"
              onError={(e) => (e.currentTarget.style.display = 'none')}
            />
          ) : (
            <div className="flex h-full w-full items-center justify-center bg-gray-800 text-[10px] font-bold text-gray-400">
              {asset.symbol.substring(0, 1)}
            </div>
          )}
        </div>
        <div className="flex items-center gap-2">

          <div className="text-[14px] font-medium text-foreground group-hover:text-[#DCE85D] transition-colors">{asset.symbol}</div>

          {isLend && ["JitoSOL", "mSOL", "LST", "jupSOL"].includes(asset.symbol) && (
            <div className="hidden lg:block px-1.5 py-0.5 rounded bg-[#1f2937]/50 text-[10px] text-[#3b82f6] border border-[#1e3a8a]/30 font-medium">
              {(apyValue * 100).toFixed(2)}% APY
            </div>
          )}
        </div>
      </div>


      <div className={`${poolType === "Native Stake" ? "col-span-3" : "col-span-2"} text-right text-[13px] text-foreground flex items-center justify-end gap-1.5`}>
        {formatUSD(asset.price)}

        <div className="w-3 h-3 rounded-full border border-white/20 flex items-center justify-center opacity-50">
          <span className="text-[8px]">P</span>
        </div>
      </div>


      {poolType === "Native Stake" && (
        <div className="col-span-3 text-right text-[13px] text-foreground font-mono">
          {asset.validator}
        </div>
      )}


      <div className="col-span-2 text-right">
        <div className={`font-medium text-[13px] ${apyColor}`}>
          {formatPercent(apyValue)}
        </div>
      </div>


      {showWeight && (
      <div className="col-span-2 text-right text-[13px] text-foreground">
        {formatPercent(weightValue)}
      </div>
      )}


      <div className="col-span-3 text-right">
        <div className="text-[13px] text-foreground">{formatCompact(amountNative)}</div>
        <div className="text-[11px] text-muted-foreground">${formatCompact(amountUSD)}</div>
      </div>


      <div className="col-span-3 text-right">
        <div className="text-[13px] text-foreground">{formatCompact(limitNative)}</div>
        <div className="text-[11px] text-muted-foreground">{isLend ? '$' + formatCompact(limitUSD) : '$' + formatCompact(limitUSD)}</div>
      </div>


      {poolType !== "Native Stake" && (
         <div className="col-span-3 text-right text-[13px] text-foreground">
           {formatPercent(asset.utilization / 100)}
         </div>
      )}


      <div className="col-span-3 flex justify-end">
        <button
          onClick={(e) => {
            e.preventDefault();
            e.stopPropagation();
            if (isLend) {
              openSupplyModal(asset);
            } else {
              openBorrowModal(asset);
            }
          }}
          className="h-8 px-4 rounded-lg bg-[#27272a] text-foreground text-[12px] font-medium hover:bg-white hover:text-black transition-all border border-transparent hover:border-white/20"
        >
          {isLend ? "Supply" : "Borrow"}
        </button>
      </div>
    </div>
  );
}
