import "./dca.css";
import {
  Component,
  lazy,
  Suspense,
  type ReactNode,
  useCallback,
  useEffect,
  useMemo,
  useState,
} from "react";
import {
  getFeatures,
  getGlobal,
  getPortfolio,
  getSentiment,
  getSettings,
  getTickers,
  setFeature,
  setTrading,
} from "./api";
import { errorOf, percent, trend, usdShort } from "./format";
import Coach from "./Coach";
import type { BotsTab } from "./BotsHome";
import { FEATURES, type FeatureId, FeaturesContext, type Flags, featureOn } from "./features";
import SettingsPage from "./SettingsPage";
import {
  BacktestIcon,
  CollapseIcon,
  DashboardIcon,
  DcaIcon,
  HardwareWalletIcon,
  JournalIcon,
  MenuIcon,
  PlanIcon,
  PortfolioIcon,
  PowerIcon,
  SettingsIcon,
  TradeIcon,
  RiskIcon,
  TaxIcon,
  WalletIcon,
} from "./icons";
import { CURRENCIES, type Currency, DisplayCurrency, money } from "./money";
import type { MarketGlobal, Sentiment, Settings, TaoWallet, Ticker } from "./types";
import { FearPanel } from "./WidgetDetails";
import type { Status } from "./ui";

type Page =
  | "dashboard"
  | "profile"
  | "portfolio"
  | "journal"
  | "trade"
  | "backtest"
  | "risk"
  | "tax"
  | "bots"
  | "settings"
  | "dca-book"
  | "trades"
  | "scan";
// A page that can be switched off loads its code only when it opens (decision 85).
const Journal = lazy(() => import("./Journal"));
const BotsHome = lazy(() => import("./BotsHome"));
const TradeHome = lazy(() => import("./TradeHome"));
const RiskPage = lazy(() => import("./RiskPage"));
const TaxPage = lazy(() => import("./TaxPage"));
const ProfilePage = lazy(() => import("./ProfilePage"));
const Portfolio = lazy(() => import("./Portfolio"));
const BacktestPage = lazy(() => import("./BacktestPage"));

// A page that fails to load (an old tab after the desk was rebuilt, its file gone) says so in its
// place; the side panel, and the kill switch in it, stay up.
class PageFailed extends Component<{ children: ReactNode }, { failed: boolean }> {
  state = { failed: false };
  static getDerivedStateFromError() {
    return { failed: true };
  }
  render() {
    if (!this.state.failed) return this.props.children;
    return (
      <main className="wrap">
        <div className="alert" role="alert">
          <span>This page couldn&apos;t load. The desk may have been updated.</span>
          <button type="button" className="btn btn-small" onClick={() => window.location.reload()}>
            Reload
          </button>
        </div>
      </main>
    );
  }
}

// The switch each page answers to; the DCA book and the Trading account are Trade's tabs.
const FEATURE_OF: Record<Page, FeatureId> = {
  dashboard: "dashboard",
  profile: "profile",
  portfolio: "portfolio",
  journal: "journal",
  trade: "trade",
  risk: "risk",
  tax: "tax",
  bots: "bots",
  settings: "settings",
  "dca-book": "trade",
  trades: "trade",
  scan: "trade",
  backtest: "backtest",
};
const TICK_MS = 30_000;
const CURRENCY_KEY = "desk.currency";
function readCurrency(): Currency {
  try {
    const kept = window.localStorage.getItem(CURRENCY_KEY);
    return CURRENCIES.find((c) => c === kept) ?? "AUD";
  } catch {
    return "AUD";
  }
}

/** The next currency the header total shows: AUD, USD, INR, BTC and round, skipping any without a rate. */
function nextCurrency(now: Currency, rates: Record<string, string>): Currency {
  const known = CURRENCIES.filter((c) => c === "USD" || c === now || Boolean(rates[c]));
  return known[(known.indexOf(now) + 1) % known.length] ?? now;
}
const TOTAL_MS = 300_000; // the header's total, every five minutes
const FOLDED_KEY = "desk.side.folded";

const PAGES: { page: Page; hash: string; name: string; Icon: () => React.JSX.Element }[] = [
  { page: "dashboard", hash: "#/", name: "Dashboard", Icon: DashboardIcon },
  { page: "portfolio", hash: "#/portfolio", name: "Portfolio", Icon: PortfolioIcon },
  { page: "journal", hash: "#/journal", name: "Journal", Icon: JournalIcon },
  // Accumulate (owner, 17 Dec 2026): the DCA book, with Trades and Market scan as tabs while
  // their switch is on (decision 108). The page keeps its #/trade link.
  { page: "trade", hash: "#/trade", name: "Accumulate", Icon: TradeIcon },
  { page: "backtest", hash: "#/backtest", name: "Backtest", Icon: BacktestIcon },
  { page: "risk", hash: "#/risk", name: "Risk", Icon: RiskIcon },
  { page: "tax", hash: "#/tax", name: "Tax", Icon: TaxIcon },
  // Swing and grid bots share one page (decision 68); the old links open it filtered.
  { page: "bots", hash: "#/bots", name: "Bots", Icon: DcaIcon },
];
const OLD_BOT_LINKS: Record<string, BotsTab> = { "#/dca": "opportunities", "#/grid": "grid" };

// The Bots page's tab: Swing bots unless the link asks for Grid bots.
function botsTabFromHash(): BotsTab {
  const [path, query] = window.location.hash.split("?");
  return (
    OLD_BOT_LINKS[path ?? ""] ?? (path === "#/bots" && query === "grid" ? "grid" : "opportunities")
  );
}
const PROFILE_PAGE: (typeof PAGES)[number] = {
  page: "profile",
  hash: "#/profile",
  name: "Profile",
  Icon: PlanIcon,
};
const SETTINGS_PAGE: (typeof PAGES)[number] = {
  page: "settings",
  hash: "#/settings",
  name: "Settings",
  Icon: SettingsIcon,
};

function pageFromHash(): Page {
  const hash = window.location.hash.split("?")[0] ?? "";
  if (hash in OLD_BOT_LINKS) return "bots";
  if (hash === "#/dca-book") return "dca-book"; // Trade › Weekly DCA, with the book's options
  if (hash === "#/trades") return "trades"; // Trade › Trades, the Trading account
  if (hash === "#/scan") return "scan"; // Trade › Market scan, the Trading account's scan
  const found = [...PAGES, PROFILE_PAGE, SETTINGS_PAGE].find((p) => p.hash === hash);
  return found?.page ?? "dashboard";
}

// The panel's open or folded state is a per-browser convenience: storage may be blocked.
function readFolded(): boolean {
  try {
    return window.localStorage.getItem(FOLDED_KEY) === "1";
  } catch {
    return false;
  }
}

function saveFolded(folded: boolean) {
  try {
    window.localStorage.setItem(FOLDED_KEY, folded ? "1" : "0");
  } catch {
    // Not kept: it opens unfolded next time.
  }
}

const BINANCE: Record<Status, { word: string; dot: string }> = {
  connected: { word: "Binance", dot: "" },
  demo: { word: "Binance demo", dot: "" },
  fetching: { word: "Binance", dot: "quiet" },
  disconnected: { word: "Binance disconnected", dot: "off" },
};

function taoPill(tao: TaoWallet["status"] | null): { word: string; dot: string; title: string } {
  if (tao === "connected")
    return { word: "Ledger", dot: "", title: "Read by its public addresses" };
  if (tao === "error")
    return { word: "Ledger", dot: "off", title: "Part of the Ledger couldn't be read" };
  if (tao === "not_set")
    return { word: "No Ledger", dot: "quiet", title: "Add TAO_COLDKEY to .env" };
  return { word: "Ledger", dot: "quiet", title: "Not read yet" };
}

// BTC dominance's move over 24 hours, in percentage points. CoinGecko gives today's share only, so
// a day ago is worked out: the share times the market's growth over Bitcoin's (its price change
// stands in for its market cap's, the supply barely moving in a day). Null without both.
export function dominanceMove(global: MarketGlobal | null, tickers: Ticker[]): number | null {
  const btc = tickers.find((t) => t.coin === "BTC")?.change24h;
  if (!global?.btcShare || global.capChange === undefined || btc === null || btc === undefined)
    return null;
  const share = Number(global.btcShare);
  const before = (share * (1 + Number(global.capChange) / 100)) / (1 + Number(btc) / 100);
  return share - before;
}

// The index's mood, as the Dashboard's colours: fear red, greed green, neutral amber.
function fearMood(value: number): string {
  if (value < 45) return "down";
  return value > 55 ? "up" : "wait";
}

function Logo() {
  // The Ledger mark (decision 78): three rows stepping up to a point, a ledger that grows.
  return (
    <svg width="30" height="30" viewBox="0 0 64 64" aria-hidden="true">
      <defs>
        <linearGradient id="logo-ink" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#15212a" />
          <stop offset="1" stopColor="#0a1013" />
        </linearGradient>
      </defs>
      <rect
        x="1"
        y="1"
        width="62"
        height="62"
        rx="18"
        fill="url(#logo-ink)"
        stroke="var(--edge-2)"
      />
      <rect x="14" y="40" width="36" height="6" rx="3" fill="#2a9d90" />
      <rect x="14" y="29" width="26" height="6" rx="3" className="g-accent" opacity=".75" />
      <rect x="14" y="18" width="16" height="6" rx="3" className="g-accent" />
      <circle cx="47" cy="21" r="4" className="g-text" />
    </svg>
  );
}

// Binance's logo (BNB's), from the api; a wallet glyph without it.
function PillLogo({ coin }: { coin: string }) {
  const [failed, setFailed] = useState(false);
  return (
    <span className="pill-icon">
      {failed ? (
        <WalletIcon />
      ) : (
        <img
          src={`/api/coin-icon/${coin}`}
          alt=""
          width={18}
          height={18}
          onError={() => setFailed(true)}
        />
      )}
    </span>
  );
}

export default function App() {
  const [page, setPage] = useState<Page>(pageFromHash);
  const [botsTab, setBotsTab] = useState<BotsTab>(botsTabFromHash);
  const [status, setStatus] = useState<Status>("fetching");
  const [tao, setTao] = useState<TaoWallet["status"] | null>(null);
  const [settings, setSettings] = useState<Settings | null>(null);
  const [switching, setSwitching] = useState(false);
  // What the last switch said when it didn't go as asked: refused, or buys still live.
  const [killNote, setKillNote] = useState<string | null>(null);
  const [tickers, setTickers] = useState<Ticker[]>([]);
  const [global, setGlobal] = useState<MarketGlobal | null>(null);
  const [fear, setFear] = useState<Sentiment | null>(null);
  const [fearAt, setFearAt] = useState<DOMRect | null>(null);
  const [total, setTotal] = useState<{ usd: string; rates: Record<string, string> } | null>(null);
  const [currency, setCurrency] = useState<Currency>(readCurrency);
  const pickCurrency = (code: Currency) => {
    setCurrency(code);
    try {
      window.localStorage.setItem(CURRENCY_KEY, code);
    } catch {
      // private window: the choice lasts for this visit only
    }
  };
  const [flags, setFlags] = useState<Flags | null>(null);
  const features = useMemo(
    () => ({
      flags,
      switchFeature: (id: FeatureId, on: boolean) =>
        setFeature(id, on).then((next) => setFlags(next.flags)),
    }),
    [flags],
  );
  const [folded, setFolded] = useState(readFolded);
  const [drawer, setDrawer] = useState(false);

  useEffect(() => {
    const follow = () => {
      setPage(pageFromHash());
      setBotsTab(botsTabFromHash());
      setDrawer(false);
    };
    window.addEventListener("hashchange", follow);
    return () => window.removeEventListener("hashchange", follow);
  }, []);

  useEffect(() => {
    // Unreadable, every feature is as it starts: today's pages on, new ones off.
    getFeatures().then(
      (r) => setFlags(r.flags),
      () => setFlags({}),
    );
    const tick = () => {
      // Read again each tick: a desk opened before the api, or a switch made on Telegram,
      // shows the kill switch as it is within 30 seconds (audit 14).
      getSettings().then(setSettings, () => setSettings(null));
      getTickers(["BTC"]).then(
        (r) => setTickers(r.tickers),
        () => setTickers([]),
      );
      getGlobal().then(setGlobal, () => setGlobal(null));
    };
    const mood = () => getSentiment().then(setFear, () => setFear(null));
    const sum = () =>
      getPortfolio().then(
        (p) => {
          setTotal({ usd: p.total.value, rates: p.total.rates ?? {} });
          // The side panel's pills, whichever page is open (the coach doesn't read balances).
          setStatus(p.demo ? "demo" : "connected");
          setTao(p.wallets.tao.status);
        },
        () => {
          setTotal(null);
          setStatus("disconnected");
        },
      );
    tick();
    sum();
    mood();
    const timer = window.setInterval(tick, TICK_MS);
    const slow = window.setInterval(() => {
      sum();
      mood();
    }, TOTAL_MS);
    return () => {
      window.clearInterval(timer);
      window.clearInterval(slow);
    };
  }, []);

  const onStatus = useCallback((next: Status) => setStatus(next), []);
  const onTao = useCallback((next: TaoWallet["status"]) => setTao(next), []);

  // Unknown (the api unread), a click switches trading off: stopping is always allowed.
  const toggle = () => {
    setSwitching(true);
    setKillNote(null);
    setTrading(settings ? !settings.tradingOn : false).then(
      (next) => {
        setSettings(next);
        setSwitching(false);
        const live = next.stillLive ?? 0;
        if (!next.tradingOn && live > 0)
          setKillNote(
            `${live} ${live === 1 ? "buy is" : "buys are"} still live on Binance: the desk tries to cancel ${live === 1 ? "it" : "them"} every 30 seconds.`,
          );
      },
      (e: unknown) => {
        setSwitching(false);
        setKillNote(errorOf(e, "Trading wasn't switched. Try again."));
      },
    );
  };

  const fold = () => {
    setFolded(!folded);
    saveFolded(!folded);
  };

  const shows = (target: Page) => flags !== null && featureOn(flags, FEATURE_OF[target]);
  // Home is the first page switched on, in the rail's order: the Dashboard unless it's off
  // (owner, 5 Dec 2026); Settings is always on. A page switched off opens home, saying why
  // (not for the Dashboard itself: switching it off is how home moves). Null while loading.
  const home: Page =
    [...PAGES, PROFILE_PAGE, SETTINGS_PAGE].find((p) => shows(p.page))?.page ?? "settings";
  const hidden = flags === null ? null : shows(page) ? false : FEATURE_OF[page];
  const current: Page = hidden ? home : page;
  const homeName = [...PAGES, PROFILE_PAGE, SETTINGS_PAGE].find((p) => p.page === home)?.name;

  const link = ({ page: target, hash, name, Icon }: (typeof PAGES)[number]) =>
    shows(target) && (
      <a
        key={target}
        href={hash}
        aria-current={
          current === target ||
          (target === "trade" &&
            (current === "dca-book" || current === "trades" || current === "scan"))
            ? "page"
            : undefined
        }
        title={folded ? name : undefined}
      >
        <Icon />
        <span className="side-word">{name}</span>
      </a>
    );

  const binance = BINANCE[status];
  const wallet = taoPill(tao);
  const on = settings?.tradingOn ?? false;

  return (
    <div className={`app${folded ? " folded" : ""}${drawer ? " drawer" : ""}`}>
      <aside className="side" aria-label="Side panel">
        <div className="side-head">
          <a className="brand" href="#/">
            <Logo />
            <span className="side-word">trading-desk</span>
          </a>
        </div>
        {/* On the panel's edge, as Taostats has it: « folds, » opens. */}
        <button
          className="side-fold"
          type="button"
          onClick={fold}
          aria-label={folded ? "Expand side panel" : "Collapse side panel"}
          aria-expanded={!folded}
        >
          <CollapseIcon />
        </button>
        <nav className="side-nav" aria-label="Main">
          {PAGES.map(link)}
          <div className="side-rule" />
          {link(PROFILE_PAGE)}
          {link(SETTINGS_PAGE)}
        </nav>
        <div className="side-status">
          {/* Each opens Portfolio showing what that source holds. */}
          <a
            className="pill"
            href="#/portfolio?source=binance"
            title={folded ? binance.word : undefined}
            aria-label={`${binance.word}: what Binance holds`}
          >
            <PillLogo coin="BNB" />
            <span className="side-word">{binance.word}</span>
            <span className={`dot ${binance.dot}`} aria-hidden="true" />
          </a>
          <a
            className="pill"
            href="#/portfolio?source=ledger"
            title={wallet.title}
            aria-label={`${wallet.word}: what your Ledger holds. ${wallet.title}`}
          >
            <span className="pill-icon">
              <HardwareWalletIcon />
            </span>
            <span className="side-word">{wallet.word}</span>
            <span className={`dot ${wallet.dot}`} aria-hidden="true" />
          </a>
          <button
            className="pill kill"
            type="button"
            aria-pressed={on}
            disabled={switching}
            onClick={toggle}
            title={
              killNote ??
              (settings
                ? "Kill switch: off refuses every new order"
                : "Kill switch: the api hasn't answered; click to switch trading off")
            }
          >
            <span className="pill-icon">
              <PowerIcon />
            </span>
            <span className="side-word">
              {settings ? (on ? "Trading on" : "Trading off") : "Trading unknown"}
            </span>
            <span className={`switch${on ? " on" : ""}`} aria-hidden="true">
              <i />
            </span>
          </button>
          {killNote && (
            <p className="kill-note" role="alert">
              {killNote}
            </p>
          )}
        </div>
      </aside>
      <button
        className="side-scrim"
        type="button"
        aria-label="Close menu"
        tabIndex={-1}
        onClick={() => setDrawer(false)}
      />
      <div className="main">
        <header className="top">
          <button
            className="icon-btn menu-btn"
            type="button"
            aria-label="Open menu"
            onClick={() => setDrawer(true)}
          >
            <MenuIcon />
          </button>
          <div className="tickers num" aria-label="Market">
            {tickers.map((t) => (
              <a key={t.coin} className="tick" href="#/trades" title="Bitcoin's price">
                <span className="tick-coin">{t.coin}</span>
                <span>
                  <b>{Math.round(Number(t.price)).toLocaleString("en-AU")}</b>{" "}
                  <span className={trend(t.change24h)}>{percent(t.change24h)}</span>
                </span>
              </a>
            ))}
            {global?.btcShare && (
              <span
                className="tick"
                title="Bitcoin's share of the whole market. Falling: money is moving into altcoins."
              >
                <span className="tick-coin">BTC dominance</span>
                <span>
                  <b>{Number(global.btcShare).toFixed(1)}%</b>{" "}
                  {(() => {
                    const moved = dominanceMove(global, tickers);
                    return moved === null ? null : (
                      <span className={trend(String(moved))}>
                        {moved > 0 ? "+" : moved < 0 ? "−" : ""}
                        {Math.abs(moved).toFixed(1)}%
                      </span>
                    );
                  })()}
                </span>
              </span>
            )}
            {global?.cap && (
              <span className="tick" title="The whole crypto market's size and its 24h change">
                <span className="tick-coin">Market cap</span>
                <span>
                  <b>{usdShort(global.cap)}</b>{" "}
                  <span className={trend(global.capChange ?? null)}>
                    {percent(global.capChange ?? null)}
                  </span>
                </span>
              </span>
            )}
            {fear && (
              <button
                type="button"
                className={`tick tick-fear ${fearMood(fear.value)}`}
                aria-label={`Fear & Greed ${fear.value}, ${fear.label}: details`}
                onClick={(e) => setFearAt(e.currentTarget.getBoundingClientRect())}
              >
                <span className="tick-coin">Fear &amp; Greed</span>
                <span>
                  <b>{fear.value}</b> <span className="tick-mood">{fear.label}</span>
                </span>
              </button>
            )}
          </div>
          <FearPanel at={fearAt} onClose={() => setFearAt(null)} />
          <div className="spacer" />
          {total && (
            <button
              type="button"
              className="head-total num"
              aria-label={`Total value in ${currency}: show in ${nextCurrency(currency, total.rates)}`}
              title="Click for the next currency"
              onClick={() => pickCurrency(nextCurrency(currency, total.rates))}
            >
              <WalletIcon />
              <span key={currency} className="head-total-figures">
                <b>{money(currency, total.rates).whole(total.usd)}</b>
                <small>
                  ≈{" "}
                  {currency === "BTC"
                    ? money("AUD", total.rates).whole(total.usd)
                    : money("BTC", total.rates).whole(total.usd)}
                </small>
              </span>
            </button>
          )}
        </header>
        <DisplayCurrency.Provider value={{ currency, rates: total?.rates }}>
          <FeaturesContext.Provider value={features}>
            {hidden && hidden !== "dashboard" && (
              <p className="feature-off" role="status">
                {FEATURES.find((f) => f.id === hidden)?.name} is off, so this opened{" "}
                {home === "dashboard" ? "the Dashboard" : homeName}.{" "}
                <a href="#/settings">Turn it on in Settings</a>
              </p>
            )}
            <PageFailed key={current}>
              <Suspense
                fallback={
                  <main className="wrap" aria-busy="true">
                    <p className="muted">Loading…</p>
                  </main>
                }
              >
                {hidden === null && page !== "settings" ? (
                  <main className="wrap" aria-busy="true">
                    <p className="muted">Loading…</p>
                  </main>
                ) : current === "trade" ||
                  current === "dca-book" ||
                  current === "trades" ||
                  current === "scan" ? (
                  <TradeHome
                    tab={current === "trades" || current === "scan" ? current : "dca"}
                    tradingOn={settings ? settings.tradingOn : null}
                    fear={fear}
                    global={global}
                  />
                ) : current === "bots" ? (
                  <BotsHome tab={botsTab} />
                ) : current === "backtest" ? (
                  <BacktestPage />
                ) : current === "risk" ? (
                  <RiskPage />
                ) : current === "tax" ? (
                  <TaxPage />
                ) : current === "settings" ? (
                  <SettingsPage />
                ) : current === "profile" ? (
                  <ProfilePage />
                ) : current === "journal" ? (
                  <Journal />
                ) : current === "portfolio" ? (
                  <Portfolio onStatus={onStatus} onTao={onTao} currency={currency} />
                ) : (
                  <Coach />
                )}
              </Suspense>
            </PageFailed>
          </FeaturesContext.Provider>
        </DisplayCurrency.Provider>
      </div>
    </div>
  );
}
