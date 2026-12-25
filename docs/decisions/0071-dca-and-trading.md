# 0071. DCA and trading

**Status:** Accepted, 16 November 2026

## Decision

DCA and a trading pot, one agent each.

The monthly investing splits into DCA (most of it) and a small trading pot, kept apart and measured on its own; the owner's Profile holds the amounts and the pot's rules (funded once, topped up only after a profitable quarter, 1% risk a trade, at most 3 open, a monthly loss limit and a stop-out, profits to BTC quarterly, folded into DCA if it trails DCA after six months). The pot has one agent, `trading-agent`, rather than one per trading style: a single owner of the pot's risk, so the per-trade, open-trade and loss limits count across every style. Its styles are playbooks in its file: swing on the daily chart (the main one), position (only a swing trade that earned more room) and grid bots for ranging coins; scalping and intraday are left out, since fees take the edge and they need watching all day. A style can become its own agent with its own pot once it has a record. The agent file's schedule now accepts "Daily <time>" as well as weekdays.

## Rationale

The owner's requests of 16 Nov 2026 (the split, then "should we go with a different agent for each").

## Alternatives

- All monthly money into DCA, and one agent per style.
