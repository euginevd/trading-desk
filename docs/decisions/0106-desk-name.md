# 0106. Desk name

**Status:** Accepted, 17 December 2026

## Decision

The desk also opens by a name under `.localhost`: `tradedesk.localhost` by default, set by `DESK_NAME`; the api's allowed hosts and origins take that name alongside 127.0.0.1 and localhost.

Browsers send every `*.localhost` name to the machine itself (RFC 6761), so there's no hosts file to edit and no other server can answer for the name: the DNS-rebinding check holds. Only `http://` origins whose name is 127.0.0.1, localhost or ends `.localhost` pass; port 80 is also accepted without its number, as browsers send it, so `DESK_PORT=80` gives http://tradedesk.localhost.

## Rationale

The owner asked on 17 Dec 2026 for a simple local name for the desk.

## Alternatives

- A hosts-file name such as `trading.desk`, which needs admin rights and a name that could one day be a real domain.
