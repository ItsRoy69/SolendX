use anchor_lang::prelude::*;

declare_id!("DzehtxkRHKrnfoi8jusEf8jPKrHyLj7Qhw9CCMJQx2Lw");

#[program]
pub mod program {
    use super::*;

    pub fn initialize(ctx: Context<Initialize>) -> Result<()> {
        msg!("Greetings from: {:?}", ctx.program_id);
        Ok(())
    }
}

#[derive(Accounts)]
pub struct Initialize {}
