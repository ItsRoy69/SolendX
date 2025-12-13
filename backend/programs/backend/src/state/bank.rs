use anchor_lang::prelude::*;

#[account]
pub struct Bank {
    pub authority: Pubkey,
    pub mint: Pubkey,
    pub vault: Pubkey,
    pub total_deposits: u64,
    pub total_deposit_shares: u64,
    pub total_borrows: u64,
    pub total_borrow_shares: u64,
    pub liquidation_threshold: u64,
    pub liquidation_bonus: u64,
    pub close_ltv: u64,
    pub max_ltv: u64,
    pub last_updated: i64,
}

impl Bank {
    pub const LEN: usize = 8 + 32 + 32 + 32 + 8 + 8 + 8 + 8 + 8 + 8 + 8 + 8 + 8;
}
