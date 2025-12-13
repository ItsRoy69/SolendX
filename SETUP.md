# SolendX Setup Guide

This guide describes how to set up the SolendX project locally from a fresh clone.

## 1. Prerequisites

Ensure you have the following installed:
*   **Node.js** (v18+)
*   **Rust** (Stable)
*   **Solana CLI** (v1.16+)
*   **Anchor CLI** (v0.29+)
*   **Yarn**

> **Windows Users**: It is **highly recommended** to use WSL2 (Ubuntu) for the backend setup to avoid permission errors.

## 2. Clone the Repository

```bash
git clone https://github.com/ItsRoy69/SolendX.git
cd SolendX
```

## 3. Backend Setup

The backend is built with Anchor. You can deploy it to **Localnet** (local simulator) or **Devnet** (public testnet).

### Option A: Localnet (Standard)
1.  Navigate to backend: `cd backend`
2.  Start local validator: `solana-test-validator` (Keep running in a separate terminal)
3.  Build: `anchor build`
4.  Get Program ID: `solana address -k target/deploy/backend-keypair.json`
5.  Update `lib.rs` and `Anchor.toml` with this new ID if it changed.
6.  Deploy: `anchor deploy`

### Option B: Devnet (Easier)
1.  Configure Solana: `solana config set --url devnet`
2.  Fund your wallet: Visit [faucet.solana.com](https://faucet.solana.com/) to get Devnet SOL.
3.  Navigate to backend: `cd backend`
4.  Build: `anchor build`
5.  Deploy: `anchor deploy`
6.  **Sync IDL**: Run `npm run sync-idl` in the `app` directory to copy the new program definition.
7.  Note the Program ID output.

## 4. Frontend Setup

1.  Navigate to app: `cd ../app` (or `cd app` from root)
2.  Install dependencies: `npm install`
3.  **Environment Variables**:
    *   Copy example: `cp env-example .env.local`
    *   Edit `.env.local`:
        *   `NEXT_PUBLIC_SOLANA_NETWORK`: Set to `localnet` or `devnet` based on your backend choice.
        *   `NEXT_PUBLIC_SOLANA_RPC_URL`: `http://127.0.0.1:8899` for Localnet, or `https://api.devnet.solana.com` for Devnet.
        *   `NEXT_PUBLIC_PROGRAM_ID`: The Program ID from the deploy step.
4.  **Sync IDL**: If you haven't already, run `npm run sync-idl` to update the contract definition.
5.  Run the app: `npm run dev`
6.  Open `http://localhost:3000`.

## 5. Troubleshooting

*   **Windows "Access Denied"**: Use WSL2 or switch to Devnet.
*   **"No program found"**: Ensure `NEXT_PUBLIC_PROGRAM_ID` matches your deployed program exactly.
