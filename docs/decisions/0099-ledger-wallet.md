# 0099. Ledger wallet

**Status:** Accepted, 22 November 2026

## Decision

The TAO wallet becomes the Ledger, read by its public addresses.

The owner moved coins to the Ledger on 22 Nov 2026 and stakes TAO from the same Ledger, so the desk names one source, Ledger, beside Binance (Binance Alpha went later that day, decision 101). The Ledger is read by public addresses kept in the local database, never a key: TAO through Taostats as before, SOL and Solana tokens from Solana's free public RPC, ETH and ERC-20 tokens from Ethereum's, HYPE from HyperEVM's, SUI from Sui's GraphQL and NEAR from FastNEAR's, Bitcoin across the account from its xpub through mempool.space, and ZEC across the transparent account from its xpub through 3xpl (added later that day: Ledger Live sends a send's change to a new address, and Blockchair blocked the IP after a few calls), all through the api only. A token counts only once its mint or contract is matched to a coin (Solana, Ethereum and HyperEVM), so airdropped scam tokens never show. A coin moved from Binance keeps its Binance average cost (a move is not a sale, for tax either). Owner's answers, 22 Nov 2026: the name Ledger, cost carried from Binance, the public RPC.

## Rationale

Plan-risk phase 2, and the owner's request "change my app to ledger instead of tao".

## Alternatives

- A TAO-only wallet and coins on the Ledger missing from the desk.
