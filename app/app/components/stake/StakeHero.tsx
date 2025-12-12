import Link from "next/link";

export const StakeHero = () => {
  return (
    <div className="flex flex-col items-center text-center space-y-6 max-w-4xl mx-auto mt-10 mb-16">
      <h1 className="text-4xl md:text-5xl font-medium tracking-tight text-white">
        Stake and Earn Instantly
      </h1>
      
      <div className="space-y-4 text-muted-foreground text-base md:text-lg max-w-2xl">
        <p>
          <span className="text-[#DCE85D]">Earn extra yield</span> and <span className="text-[#DCE85D]">compound your returns</span> in just a few clicks. Lend and borrow against your position, stay flexible, and engage with the <span className="text-[#DCE85D]">best opportunities in DeFi</span>.
        </p>
        <p>
          By staking your crypto with solendx, you earn yield instantly to grow your portfolio faster.
        </p>
      </div>
    </div>
  );
};
