export interface Asset {
  symbol: string;
  name: string;
  logo: string;
  price: number;
  lendingApy: number;
  borrowingApy: number;
  totalDeposited: {
    native: number;
    usd: number;
  };
  totalBorrowed: {
    native: number;
    usd: number;
  };
  globalLimit?: number;
  utilization: number;
  weight: {
    initial: number;
    maintenance: number;
  };
  validator?: string;
}

export const MOCK_ASSETS: Asset[] = [
  {
    symbol: "SOL",
    name: "Solana",
    logo: "https://raw.githubusercontent.com/solana-labs/token-list/main/assets/mainnet/So11111111111111111111111111111111111111112/logo.png",
    price: 145.20,
    lendingApy: 0.052,
    borrowingApy: 0.078,
    totalDeposited: { native: 1540000, usd: 223608000 },
    totalBorrowed: { native: 400000, usd: 58080000 },
    utilization: 26,
    weight: { initial: 0.8, maintenance: 0.9 }
  },
  {
    symbol: "USDC",
    name: "USD Coin",
    logo: "https://raw.githubusercontent.com/solana-labs/token-list/main/assets/mainnet/EPjFWdd5AufqSSqeM2qN1xzybapC8G4wEGGkZwyTDt1v/logo.png",
    price: 1.00,
    lendingApy: 0.081,
    borrowingApy: 0.112,
    totalDeposited: { native: 50000000, usd: 50000000 },
    totalBorrowed: { native: 42000000, usd: 42000000 },
    utilization: 84,
    weight: { initial: 1.0, maintenance: 1.0 }
  },
  {
    symbol: "LST",
    name: "Liquid Staking Token",
    logo: "https://raw.githubusercontent.com/solana-labs/token-list/main/assets/mainnet/LSTxxxnJzKDFslrjzjgxjjbjgbjbgjbgj/logo.png",
    price: 162.50,
    lendingApy: 0.065,
    borrowingApy: 0.09,
    totalDeposited: { native: 200000, usd: 32500000 },
    totalBorrowed: { native: 50000, usd: 8125000 },
    utilization: 25,
    weight: { initial: 0.75, maintenance: 0.85 }
  },
  {
    symbol: "BONK",
    name: "Bonk",
    logo: "https://arweave.net/hQiPZOsRZXGXBJd_82PhVdlM_hACsT_q6wqwf5cSY7I",
    price: 0.000024,
    lendingApy: 0.02,
    borrowingApy: 0.25,
    totalDeposited: { native: 500000000000, usd: 12000000 },
    totalBorrowed: { native: 100000000000, usd: 2400000 },
    utilization: 20,
    weight: { initial: 0.5, maintenance: 0.6 }
  },
  {
    symbol: "HELIUS",
    name: "Helius",
    logo: "https://raw.githubusercontent.com/solana-labs/token-list/main/assets/mainnet/So11111111111111111111111111111111111111112/logo.png",
    price: 147.60,
    lendingApy: 0.0662,
    borrowingApy: 0,
    totalDeposited: { native: 69420, usd: 10250000 },
    totalBorrowed: { native: 0, usd: 0 },
    utilization: 0,
    weight: { initial: 0.9, maintenance: 0.9 },
    validator: "heli...uBtk",
    globalLimit: 2500000
  },
  {
    symbol: "TEST01",
    name: "Test Validator",
    logo: "",
    price: 141.63,
    lendingApy: 0.0662,
    borrowingApy: 0,
    totalDeposited: { native: 5990, usd: 848670 },
    totalBorrowed: { native: 0, usd: 0 },
    utilization: 0,
    weight: { initial: 0.9, maintenance: 0.9 },
    validator: "nfGc...symm",
    globalLimit: 2500000
  },
  {
    symbol: "ALGO",
    name: "Algo",
    logo: "",
    price: 141.59,
    lendingApy: 0.0628,
    borrowingApy: 0,
    totalDeposited: { native: 2560, usd: 361890 },
    totalBorrowed: { native: 0, usd: 0 },
    utilization: 0,
    weight: { initial: 0.9, maintenance: 0.9 },
    validator: "abc1...VNVY",
    globalLimit: 2500000
  }
];
