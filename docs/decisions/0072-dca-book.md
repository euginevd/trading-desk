# 0072. DCA book

**Status:** Accepted, 16 November 2026

## Decision

The DCA book.

Each coin in the DCA plan is one position for life (`DCA-BTC` and so on), and only orders placed from the desk count: buys or sells on Binance outside it, transfers and staking are ignored, so the book can differ from the exchange balance. Every order is a row (`dca_orders`) with a reference under its position, its source (weekly, named amount, close-out, trim, buy-back or from the desk), fills and fees (BNB fees valued at the time they are read). Average cost holds on a sell, which books realised P&L; a buy-back is linked to its trim and lowers the average. P&L is value less money added, net of what sales took out. The weekly plan (amounts per order and target fill odds) is kept in the local database, never in code, since the repo is public. The desk works out fill odds from a year of 4-hour candles (how often the coin traded that far under its Friday-evening price by Monday evening) and nudges each limit just above a round number. DCA buys pass the kill switch, the per-order and daily limits and the Profile's pre-trade check like any other buy. The close-out is a button with a confirm until the agent engine runs it. The book is permanent data, apart from any screen: `dca_orders` in `local/desk.sqlite` is only ever added to (new columns, never a dropped or renamed table or column), and a redesign of its pages or the agent changes nothing in it. Each order goes to Binance with its reference as its client order id (`DCA-BTC-26W47-1`), so the book can be checked against, or rebuilt from, Binance's own order history.

## Rationale

The owner's requests of 16 Nov 2026 (five 3-year positions, IDs for life, trims and buy-backs, desk orders only).

## Alternatives

- Counting the Binance balance, or a bot per coin.
