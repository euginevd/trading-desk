# 0014. Runs locally

**Status:** Accepted, 14 November 2026

## Decision

Runs locally in Docker; hosting is decided later. The AWS app (`infra/aws/api`) is removed; the `aws` workflow and the bootstrap stay, idle until a unit comes back.

`docker compose up` starts `api` and `desk`, published on `127.0.0.1` only.

## Rationale

The owner's brief (TODO 3) asks for a local Docker prototype, and an unused Lambda, Cognito and pipeline would only drift.

## Alternatives

- Local first, then AWS (old decision 7) and the Lambda deploy target (old decision 3).

## Implications

With no unit in `infra/aws/`, every job in the `aws` workflow skips; it stays because `scripts/setup.sh` and the Terraform checks read its version. What it throws away: the Lambda's Terraform, which git keeps; when hosting comes back, it starts from a fresh spike, and a container host is now the likelier fit (a fixed address for Binance's allowlist, and the trade watcher running all the time).
