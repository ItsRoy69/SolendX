use anchor_lang::prelude::*;
use anchor_spl::token::{self, Mint, Token, TokenAccount, Transfer};
use crate::state::Bank;

#[derive(Accounts)]
pub struct Borrow<'info> {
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
    pub system_program: Program<'info, System>,
}

pub fn process_borrow(ctx: Context<Borrow>, amount: u64) -> Result<()> {
    let bank = &mut ctx.accounts.bank;


    let total_assets = ctx.accounts.treasury.amount;
    if amount > total_assets {
         return Err(ErrorCode::InsufficientFunds.into());
    }




    let shares = if bank.total_borrows == 0 {
        amount
    } else {
        (amount as u128)
            .checked_mul(bank.total_borrow_shares as u128)
            .unwrap()
            .checked_div(bank.total_borrows as u128)
            .unwrap()
            .try_into()
            .unwrap()
    };


    bank.total_borrows += amount;
    bank.total_borrow_shares += shares;


    let mint_key = ctx.accounts.mint.key();
    let signer_seeds: &[&[&[u8]]] = &[&[
        b"treasury",
        mint_key.as_ref(),
        &[ctx.bumps.treasury],
    ]];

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
pub enum ErrorCode {
    #[msg("Insufficient funds in the treasury.")]
    InsufficientFunds,
}
