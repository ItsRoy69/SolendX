use anchor_lang::prelude::*;
use anchor_spl::token::{self, Mint, Token, TokenAccount, Transfer};
use crate::state::Bank;

#[derive(Accounts)]
pub struct Withdraw<'info> {
    #[account(mut)]
    pub signer: Signer<'info>,

    #[account(
        mut,
        seeds = [b"bank", mint.key().as_ref()],
        bump
    )]
    pub bank: Account<'info, Bank>,

    pub mint: Account<'info, Mint>,

    #[account(
        mut,
        seeds = [b"treasury", bank.key().as_ref()],
        bump
    )]
    pub treasury: Account<'info, TokenAccount>,

    #[account(
        mut,
        associated_token::mint = mint,
        associated_token::authority = signer,
    )]
    pub user_token_account: Account<'info, TokenAccount>,

    pub token_program: Program<'info, Token>,
}

pub fn process_withdraw(ctx: Context<Withdraw>, amount: u64) -> Result<()> {
    let bank = &mut ctx.accounts.bank;

    // Simplified: withdrawal based on exact amount, logic for shares conversion handles underlying value
    let shares = if bank.total_deposits == 0 {
        amount // Should not happen if checking liquidity
    } else {
        (amount as u128)
            .checked_mul(bank.total_deposit_shares as u128)
            .unwrap()
            .checked_div(bank.total_deposits as u128)
            .unwrap()
            .try_into()
            .unwrap()
    };
    
    require!(bank.total_deposits >= amount, CustomError::InsufficientLiquidity);

    bank.total_deposits -= amount;
    bank.total_deposit_shares -= shares;

    let bank_key = bank.key();
    let seeds = &[
        b"treasury",
        bank_key.as_ref(),
        &[ctx.bumps.treasury],
    ];
    let signer_seeds = &[&seeds[..]];

    let cpi_accounts = Transfer {
        from: ctx.accounts.treasury.to_account_info(),
        to: ctx.accounts.user_token_account.to_account_info(),
        authority: ctx.accounts.treasury.to_account_info(),
    };
    let cpi_program = ctx.accounts.token_program.to_account_info();
    let cpi_ctx = CpiContext::new_with_signer(cpi_program, cpi_accounts, signer_seeds);
    
    token::transfer(cpi_ctx, amount)?;

    Ok(())
}

#[error_code]
pub enum CustomError {
    #[msg("Insufficient Liquidity in Bank")]
    InsufficientLiquidity,
}
