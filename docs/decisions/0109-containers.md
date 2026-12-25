# 0109. Containers

**Status:** Accepted, 24 December 2026

## Decision

The containers are named `web`, `app` and `backtest`; SQLite stays, so there is no `db`.

The owner asked for the same names as their other projects. `desk` became `web`, `api` became `app`, `backtest-worker` became `backtest`, and the on-demand service `run.sh` uses became `backtest-cli`. `api` stays as a network alias: nginx forwards to it, and it is the one service name the api accepts (decision 84). `backtest` stays its own container because Freqtrade is a third-party image that must not hold the keys.

## Alternatives

- PostgreSQL only to match the others, a migration with no gain for one user.

## Implications

Moving over: `docker compose down` before updating, or `up -d --build --remove-orphans` after; otherwise the old `api` keeps running beside the new `app`, on the same keys and orders.
