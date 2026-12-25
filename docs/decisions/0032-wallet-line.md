# 0032. Wallet line

**Status:** Accepted, 14 November 2026

## Decision

The wallet line shows the TAO total, with unclaimed root rewards in brackets.

Taostats' `root_basket_claimable_tao` is the root-staking reward waiting to be claimed; the Dashboard shows "TAO <staked + free + rewards, cut to 1 place> τ · incl. <rewards> τ in baskets", with staked, free and rewards on hover. The rewards count as held: the wallet's TAO amount, value and allocation include them, and an entered average cost covers only the TAO bought, so the rewards add to PnL at no cost.

## Rationale

The owner wants one total and to see what's claimable.

## Alternatives

- Staked plus free on one line, without the rewards.
