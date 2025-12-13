import { useAnchorWallet, useConnection } from "@solana/wallet-adapter-react";
import { PublicKey } from "@solana/web3.js";
import { Program, AnchorProvider, BN, Idl } from "@coral-xyz/anchor";
import { useEffect, useState, useMemo, useCallback } from "react";
import idl from "../lib/idl.json";
import { Backend } from "../types/backend";

const programId = process.env.NEXT_PUBLIC_PROGRAM_ID;
if (!programId) {
    throw new Error("NEXT_PUBLIC_PROGRAM_ID is not defined");
}
const PROGRAM_ID = new PublicKey(programId);

export interface BankAccount {
    pubkey: PublicKey;
    mint: PublicKey;
    totalDeposits: number;
    totalBorrows: number;
}

export function useBank() {
    const { connection } = useConnection();
    const wallet = useAnchorWallet();
    const [banks, setBanks] = useState<BankAccount[]>([]);

    const provider = useMemo(() => {
        if (!wallet) return null;
        return new AnchorProvider(connection, wallet, { preflightCommitment: "processed" });
    }, [connection, wallet]);

    const program = useMemo(() => {
        if (!provider) return null;
        return new Program<Backend>(idl as unknown as Backend, provider);
    }, [provider]);

    const fetchBanks = useCallback(async () => {
        if (!program) return;
        try {
            const accounts = await program.account.bank.all();
            const parsed = accounts.map(acc => ({
                pubkey: acc.publicKey,
                mint: acc.account.mint as PublicKey,
                totalDeposits: (acc.account.totalDeposits as BN).toNumber() / 1e9,
                totalBorrows: (acc.account.totalBorrows as BN).toNumber() / 1e9,
            }));
            setBanks(parsed);
        } catch (err) {
            console.error("Failed to fetch banks", err);
        }
    }, [program]);

    const deposit = useCallback(async (amount: number, mint: PublicKey, bank: PublicKey) => {
        if (!program || !wallet) return;
        try {
            const amountBN = new BN(amount * 1e9);
            
            const tx = await program.methods
                .deposit(amountBN)
                .accounts({
                    mint,
                })
                .rpc();
            
            console.log("Deposit tx:", tx);
            await fetchBanks();
        } catch (err) {
            console.error("Deposit failed", err);
            throw err;
        }
    }, [program, wallet, fetchBanks]);

    const withdraw = useCallback(async (amount: number, mint: PublicKey, bank: PublicKey) => {
        if (!program || !wallet) return;
        try {
            const amountBN = new BN(amount * 1e9);
            const tx = await program.methods
                .withdraw(amountBN)
                .accounts({
                    mint,
                })
                .rpc();

            console.log("Withdraw tx:", tx);
            await fetchBanks();
        } catch (err) {
            console.error("Withdraw failed", err);
            throw err;
        }
    }, [program, wallet, fetchBanks]);

    const borrow = useCallback(async (amount: number, mint: PublicKey, bank: PublicKey) => {
        if (!program || !wallet) return;
        try {
            const amountBN = new BN(amount * 1e9);
            const tx = await program.methods
                .borrow(amountBN)
                .accounts({
                    mint,
                })
                .rpc();

            console.log("Borrow tx:", tx);
            await fetchBanks();
        } catch (err) {
            console.error("Borrow failed", err);
            throw err;
        }
    }, [program, wallet, fetchBanks]);

    const repay = useCallback(async (amount: number, mint: PublicKey, bank: PublicKey) => {
        if (!program || !wallet) return;
        try {
            const amountBN = new BN(amount * 1e9);
            const tx = await program.methods
                .repay(amountBN)
                .accounts({
                    mint,
                })
                .rpc();

            console.log("Repay tx:", tx);
            await fetchBanks();
        } catch (err) {
            console.error("Repay failed", err);
            throw err;
        }
    }, [program, wallet, fetchBanks]);

    return { banks, fetchBanks, deposit, withdraw, borrow, repay };
}
