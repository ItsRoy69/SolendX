import { StakeHero } from "@/app/components/stake/StakeHero";
import { StakeCard } from "@/app/components/stake/StakeCard";
import { StakingCalculator } from "@/app/components/stake/StakingCalculator";
import { ArenaBanner } from "@/app/components/stake/ArenaBanner";

export default function StakePage() {
  return (
    <div className="flex flex-col min-h-screen">
      <StakeHero />
      <StakeCard />
      <StakingCalculator />
      <ArenaBanner />
    </div>
  );
}
