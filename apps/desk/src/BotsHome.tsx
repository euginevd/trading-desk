// The Bots page: Swing bots and Grid bots, one row of tabs (owner, 5 Dec 2026; Weekly DCA moved to
// the Trade page). Swing bots are short deals that buy dips and sell the whole deal at a small
// profit, for a sideways market, on a budget of their own. Grid bots trade inside a set range.
// Every tab is a link, so the old #/dca and #/grid links open it.
import BotsPage from "./BotsPage";
import { GridLinesIcon, SwingIcon } from "./icons";

export type BotsTab = "opportunities" | "grid";

const TABS: [BotsTab, string, string, string, () => React.JSX.Element][] = [
  ["opportunities", "Swing bots", "#/bots", "Short deals for a sideways market", SwingIcon],
  ["grid", "Grid bots", "#/bots?grid", "Trade inside a set range", GridLinesIcon],
];

export default function BotsHome({ tab }: { tab: BotsTab }) {
  return (
    <>
      <nav className="botsh-tabs wrap" aria-label="Bots">
        <div className="track">
          {TABS.map(([key, name, href, words, Icon]) => (
            <a key={key} href={href} aria-current={tab === key ? "page" : undefined} title={words}>
              <Icon />
              {name}
            </a>
          ))}
        </div>
      </nav>
      <BotsPage
        only={tab === "grid" ? "grid" : "dca"}
        note={
          tab === "opportunities" ? (
            <p className="botsh-budget">
              <b>Budget: none allocated yet.</b> Swing bots spend money of their own, kept apart
              from Weekly DCA and the Trading account.
            </p>
          ) : null
        }
      />
    </>
  );
}
