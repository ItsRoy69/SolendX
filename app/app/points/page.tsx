"use client";

import { PointsHero } from "../components/points/PointsHero";
import { PointsLeaderboard } from "../components/points/PointsLeaderboard";

export default function PointsPage() {
  return (
    <div className="flex flex-col min-h-[calc(100vh-64px)] w-full">
      <PointsHero />
      <PointsLeaderboard />
    </div>
  );
}
