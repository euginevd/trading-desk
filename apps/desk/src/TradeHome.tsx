// The Trade page (owner, 5 Dec 2026): Weekly DCA and Trades, the two ways the owner buys, from one
// pool of USDC, then Market scan, the agent's setups for Trades. Weekly DCA is the DCA book run by
// dca-agent and opens first; Trades is the Trading account; Market scan is the same account's scan
// (decision 105: one row of tabs, no second row). Each tab is a link: #/trade and #/dca-book (with
// its options) open Weekly DCA, #/trades the Trading account, #/scan its scan. The tab bar is the
// Bots page's, so the two pages look alike.
import DcaBookPage from "./DcaBookPage";
import { BoltIcon, CoinsIcon, LayersIcon } from "./icons";
import PotPage from "./PotPage";
import type { MarketGlobal, Sentiment } from "./types";

export type TradeTab = "dca" | "trades" | "scan";

const TABS: [TradeTab, string, string, string, () => React.JSX.Element][] = [
  ["dca", "Weekly DCA", "#/trade", "Buy and hold for years, on the weekly plan", LayersIcon],
  ["trades", "Trades", "#/trades", "The Trading account: positions, ladders and orders", CoinsIcon],
  ["scan", "Market scan", "#/scan", "The agent's setups for Trades, and Scan now", BoltIcon],
];

export default function TradeHome({
  tab,
  tradingOn,
  fear,
  global,
}: {
  tab: TradeTab;
  tradingOn: boolean | null;
  fear: Sentiment | null;
  global: MarketGlobal | null;
}) {
  return (
    <>
      <nav className="botsh-tabs wrap" aria-label="Trade">
        <div className="track">
          {TABS.map(([key, name, href, words, Icon]) => (
            <a key={key} href={href} aria-current={tab === key ? "page" : undefined} title={words}>
              <Icon />
              {name}
            </a>
          ))}
        </div>
      </nav>
      {tab === "dca" ? (
        <DcaBookPage />
      ) : (
        <PotPage
          view={tab === "scan" ? "scan" : "mine"}
          tradingOn={tradingOn}
          fear={fear}
          global={global}
        />
      )}
    </>
  );
}
