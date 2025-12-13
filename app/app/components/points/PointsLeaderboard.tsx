"use client";

import { cn } from "@/app/lib/utils";
import { Search, ArrowUpDown } from "lucide-react";

// Mock Data updated to resemble the screenshot values better
const MOCK_LEADERBOARD = [
    { rank: 1, address: "HAqt...8zfN", depositPoints: 6838390080.37, borrowPoints: 15558982613.38, referralPoints: 0, totalPoints: 22397372693.76 },
    { rank: 2, address: "kylesamani.sol", depositPoints: 6020735566.61, borrowPoints: 7229080112.93, referralPoints: 0, totalPoints: 13249815679.54 },
    { rank: 3, address: "Au6T...WhNh", depositPoints: 4875392485.53, borrowPoints: 5415318260.03, referralPoints: 0, totalPoints: 10290710745.57 },
    { rank: 4, address: "6Ueg...RSqB", depositPoints: 1349843775.08, borrowPoints: 4012161920.34, referralPoints: 0, totalPoints: 5362005695.42 },
    { rank: 5, address: "Br5A...1F3k", depositPoints: 9843775.08, borrowPoints: 12161920.34, referralPoints: 0, totalPoints: 22005695.42 },
    // Fill rest with generated users
    ...Array.from({ length: 15 }).map((_, i) => ({
        rank: i + 6,
        address: `8x${Math.random().toString(16).slice(2, 6)}...${Math.random().toString(16).slice(2, 6)}`,
        depositPoints: 1000000 + Math.random() * 9000000,
        borrowPoints: 500000 + Math.random() * 4500000,
        referralPoints: 0,
        totalPoints: 1500000 + Math.random() * 13500000,
    }))
];

export function PointsLeaderboard() {
  const formatNumber = (val: number) => {
      // Format with commas and exactly 2 decimal places
      return val.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
  };

  return (
    <div className="w-full max-w-[1213px] mx-auto px-4 md:px-6 pb-20">
      
      {/* Search Bar */}
      <div className="mb-8">
        <div className="relative w-full md:w-[400px]">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground/70" />
            <input 
                type="text" 
                placeholder="Search by wallet address, .sol domain, or rank.." 
                className="w-full bg-transparent border border-white/10 rounded-full py-2.5 pl-10 pr-4 text-sm text-foreground placeholder:text-muted-foreground/50 focus:outline-none focus:border-white/20 transition-colors"
            />
        </div>
      </div>

      <div className="w-full overflow-x-auto">
        <table className="w-full text-left text-sm border-collapse">
          <thead>
            <tr className="text-muted-foreground font-medium text-[13px] border-b border-white/5">
              <th className="py-4 pl-4 w-16 font-medium">Rank</th>
              <th className="py-4 font-medium">Address</th>
              <th className="py-4 text-right font-medium">Deposit Points</th>
              <th className="py-4 text-right font-medium">Borrow Points</th>
              <th className="py-4 text-right font-medium">Referral Points</th>
              <th className="py-4 pr-4 text-right font-bold text-white flex items-center justify-end gap-1 cursor-pointer hover:text-white/80 transition-colors">
                  <ArrowUpDown size={12} /> Total Points
              </th>
            </tr>
          </thead>
          <tbody className="divide-y divide-white/5">
            {MOCK_LEADERBOARD.map((user) => (
              <tr 
                key={user.rank} 
                className="group hover:bg-white/[0.02] transition-colors text-[13px]"
              >
                <td className="py-5 pl-4 font-medium text-white">
                    {user.rank === 1 && <span className="text-2xl">🥇</span>}
                    {user.rank === 2 && <span className="text-2xl">🥈</span>}
                    {user.rank === 3 && <span className="text-2xl">🥉</span>}
                    {user.rank > 3 && user.rank}
                </td>
                <td className="py-5 font-bold text-white group-hover:text-[#DCE85D] transition-colors">
                    {user.address}
                </td>
                <td className="py-5 text-right text-muted-foreground font-medium font-mono tracking-tight">
                    {formatNumber(user.depositPoints)}
                </td>
                 <td className="py-5 text-right text-muted-foreground font-medium font-mono tracking-tight">
                    {formatNumber(user.borrowPoints)}
                </td>
                 <td className="py-5 text-right text-muted-foreground font-medium font-mono tracking-tight">
                    {user.referralPoints === 0 ? "-" : formatNumber(user.referralPoints)}
                </td>
                <td className="py-5 pr-4 text-right font-bold text-white font-mono tracking-tight">
                    {formatNumber(user.totalPoints)}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
