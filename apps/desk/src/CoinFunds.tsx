// Add funds to one position (owner, 21 Nov 2026), on the Trade page and the DCA book alike, in
// the shape of the book's Add funds: an amount, "Plan it", the split as one bar, then one row
// per limit with its price, amount and fill odds, each editable or left out. The desk plans an
// entry that fills within the hour and limits under it at support; "re-plan" cancels the
// position's waiting limits and plans their money again with what's added.
// One order to start (owner, 28 Dec 2026): the planned limit nearest 60% odds takes the whole
// amount, rounding the position off to the next 50, and Add order brings in the plan's next limit
// for 50 more. The amount
// is typed in the header's currency, sent in the quote at the desk's rate.
import { useEffect, useRef, useState } from "react";
import { dollars, limit, roundPrice } from "./dcaFormat";
import { errorOf } from "./format";
import AgentChat from "./AgentChat";
import type { Money } from "./money";
import type { LadderPreview, LadderRequest, StrategizeReply } from "./types";

// What the agent is asked with: the caller adds the book, coin and position.
export type Ask = (body: {
  message: string;
  history: { who: string; text: string }[];
  rows: { price: string; amount: string; why: string }[];
  total?: string;
}) => Promise<StrategizeReply>;

type Row = { price: string; spend: string; why: string; on: boolean };
const MIN = 10;
const AIM = 60; // the fill odds the first order aims for (dca-agent: 50-70%)
// An amount split evenly over n orders, in cents, the last taking what rounding leaves.
function split(total: number, n: number): string[] {
  const cents = Math.round(total * 100);
  const each = Math.floor(cents / Math.max(n, 1));
  return Array.from({ length: n }, (_, i) =>
    ((i === n - 1 ? cents - each * (n - 1) : each) / 100).toFixed(2),
  );
}
const STEP = 50; // Add funds rounds the position off to the next 50, and Add order adds 50

export default function CoinFunds({
  coin,
  quote = "USDC",
  cash,
  invested,
  waiting,
  preview,
  place,
  agent,
  strategize,
  onClose,
  onPlaced,
}: {
  coin: string;
  quote?: string;
  cash?: Money; // the header's currency: the amount is typed in it
  invested?: number; // US$ in the position plus its waiting limits: the amount rounds it off
  waiting: { count: number; usd: number }; // the position's limits still waiting
  preview: (body: LadderRequest) => Promise<LadderPreview>;
  place: (body: LadderRequest & { anyway: boolean; override: boolean }) => Promise<unknown>;
  agent?: string;
  strategize?: Ask;
  onClose: () => void;
  onPlaced: (said: string) => void;
}) {
  // A dollar-like header currency is typed and converted; US$ and bitcoin stay in the quote.
  const local = cash && cash.currency !== "USD" && cash.currency !== "BTC" ? cash : null;
  const unit = local ? local.currency : quote;
  // The amount that takes the position to the next round 50 in the typed currency (owner, 28 Dec
  // 2026): SOL at A$410 gets A$40, to A$450; under the smallest order, the 50 after that.
  const rate = local ? local.rate : 1;
  const roundOff = () => {
    const now = (invested ?? 0) * rate;
    let gap = Math.ceil((now + 0.005) / STEP) * STEP - now;
    if (gap / rate < MIN) gap += STEP;
    return String(Math.round(gap));
  };
  const [amount, setAmount] = useState(invested !== undefined ? roundOff : local ? "30" : "20");
  const inQuote = local ? Number(amount) / local.rate : Number(amount);
  const quoteAmount = Number.isFinite(inQuote) ? inQuote.toFixed(2) : "0";
  const [spare, setSpare] = useState<Row[]>([]); // the plan's other limits, for Add order
  const [replace, setReplace] = useState(false);
  const [seen, setSeen] = useState<LadderPreview | null>(null);
  const [rows, setRows] = useState<Row[]>([]);
  const [anyway, setAnyway] = useState(false);
  const [busy, setBusy] = useState<"plan" | "place" | null>(null);
  const [error, setError] = useState<string | null>(null);
  const ask = useRef(0);
  const again = replace ? { replace: true } : {};

  // An edit, or a limit left out: the same limits read again for their odds and the rules.
  const reread = (next: Row[]) => {
    setRows(next);
    const kept = next.filter((r) => r.on);
    if (!kept.length) return;
    const mine = ++ask.current;
    window.setTimeout(() => {
      if (mine !== ask.current) return;
      preview({ coin, rungs: kept, ...again }).then(
        (p) => {
          if (mine !== ask.current) return;
          setSeen(p);
          setError(null);
        },
        (e: unknown) => mine === ask.current && setError(errorOf(e, "Those limits can't be read.")),
      );
    }, 400);
  };
  const count = rows.filter((r) => r.on).length;
  const fetchPlan = () => {
    const mine = ++ask.current;
    // Planned as if for at least 100: a small amount gets only the entry, and the limit nearest
    // the aim is wanted whatever the amount; the chosen one then takes the amount typed.
    const ladder = String(Math.max(Number(quoteAmount) || 0, 100));
    preview({ coin, total: ladder, ...again }).then(
      (p) => {
        if (mine !== ask.current) return;
        setBusy(null);
        if (!p.rungs.length) {
          setSeen(p);
          setRows([]);
          return;
        }
        // As many orders as are open now, one at first (owner, 28 Dec 2026): the planned limits
        // nearest the aim, highest first, the amount split evenly; the rest wait for Add order.
        const want = Math.min(Math.max(count, 1), p.rungs.length);
        const ranked = p.rungs
          .map((r, i) => ({ r, i }))
          .sort((a, b) => Math.abs(a.r.odds - AIM) - Math.abs(b.r.odds - AIM));
        const picked = new Set(ranked.slice(0, want).map((x) => x.i));
        const chosen = p.rungs.filter((_, i) => picked.has(i));
        // Re-planning, the cancelled limits' money joins what's added (review, PR 71).
        const freed = replace ? Number(p.freed ?? 0) : 0;
        const parts = split((Number(quoteAmount) || 0) + freed, chosen.length);
        setSeen({ ...p, rungs: chosen });
        setSpare(
          p.rungs
            .filter((_, i) => !picked.has(i))
            .map((r) => ({ price: r.price, spend: "0", why: r.why, on: true })),
        );
        reread(
          chosen.map((r, k) => ({ price: r.price, spend: parts[k] ?? "0", why: r.why, on: true })),
        );
      },
      (e: unknown) => {
        if (mine !== ask.current) return;
        setBusy(null);
        setError(errorOf(e, "No limits could be planned."));
      },
    );
  };
  const plan = () => {
    setBusy("plan");
    setError(null);
    fetchPlan();
  };
  // Planned once on open, and again when re-planning the waiting limits is ticked.
  useEffect(fetchPlan, [replace]); // eslint-disable-line react-hooks/exhaustive-deps

  const live = rows.filter((r) => r.on);
  const edit = (i: number, change: Partial<Row>) =>
    reread(rows.map((r, k) => (k === i ? { ...r, ...change } : r)));
  // Another order from the plan, the one closest under the last, for 50 more in the typed
  // currency (owner, 28 Dec 2026): the position then rounds off to the next 50 again.
  const addOrder = () => {
    const [next, ...rest] = spare;
    if (!next) return;
    setSpare(rest);
    setAmount(String((Number(amount) || 0) + STEP));
    reread([...rows, { ...next, spend: (STEP / rate).toFixed(2) }]);
  };
  const name = (i: number) => `Order ${i + 1}`;

  // The preview's rows follow the ticked ones, in order.
  const seenOf = (i: number) => {
    const at = rows.slice(0, i + 1).filter((r) => r.on).length - 1;
    return rows[i]?.on ? seen?.rungs[at] : undefined;
  };
  const total = live.reduce((s, r) => s + (Number(r.spend) || 0), 0);
  const problems = seen?.problems ?? [];
  const warnings = seen?.warnings ?? [];
  const tooSmall = live.some((r) => Number(r.spend) < MIN);
  const go = () => {
    setBusy("place");
    setError(null);
    place({ coin, rungs: live, ...again, anyway, override: anyway }).then(
      () => {
        setBusy(null);
        onPlaced(
          `${live.length} ${live.length === 1 ? "limit" : "limits"} for ${coin} on Binance${replace ? `, replacing its ${waiting.count} waiting` : ""}.`,
        );
      },
      (e: unknown) => {
        setBusy(null);
        setError(errorOf(e, "The limits weren't placed."));
      },
    );
  };

  return (
    <section className="dcf cf" aria-label={`Add funds to ${coin}`}>
      <div className="dcf-head">
        <h2>Add funds · {coin}</h2>
        <button type="button" className="link dcf-close" onClick={onClose}>
          Close
        </button>
      </div>

      <form
        className="dcf-ask"
        onSubmit={(e) => {
          e.preventDefault();
          plan();
        }}
      >
        <label className="dcf-amount">
          <span>Amount to put in</span>
          <span className="dcf-unit">
            <input
              inputMode="decimal"
              value={amount}
              onChange={(e) => setAmount(e.target.value.replace(/[^\d.]/g, ""))}
              aria-label={`Amount in ${unit}`}
            />
            <small>{unit}</small>
          </span>
          {local && (
            <small className="muted">
              ≈ {quoteAmount} {quote}
            </small>
          )}
        </label>
        <button type="submit" className="btn btn-accent" disabled={busy !== null}>
          {busy === "plan" ? "Planning…" : seen ? "Plan again" : "Plan it"}
        </button>
        <p className="muted dcf-hint">
          {rows.length > 1
            ? `Each order rounds the position off to the next ${STEP}; edit any price or amount.`
            : `One limit at about ${AIM}% odds of filling within a week. Add order to spread it.`}
        </p>
      </form>
      {waiting.count > 0 && (
        <label className="ldr-replace">
          <input type="checkbox" checked={replace} onChange={(e) => setReplace(e.target.checked)} />
          Also re-plan its {waiting.count} waiting {waiting.count === 1 ? "limit" : "limits"} (
          {dollars(String(waiting.usd))}): they're cancelled and their money joins this plan
        </label>
      )}

      {error && (
        <p className="error-text" role="alert">
          {error}
        </p>
      )}

      {rows.length > 0 && (
        <>
          <div className="dcf-split" aria-hidden="true">
            {rows.map((r, i) =>
              r.on && Number(r.spend) > 0 ? (
                <span
                  key={i}
                  className={`dcf-seg tone-${(i % 5) + 1}`}
                  style={{ flexGrow: Number(r.spend) }}
                >
                  <b>{name(i)}</b> {Math.round((Number(r.spend) * 100) / Math.max(total, 1))}%
                </span>
              ) : null,
            )}
          </div>
          <div className="dcb-scroll">
            <table className="dcb-table dcf-table" aria-label={`${coin} limit buys`}>
              <thead>
                <tr>
                  <th>Order</th>
                  <th className="r">Limit</th>
                  <th className="r">{quote}</th>
                  <th>Fill in 7 days</th>
                  <th>Why here</th>
                  <th>
                    <span className="visually-hidden">Remove</span>
                  </th>
                </tr>
              </thead>
              <tbody>
                {rows.map((r, i) => {
                  const s = seenOf(i);
                  const under = s ? Number(s.underPct) : null;
                  return (
                    <tr key={i}>
                      <td>
                        <b>{name(i)}</b>
                        {seen && <small className="dcb-id">now {limit(seen.now)}</small>}
                      </td>
                      <td className="r">
                        <input
                          className="dcb-num"
                          aria-label={`${name(i)} price`}
                          inputMode="decimal"
                          value={r.price}
                          disabled={!r.on}
                          onChange={(e) => edit(i, { price: e.target.value })}
                        />
                      </td>
                      <td className="r">
                        <input
                          className="dcb-num"
                          aria-label={`${name(i)} amount`}
                          inputMode="decimal"
                          value={r.on ? r.spend : ""}
                          placeholder="0"
                          disabled={!r.on}
                          onChange={(e) => edit(i, { spend: e.target.value })}
                        />
                      </td>
                      <td>
                        {s && (
                          <span className={`dcf-odds${s.odds < 50 ? " is-low" : ""}`}>
                            <b>{s.odds}%</b>
                            <i aria-hidden="true">
                              <span style={{ width: `${s.odds}%` }} />
                            </i>
                            <small>
                              {under !== null && under > 0
                                ? `${under.toFixed(1)}% below now`
                                : "at the price now"}
                            </small>
                          </span>
                        )}
                      </td>
                      <td className="dcf-why muted">
                        {Number(r.spend) > 0 && Number(r.spend) < MIN
                          ? `Under ${MIN} ${quote}: raise it or remove it.`
                          : r.why}
                      </td>
                      <td>
                        {rows.length > 1 && (
                          <button
                            type="button"
                            className="dpf-x"
                            aria-label={`Remove order ${i + 1}`}
                            onClick={() => reread(rows.filter((_, k) => k !== i))}
                          >
                            ×
                          </button>
                        )}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
          {spare.length > 0 && (
            <button type="button" className="btn btn-small dcf-add" onClick={addOrder}>
              + Add order (
              {local ? local.full(String(STEP / rate)).replace(/\.00$/, "") : `${STEP} ${quote}`})
            </button>
          )}
          <p className="dcb-note">
            Total {dollars(String(total))}
            {local && <> ({local.full(String(total))})</>}
            {seen?.avg && <> at an average of {roundPrice(seen.avg)}</>}
            {seen && <>, likely {dollars(seen.likely)} within a week</>}. Fill in 7 days: how often,
            over the last year, the price fell that far within a week.
            {seen?.replacing && seen.replacing.length > 0 && (
              <>
                {" "}
                Replaces {seen.replacing.map((x) => roundPrice(x.price)).join(", ")} (
                {dollars(seen.freed ?? "0")}).
              </>
            )}
          </p>
          {problems.length > 0 && (
            <ul className="ldr-problems" role="alert">
              {problems.map((p) => (
                <li key={p}>{p}</li>
              ))}
            </ul>
          )}
          {warnings.length > 0 && (
            <div className="ldr-warns" role="status">
              <ul>
                {warnings.map((w) => (
                  <li key={w}>{w}</li>
                ))}
              </ul>
              <label className="ldr-anyway">
                <input
                  type="checkbox"
                  checked={anyway}
                  onChange={(e) => setAnyway(e.target.checked)}
                />
                Place anyway: I've read the warnings
              </label>
            </div>
          )}
          <div className="dcb-plan-foot">
            {agent && strategize ? (
              <AgentChat
                agent={agent}
                chips={["Best entry price?", "Key support levels", "Go deeper"]}
                ask={(message, history) =>
                  strategize({
                    message,
                    history,
                    total: quoteAmount,
                    rows: live.map((r) => ({ price: r.price, amount: r.spend, why: r.why })),
                  })
                }
                onPlan={(next) =>
                  reread(
                    next.map((r) => ({ price: r.price, spend: r.amount, why: r.why, on: true })),
                  )
                }
              />
            ) : (
              <span />
            )}
            <button
              type="button"
              className="btn btn-accent"
              disabled={
                live.length === 0 ||
                tooSmall ||
                problems.length > 0 ||
                (warnings.length > 0 && !anyway) ||
                busy !== null
              }
              onClick={go}
            >
              {busy === "place"
                ? "Placing…"
                : `${replace ? "Replace with" : "Place"} ${live.length} ${live.length === 1 ? "limit" : "limits"}`}
            </button>
          </div>
        </>
      )}
    </section>
  );
}
