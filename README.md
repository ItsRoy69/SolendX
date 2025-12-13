# SolendX

SolendX is a cutting-edge decentralized lending, borrowing, and margin trading protocol built on the Solana blockchain. It offers a seamless user experience for managing digital assets, leveraging positions, and earning yield through lending and staking.

## Features

- **Lending & Borrowing**: Access global and isolated lending pools to earn interest or borrow assets.
- **Staking**: Integrated Native Stake functionality for direct SOL staking.
- **Looper**: Automated looping strategies to maximize yield and leverage exposure.
- **Deposit Swap**: Streamlined "Zap" functionality to swap tokens and deposit collateral in a single transaction.
- **Portfolio Management**: Comprehensive dashboard to track your net worth, positions, and health factor.
- **E-Mode**: Efficiency Mode for capital-efficient borrowing against correlated assets.
- **Modern UI/UX**: A responsive, dark-mode first interface built with the latest web standards.

## Tech Stack

### Frontend (`/app`)
- **Framework**: [Next.js 16](https://nextjs.org/) (App Router)
- **Library**: [React 19](https://react.dev/)
- **Styling**: [Tailwind CSS 4](https://tailwindcss.com/)
- **Icons**: [Lucide React](https://lucide.dev/)
- **Charts**: [Recharts](https://recharts.org/)
- **Solana SDK**: `@solana/web3.js`, `@solana/wallet-adapter-react`

### Smart Contract (`/backend` / `/program`)
- **Framework**: [Anchor](https://www.anchor-lang.com/)
- **Language**: Rust
- **Network**: Solana (Localnet/Devnet/Mainnet)

## Prerequisites

Before you begin, ensure you have the following installed:

- **Node.js**: v18.17.0 or higher
- **Yarn** or **pNPM**
- **Rust**: Latest stable version
- **Solana CLI**: v1.14.0 or higher
- **Anchor CLI**: v0.29.0 or higher

## Installation

### Clone the Repository

```bash
git clone https://github.com/ItsRoy69/SolendX.git
cd SolendX
```

### Frontend Setup

1. Navigate to the `app` directory:
   ```bash
   cd app
   ```

2. Install dependencies:
   ```bash
   npm install
   # or
   yarn install
   ```

3. Start the development server:
   ```bash
   npm run dev
   # or
   yarn dev
   ```

   Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

### Smart Contract Setup

1. Navigate to the program directory (labeled `backend` or `program`):
   ```bash
   cd backend
   ```

2. Install dependencies:
   ```bash
   yarn install
   ```

3. Build the Anchor program:
   ```bash
   anchor build
   ```

4. Run tests (requires local validator):
   ```bash
   anchor test
   ```

## Project Structure

```
SolendX/
├── app/                  # Frontend Next.js Application
│   ├── app/              # App Router Pages & Components
│   │   ├── banks/        # Lending Markets Logic
│   │   ├── looper/       # Leverage Loop Page
│   │   ├── stake/        # Staking Interface
│   │   └── ...
│   └── ...
├── backend/              # Anchor Smart Contract Workspace
│   ├── programs/         # Rust Smart Contracts
│   ├── tests/            # TypeScript Integration Tests
│   └── Anchor.toml       # Anchor Configuration
└── ...
```

## Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

## License

[MIT](LICENSE)
