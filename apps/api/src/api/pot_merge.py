"""One book (owner, 17 Dec 2026, decision 108): the Trading account's buys move into the DCA
book, so each coin has one position and one average. Run once, in the api container:

    python -m api.pot_merge

Every filled entry, take-profit and still-open entry order of a trade that isn't cancelled is
copied into the DCA book as a `moved` order. It keeps its Binance client id (TRD-…) and order id,
so the book's sync, cancel and Check against Binance still find it. The trade and its orders are
marked `moved` on the Trading account, which then manages nothing; its money put in is taken
back out (one `out` move), so it holds back no USDC from the DCA book. Run again, it does
nothing."""

from decimal import Decimal
from typing import Any

from api.dca_book import week_of
from api.trading import Refused, Trading

DONE_KEY = "pot_merged"
MOVED = "moved"
FIRST = 900  # moved refs count from here (DCA-BTC-26W47-901), clear of the book's own


def merge(desk: Trading) -> dict[str, Any]:
    _binance, store, audit, clock = desk.parts()
    if store.setting(DONE_KEY, ""):
        return {"done": False, "said": "Already merged."}
    now = int(clock() * 1000)
    live_exits = [
        o["ref"]
        for o in store.pot_orders()
        if o["role"] not in ("entry",) and o["status"] in ("placing", "open")
    ]
    if live_exits:  # the DCA book has no stops or targets: they'd be left unmanaged
        raise Refused(f"Cancel the Trading account's exits first: {', '.join(live_exits)}.")
    trades = [t for t in store.pot_trades() if t["status"] in ("open", "waiting", "closed")]
    by_trade: dict[str, list[dict[str, Any]]] = {}
    for order in store.pot_orders():
        by_trade.setdefault(order["trade_ref"], []).append(order)
    taken = {r["ref"] for r in store.dca_orders()}
    moved = 0
    for trade in sorted(trades, key=lambda t: int(t["created"])):
        for order in sorted(by_trade.get(trade["ref"], []), key=lambda o: int(o["created"])):
            keep = order["role"] in ("entry", "tp") and (
                order["status"] == "open"
                or (order["status"] == "filled" and Decimal(order["executed_qty"]) > 0)
            )
            if not keep:
                continue
            week, _ = week_of(int(order["created"]))
            n = FIRST
            while f"DCA-{trade['coin']}-{week}-{n}" in taken:
                n += 1
            ref = f"DCA-{trade['coin']}-{week}-{n}"
            taken.add(ref)
            store.add_moved_dca_order(
                {
                    "ref": ref,
                    "coin": trade["coin"],
                    "side": order["side"],
                    "kind": "limit",
                    "source": MOVED,
                    "link": trade["ref"],
                    "week": week,
                    "price": order["price"],
                    "qty": order["qty"],
                    "spend": order["spend"],
                    "client_id": order["client_id"],
                    "order_id": order["order_id"],
                    "status": order["status"],
                    "executed_qty": order["executed_qty"],
                    "executed_quote": order["executed_quote"],
                    "fee_usd": order["fee_usd"],
                    "created": order["created"],
                    "updated": order["updated"],
                }
            )
            store.set_pot_status("pot_orders", order["ref"], MOVED, now)
            moved += 1
        store.set_pot_status("pot_trades", trade["ref"], MOVED, now)
    # The money put in leaves with the trades: the account then holds back nothing.
    put_in = sum(
        (Decimal(m["usdc"]) * (1 if m["kind"] == "in" else -1) for m in store.pot_moves()),
        Decimal(0),
    )
    if put_in > 0:
        store.add_pot_move("out", format(put_in, "f"), now)
    store.set_setting(DONE_KEY, str(now))
    said = f"{len(trades)} trades, {moved} orders moved into the DCA book; {put_in} USDC out."
    audit.record("dca", "Trading account merged into the DCA book", said)
    return {"done": True, "trades": len(trades), "orders": moved, "said": said}


if __name__ == "__main__":  # pragma: no cover - the one-off run, in the api container
    from api.handler import live_trading

    with live_trading() as trading:
        print(merge(trading)["said"])  # noqa: T201 - the run's one line
