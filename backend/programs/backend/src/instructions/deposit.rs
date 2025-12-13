use anchor_lang::prelude::*;
use anchor_spl::token::{self, Mint, Token, TokenAccount, Transfer};
use crate::state::Bank;

#[derive(Accounts)]
pub struct Deposit<'info> {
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

pub fn process_deposit(ctx: Context<Deposit>, amount: u64) -> Result<()> {
    let bank = &mut ctx.accounts.bank;
    
    // Calculate shares
    let shares = if bank.total_deposits == 0 {
        amount
    } else {
        (amount as u128)
            .checked_mul(bank.total_deposit_shares as u128)
            .unwrap()
            .checked_div(bank.total_deposits as u128)
            .unwrap()
            .try_into()
            .unwrap()
    };

    // Update bank state
    bank.total_deposits += amount;
    bank.total_deposit_shares += shares;
    
    // Transfer tokens
    let cpi_accounts = Transfer {
        from: ctx.accounts.user_token_account.to_account_info(),
        to: ctx.accounts.treasury.to_account_info(),
        authority: ctx.accounts.signer.to_account_info(),
    };
    let cpi_program = ctx.accounts.token_program.to_account_info();
    let cpi_ctx = CpiContext::new(cpi_program, cpi_accounts);
    
    token::transfer(cpi_ctx, amount)?;

    // NOTE: In a real protocol, you'd mint a "UserAccount" or update a user PDA here to track their deposit.
    // For this independence pass, we focus on the global pool mechanics and moving tokens.
    // The user's deposit is effectively "donated" to the pool in this simplified version,
    // UNLESS we add a UserAccount. Let's add a UserAccount in the next step to make it real.

    Ok(())
}
