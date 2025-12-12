"use client";

import { useState, useMemo } from "react";
import { Area, AreaChart, CartesianGrid, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";

export const StakingCalculator = () => {
    const [amount, setAmount] = useState("1000");
    const [duration, setDuration] = useState("5 years");
    const [price, setPrice] = useState("139");
    const [isUsd, setIsUsd] = useState(false);

    const parsedAmount = parseFloat(amount.replace(/,/g, '') || "0");
    const parsedPrice = parseFloat(price.replace(/,/g, '') || "0");
    const parsedDuration = parseInt(duration.split(" ")[0]) || 5;
    const apy = 0.0663;

    const finalAmountSol = parsedAmount * Math.pow(1 + apy, parsedDuration);
    
    const currentDisplayValue = isUsd ? parsedAmount * parsedPrice : parsedAmount;
    const projectedDisplayValue = isUsd ? finalAmountSol * parsedPrice : finalAmountSol;
    const currencyLabel = isUsd ? "USD" : "SOL";

    const chartData = useMemo(() => {
        const data = [];
        const steps = parsedDuration * 5;
        
        for (let i = 0; i <= steps; i++) {
            const year = i / 5;
            const valSol = parsedAmount * Math.pow(1 + apy, year);
            const val = isUsd ? valSol * parsedPrice : valSol;
            
            data.push({
                year: year,
                value: val,
                displayYear: year % 1 === 0 ? `${year} y` : "" 
            });
        }
        return data;
    }, [parsedAmount, parsedDuration, isUsd, parsedPrice]);

    const CustomTooltip = ({ active, payload, label }: any) => {
        if (active && payload && payload.length) {
            return (
                <div className="bg-[#1C1F22] border border-white/10 p-2 rounded text-xs text-white shadow-xl">
                    <p className="font-mono">
                        {payload[0].value.toLocaleString(undefined, { maximumFractionDigits: 2 })} {currencyLabel}
                    </p>
                </div>
            );
        }
        return null;
    };

  return (
    <div 
        className="rounded-xl shadow bg-card text-card-foreground w-full max-w-2xl mx-auto py-2 md:py-4 mt-20 mb-20 z-30 relative pointer-events-auto"
        style={{
            background: "radial-gradient(50% 50%, rgba(53, 64, 66, 0.24) 10%, rgb(15, 17, 17) 80%)"
        }}
    >
      <div className="flex flex-col space-y-1.5 p-6 pb-2">
        <h3 className="font-medium tracking-tight flex flex-col gap-4 items-center text-xl text-white">
          <div className="text-sm font-normal flex items-center gap-2">
            <label className={`text-sm font-normal leading-none transition-colors ${!isUsd ? "text-white" : "text-muted-foreground"}`}>SOL</label>
            <button 
                type="button" 
                role="switch" 
                aria-checked={isUsd}
                onClick={() => setIsUsd(!isUsd)}
                className={`peer inline-flex h-5 w-9 shrink-0 cursor-pointer items-center rounded-full border-2 border-transparent shadow-sm transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background disabled:cursor-not-allowed disabled:opacity-50 ${isUsd ? "bg-white" : "bg-[#1C1F22]"}`}
            >
              <span 
                className={`pointer-events-none block h-4 w-4 rounded-full shadow-lg ring-0 transition-transform ${isUsd ? "translate-x-4 bg-black" : "translate-x-0 bg-white"}`}
              ></span>
            </button> 
            <label className={`text-sm font-normal leading-none transition-colors ${isUsd ? "text-white" : "text-muted-foreground"}`}>USD</label>
          </div>
          <div className="text-center">
            Your <strong className="text-[#DCE85D]">{currentDisplayValue.toLocaleString(undefined, { maximumFractionDigits: 0 })}</strong> {currencyLabel} will grow to <strong className="text-[#DCE85D]">{projectedDisplayValue.toLocaleString(undefined, { maximumFractionDigits: 0 })}</strong> {currencyLabel} after {parsedDuration} years
          </div>
        </h3>
        <p className="text-sm sr-only">Calculate your potential yield by staking with mrgn validators and minting LST.</p>
      </div>

      <div className="p-6 pt-0 font-normal">
        <div className="flex aspect-video justify-center text-xs w-full h-[350px]">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={chartData} margin={{ top: 10, right: 10, left: 10, bottom: 0 }}>
                <defs>
                  <linearGradient id="fillStaked" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#DCE85D" stopOpacity={0.4}/>
                    <stop offset="95%" stopColor="#DCE85D" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#333" />
                <XAxis 
                    dataKey="year" 
                    tickFormatter={(val) => Number.isInteger(val) ? `${val} y` : ""}
                    ticks={Array.from({length: parsedDuration + 1}, (_, i) => i)}
                    axisLine={false}
                    tickLine={false}
                    tick={{ fill: '#666', fontSize: 12 }}
                    dy={10}
                    interval={0}
                />
                <Tooltip content={<CustomTooltip />} cursor={{ stroke: '#fff', strokeWidth: 1, strokeDasharray: '4 4' }} />
                <Area 
                    type="monotone" 
                    dataKey="value" 
                    stroke="#DCE85D" 
                    strokeWidth={2}
                    fill="url(#fillStaked)" 
                    activeDot={{ r: 6, fill: "#DCE85D", stroke: "#000", strokeWidth: 2 }}
                    animationDuration={500}
                />
            </AreaChart>
          </ResponsiveContainer>
        </div>
        
        <form className="flex flex-col md:flex-row text-left gap-4 pt-4 relative z-40 pointer-events-auto">
          <div className="space-y-1 w-full">
            <label className="text-sm font-normal leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70 text-muted-foreground">Amount to stake</label>
            <input 
              type="text" 
              className="flex h-9 w-full rounded-md border bg-transparent px-3 py-1 text-sm shadow-sm transition-colors file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-muted-foreground/75 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring disabled:cursor-not-allowed disabled:opacity-50 border-white/20 text-white" 
              value={amount}
              onChange={(e) => setAmount(e.target.value)}
            />
          </div>
          <div className="space-y-1 w-full">
            <label className="text-sm font-normal leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70 text-muted-foreground">Stake duration</label>
            <div className="relative">
                <select 
                    className="flex h-9 w-full items-center justify-between rounded-md bg-[#1C1F22] px-3 py-2 text-sm shadow-sm placeholder:text-muted-foreground focus:outline-none focus:ring-0 disabled:cursor-not-allowed disabled:opacity-50 appearance-none text-white border border-white/20"
                    value={duration}
                    onChange={(e) => setDuration(e.target.value)}
                >
                    {Array.from({length: 10}, (_, i) => i + 1).map(year => (
                        <option key={year} value={`${year} years`}>{year} years</option>
                    ))}
                </select>
                <div className="absolute right-3 top-2.5 pointer-events-none">
                    <svg width="15" height="15" viewBox="0 0 15 15" fill="none" xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 opacity-50"><path d="M4.93179 5.43179C4.75605 5.60753 4.75605 5.89245 4.93179 6.06819C5.10753 6.24392 5.39245 6.24392 5.56819 6.06819L7.49999 4.13638L9.43179 6.06819C9.60753 6.24392 9.89245 6.24392 10.0682 6.06819C10.2439 5.89245 10.2439 5.60753 10.0682 5.43179L7.81819 3.18179C7.73379 3.0974 7.61933 3.04999 7.49999 3.04999C7.38064 3.04999 7.26618 3.0974 7.18179 3.18179L4.93179 5.43179ZM10.0682 9.56819C10.2439 9.39245 10.2439 9.10753 10.0682 8.93179C9.89245 8.75606 9.60753 8.75606 9.43179 8.93179L7.49999 10.8636L5.56819 8.93179C5.39245 8.75606 5.10753 8.75606 4.93179 8.93179C4.75605 9.10753 4.75605 9.39245 4.93179 9.56819L7.18179 11.8182C7.35753 11.9939 7.64245 11.9939 7.81819 11.8182L10.0682 9.56819Z" fill="currentColor" fillRule="evenodd" clipRule="evenodd"></path></svg>
                </div>
            </div>
          </div>
          <div className="space-y-1 w-full">
            <label className="text-sm font-normal leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70 text-muted-foreground">Price prediction <span className="text-xs">($139)</span></label>
            <div className={`flex items-center gap-1 border rounded-md px-3 bg-transparent transition-colors ${isUsd ? "border-white/50" : "border-white/20"}`}>
              <span className="text-sm text-muted-foreground">$</span>
              <input 
                type="text" 
                className="flex h-9 w-full rounded-md bg-transparent py-1 text-sm shadow-sm transition-colors file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-muted-foreground/75 focus-visible:outline-none disabled:cursor-not-allowed disabled:opacity-50 text-white border-none outline-none" 
                value={price}
                onChange={(e) => setPrice(e.target.value)}
              />
            </div>
          </div>
        </form>
      </div>
    </div>
  );
};
