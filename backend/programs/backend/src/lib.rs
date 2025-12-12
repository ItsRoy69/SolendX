use anchor_lang::prelude::*;

declare_id!("5nfd2EXNb5vH19GBunW1vwN3vAcQp56dwRK2SEYKZ8mm");

#[program]
pub mod backend {
    use super::*;

    pub fn initialize(ctx: Context<Initialize>) -> Result<()> {
        msg!("Greetings from: {:?}", ctx.program_id);
        Ok(())
    }
}

#[derive(Accounts)]
pub struct Initialize {}
