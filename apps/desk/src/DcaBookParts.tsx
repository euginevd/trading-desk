// The DCA book's redesign (owner, 28 Dec 2026, docs/mockups/dca-book.html): a sentence and four
// figures, This week as one bar, the mix against the plan, and the Positions table's cells:
// value with P&L, invested with what waits, price against the average and the limit on one
// line, allocation against target, and this week's amount.
import type { ReactNode } from "react";
import type { Money } from "./money";
import type { DcaBook } from "./types";
import { colourOf } from "./DcaCards";

export const TIER_ORDER = ["Core", "Conviction", "Satellite", "Speculative"] as const;
export type Tier = (typeof TIER_ORDER)[number];
export const ALLOC_BAND = 5; // points off target before a coin reads amber

const signed = (n: number) => (n > 0 ? "+" : n < 0 ? "−" : "");

// 1. One sentence, then Value · Put in · P&L · Free to buy.
export function BookHero({ book, cash }: { book: DcaBook; cash: Money }) {
  const t = book.totals;
  const pnl = Number(t.pnl ?? 0);
  const month = book.month;
  const goal = Number(month?.goalAud ?? 0);
  const funded = goal > 0 ? Math.round((Number(month?.investedAud ?? 0) / goal) * 100) : null;
  const left = Number(month?.leftAud ?? 0);
  const held = book.positions.filter((p) => Number(p.qty) > 0).length;
  const limits = book.orders.filter(
    (o) =>
      o.side === "buy" && o.kind === "limit" && (o.status === "open" || o.status === "placing"),
  );
  // The month's goal is in A$; shown in the header's currency through US dollars.
  const audToUsd = (aud: number) => aud / Number(book.rate || 1);
  return (
    <section className="dcx-hero dcx-panel" aria-label="The book">
      <p className="dcx-sentence">
        Your DCA book is worth <b>{cash.whole(t.value)}</b>
        {t.pnl !== null && Math.abs(pnl) >= 1 && (
          <>
            ,{" "}
            <em className={pnl < 0 ? "down" : "up"}>
              {cash.whole(String(Math.abs(pnl)))} {pnl < 0 ? "under" : "over"}
            </em>{" "}
            what went in
          </>
        )}
        .
        {funded !== null && month && (
          <>
            {" "}
            {month.label} is {funded}% funded
            {left > 0
              ? `, with ${cash.whole(String(audToUsd(left)))} to go in ${month.daysLeft} ${month.daysLeft === 1 ? "day" : "days"}`
              : ", the goal met"}
            .
          </>
        )}
      </p>
      <dl className="dcx-figs num">
        <div>
          <dt>Value</dt>
          <dd>{cash.whole(t.value)}</dd>
          <small>
            {held} {held === 1 ? "coin" : "coins"}
            {book.priceError ? " · prices missing" : ""}
          </small>
        </div>
        <div>
          <dt>Put in</dt>
          <dd>{cash.whole(t.added)}</dd>
          <small>fees {cash.full(t.fees)}</small>
        </div>
        <div>
          <dt>P&amp;L</dt>
          <dd className={pnl > 0 ? "up" : pnl < 0 ? "down" : ""}>{cash.whole(t.pnl, true)}</dd>
          <small className={pnl > 0 ? "up" : pnl < 0 ? "down" : ""}>
            {t.pnlPct !== null &&
              `${signed(Number(t.pnlPct))}${Math.abs(Number(t.pnlPct)).toFixed(1)}%`}
            {Number(t.realised) ? ` · ${cash.whole(t.realised, true)} realised` : ""}
          </small>
        </div>
        <div>
          <dt>Free to buy</dt>
          <dd>{book.funds ? cash.whole(book.funds.free) : "–"}</dd>
          <small>
            {book.funds
              ? limits.length
                ? `${cash.whole(book.funds.locked)} in ${limits.length} ${limits.length === 1 ? "limit" : "limits"}`
                : "nothing in limits"
              : "Binance unreadable"}
          </small>
        </div>
      </dl>
    </section>
  );
}

// 2a. This week: the plan to date as one bar, bought, waiting in limits and still to place.
export function WeekPanel({
  book,
  cash,
  actions,
}: {
  book: DcaBook;
  cash: Money;
  actions: ReactNode;
}) {
  const s = book.week.state;
  const planned = Number(s.planned) || 0;
  const bought = Number(s.bought) || 0;
  const waiting = Number(s.waiting) || 0;
  const toPlace = Number(s.toPlace) || 0;
  const whole = Math.max(planned, bought + waiting + toPlace, 1);
  const closes = new Date(book.week.closeOut).toLocaleString("en-AU", {
    timeZone: "Australia/Sydney",
    weekday: "short",
    day: "numeric",
    month: "short",
    hour: "numeric",
    minute: "2-digit",
  });
  const month = book.month;
  const goal = Number(month?.goalAud ?? 0);
  const funded = goal > 0 ? Math.min(100, (Number(month?.investedAud ?? 0) / goal) * 100) : null;
  const coins = (book.plan?.orders ?? []).map((o) => o.coin);
  return (
    <section className="dcx-panel dcx-week" aria-label="This week">
      <div className="dcx-head">
        <h2>
          This week <span className="muted">· {book.week.key}</span>
        </h2>
        <small>closes {closes}</small>
      </div>
      <div
        className="dcx-meter"
        role="img"
        aria-label={`Bought ${cash.whole(String(bought))}, waiting ${cash.whole(String(waiting))}, to place ${cash.whole(String(toPlace))}`}
      >
        <i className="is-bought" style={{ width: `${(bought / whole) * 100}%` }} />
        <i className="is-waiting" style={{ width: `${(waiting / whole) * 100}%` }} />
      </div>
      <div className="dcx-legend num">
        <span>
          <i className="is-bought" />
          Bought <b>{cash.whole(String(bought))}</b>
        </span>
        <span>
          <i className="is-waiting" />
          Waiting in limits <b>{cash.whole(String(waiting))}</b>
        </span>
        <span>
          <i />
          To place <b>{cash.whole(String(toPlace))}</b>
        </span>
        <span>
          of <b>{cash.whole(String(planned))}</b>
          {s.weeks > 1 ? ` over ${s.weeks} weeks` : ""} ({Math.round(planned)} {book.quote})
        </span>
      </div>
      {funded !== null && month && (
        <div className="dcx-month">
          <span>{month.label}</span>
          <span className="dcx-month-bar">
            <i style={{ width: `${funded}%` }} />
          </span>
          <span className="num">
            A${Number(month.investedAud).toLocaleString("en-AU")} of A$
            {goal.toLocaleString("en-AU")} deposited
          </span>
        </div>
      )}
      <div className="dcx-weekfoot">
        <p>
          {toPlace > 0
            ? `The plan splits ${cash.whole(String(toPlace))} over ${coins.length} coins at about 60% odds each.`
            : "Everything due is bought or waiting in limits."}
        </p>
        <div className="dcx-actions">{actions}</div>
      </div>
    </section>
  );
}

// 2b. The mix: each coin's share now, over the plan's split.
export function MixPanel({ book }: { book: DcaBook }) {
  const total = Number(book.totals.value ?? 0);
  const weekly = new Map<string, number>();
  for (const o of book.plan?.orders ?? []) {
    weekly.set(o.coin, (weekly.get(o.coin) ?? 0) + Number(o.spend));
  }
  const planTotal = [...weekly.values()].reduce((a, b) => a + b, 0);
  const coins = [...weekly.keys()];
  const now = (c: string) => {
    const p = book.positions.find((x) => x.coin === c);
    return total > 0 && p?.value ? (Number(p.value) / total) * 100 : 0;
  };
  const target = (c: string) => (planTotal > 0 ? ((weekly.get(c) ?? 0) / planTotal) * 100 : 0);
  const off = coins
    .map((c) => ({ c, gap: Math.round(now(c)) - Math.round(target(c)) }))
    .filter((x) => Math.abs(now(x.c) - target(x.c)) > ALLOC_BAND)
    .sort((a, b) => Math.abs(b.gap) - Math.abs(a.gap));
  const bar = (share: (c: string) => number, faded: boolean) => (
    <div className={`dcx-stack${faded ? " is-target" : ""}`}>
      {coins.map((c, i) => (
        <span
          key={c}
          style={{ flexGrow: Math.max(share(c), 0.3), background: colourOf(c, i) }}
          title={`${c} ${Math.round(share(c))}%`}
        >
          {share(c) >= 7 ? c : ""}
        </span>
      ))}
    </div>
  );
  return (
    <section className="dcx-panel dcx-mix" aria-label="Mix">
      <div className="dcx-head">
        <h2>Mix</h2>
        <small>now against the plan&apos;s split</small>
      </div>
      <div className="dcx-mixrow">
        <span>Now</span>
        {bar(now, false)}
      </div>
      <div className="dcx-mixrow">
        <span>Target</span>
        {bar(target, true)}
      </div>
      <p className="dcx-drift">
        {off.length ? (
          <>
            <b>
              {off
                .map((x) => `${x.c} ${Math.abs(x.gap)} ${x.gap < 0 ? "under" : "over"}`)
                .join(", ")}
            </b>
            : outside the ±{ALLOC_BAND} band. The plan doesn&apos;t tilt weekly; the quarterly check
            rebalances.
          </>
        ) : (
          `Every coin is within ${ALLOC_BAND} points of its target.`
        )}
      </p>
    </section>
  );
}

// 3. The Positions table's cells.
export function ValueCell({
  value,
  pnl,
  pnlPct,
  cash,
}: {
  value: string | null;
  pnl: string | null;
  pnlPct: string | null;
  cash: Money;
}) {
  const n = Number(pnl ?? 0);
  const tone = !/[1-9]/.test(cash.whole(pnl, true)) ? "muted" : n > 0 ? "up" : "down";
  return (
    <td className="r dcx-val">
      <span className="dcx-line">
        <b>{value === null ? "—" : cash.whole(value)}</b>
        {pnl !== null && <span className={`dcx-pnl ${tone}`}>{cash.whole(pnl, true)}</span>}
      </span>
      {pnlPct !== null && (
        <small className={`dcx-more ${tone}`}>
          {signed(Number(pnlPct))}
          {Math.abs(Number(pnlPct)).toFixed(1)}% on what went in
        </small>
      )}
    </td>
  );
}

// Invested: what went in (solid) and what waits in limits (striped), on one scale for every
// coin, the total beside it and the parts under it.
export function InvestedBar({
  added,
  limits,
  scale,
  cash,
}: {
  added: number;
  limits: number;
  scale: number;
  cash: Money;
}) {
  const total = added + limits;
  return (
    <td>
      <div className="dcx-inv num">
        <span
          className="dcx-inv-track"
          style={{
            width: `${Math.min(100, Math.max(14, (total / (scale || total || 1)) * 100))}%`,
          }}
        >
          <i className="is-in" style={{ flexGrow: added }} />
          {limits > 0 && <i className="is-lim" style={{ flexGrow: limits }} />}
        </span>
        <b>{cash.whole(String(total))}</b>
        <small className="dcx-more">
          {cash.whole(String(added))} in ·{" "}
          {limits > 0 ? (
            <span className="wait">{cash.whole(String(limits))} waiting</span>
          ) : (
            "nothing waiting"
          )}
        </small>
      </div>
    </td>
  );
}

// Price now against the average bought at and the closest waiting limit, on one line.
export function PriceLine({
  now,
  avg,
  limit,
  cash,
}: {
  now: number | null;
  avg: number | null;
  limit: number | null;
  cash: Money;
}) {
  const pts = [now, avg, limit].filter((x): x is number => x !== null && x > 0);
  if (!now || pts.length === 0) return <td className="muted">—</td>;
  const lo = Math.min(...pts) * 0.985;
  const hi = Math.max(...pts) * 1.015;
  const at = (x: number) => ((x - lo) / (hi - lo || 1)) * 100;
  const up = avg === null || now >= avg;
  return (
    <td>
      <div className="dcx-px num">
        <span className="dcx-px-line" aria-hidden="true">
          {avg !== null && (
            <span
              className={`dcx-px-gap ${up ? "is-up" : "is-down"}`}
              style={{
                left: `${Math.min(at(now), at(avg))}%`,
                width: `${Math.abs(at(now) - at(avg))}%`,
              }}
            />
          )}
          {limit !== null && <span className="dcx-px-lim" style={{ left: `${at(limit)}%` }} />}
          {avg !== null && <span className="dcx-px-avg" style={{ left: `${at(avg)}%` }} />}
          <span
            className={`dcx-px-now ${up ? "is-up" : "is-down"}`}
            style={{ left: `${at(now)}%` }}
          />
        </span>
        <b className={`dcx-px-pct ${up ? "up" : "down"}`}>
          {avg !== null
            ? `${now >= avg ? "+" : "−"}${Math.abs((now / avg - 1) * 100).toFixed(1)}%`
            : cash.price(now)}
        </b>
        <small className="dcx-more">
          <span>
            now <b>{cash.price(now)}</b>
          </span>
          {avg !== null && <span>avg {cash.price(avg)}</span>}
          {limit !== null && <span className="wait">limit {cash.price(limit)}</span>}
        </small>
      </div>
    </td>
  );
}

// Allocation against target: the share, the target and the gap as shown, a bar with its marker.
export function AllocCell({
  share,
  target,
  held,
}: {
  share: number;
  target: number | null;
  held: boolean;
}) {
  const planned = target !== null && target > 0;
  const off = planned && Math.abs(share - target) > ALLOC_BAND;
  const gap = planned ? Math.round(share) - Math.round(target) : 0;
  // Half the bar is 25%: BTC's 50% target sits at the end, the small coins stay visible.
  const x = (p: number) => Math.min(100, p * 2);
  return (
    <td>
      <div className="dcx-al num">
        <b className={off ? "wait" : ""}>{Math.round(share)}%</b>
        <span className="dcx-al-bar" aria-hidden="true">
          <i className={off ? "is-off" : ""} style={{ width: `${x(share)}%` }} />
          {planned && <em style={{ left: `${x(target)}%` }} />}
        </span>
        <small className="dcx-more">
          {planned ? (
            <>
              target {Math.round(target)}%
              {gap !== 0 && (
                <span className={off ? "wait" : ""}>
                  {" · "}
                  {gap > 0 ? "+" : "−"}
                  {Math.abs(gap)}
                </span>
              )}
            </>
          ) : held ? (
            "held, no buys"
          ) : (
            "—"
          )}
        </small>
      </div>
    </td>
  );
}

// This week: the plan's weekly amount, and whether its money waits in limits or is to place.
export function WeekCell({
  weekly,
  waiting,
  cash,
}: {
  weekly: number;
  waiting: number;
  cash: Money;
}) {
  if (!weekly) return <td className="r muted">—</td>;
  return (
    <td className="r dcx-wk num">
      <b>
        {waiting > 0 && <i className="dcx-dot" title="Money waiting in limits" />}
        {cash.whole(String(weekly))}
      </b>
      <small className="dcx-more">
        {waiting > 0 ? (
          <span className="dcx-tag is-wait">{cash.whole(String(waiting))} waiting</span>
        ) : (
          <span className="dcx-tag">to place</span>
        )}
      </small>
    </td>
  );
}
