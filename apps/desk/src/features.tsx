// Feature flags (decision 85): the one list of the desk's pages and features, each switched on or
// off in Settings › Pages. The api keeps only the owner's choices; a feature they haven't touched
// is on when `startsOn` says so. Off only hides it and skips loading its code: no order, bot,
// check or agent reads these.
//
// To add a feature behind a switch: add a line here with `startsOn: false` (it arrives off,
// tagged New), then wrap what it shows in `useFeature("<id>")` or `<Feature id="<id>">`.
import { createContext, type ReactNode, useContext } from "react";

export type FeatureId =
  | "dashboard"
  | "portfolio"
  | "journal"
  | "trade"
  | "trades"
  | "backtest"
  | "risk"
  | "tax"
  | "bots"
  | "profile"
  | "settings";

export type FeatureInfo = {
  id: FeatureId;
  name: string;
  what: string;
  // On before the owner chooses: today's pages are, so nothing vanished when the switches came.
  startsOn: boolean;
  // Settings: the way back to the switches (the Dashboard may go, owner 5 Dec 2026).
  always?: boolean;
  // What keeps running while it's hidden, said beside its switch when it's off.
  keeps?: string;
};

export const FEATURES: FeatureInfo[] = [
  {
    id: "dashboard",
    name: "Dashboard",
    what: "The morning view and its widgets",
    startsOn: true,
    keeps: "Telegram messages and the Monday close-out keep running",
  },
  { id: "portfolio", name: "Portfolio", what: "Binance and your Ledger", startsOn: true },
  { id: "journal", name: "Journal", what: "Your trades with tags and notes", startsOn: true },
  {
    id: "trade",
    name: "Accumulate",
    what: "The DCA book: positions, the monthly goal and orders",
    startsOn: true,
    keeps: "Open trades keep their stops and targets; DCA limits stay open",
  },
  {
    // One book (decision 108): with the Trading account merged into the DCA book, Trade shows
    // Weekly DCA alone. Off hides the Trades and Market scan tabs; nothing is cancelled.
    id: "trades",
    name: "Trades and Market scan",
    what: "The Trading account and its scan, as tabs on the Trade page",
    startsOn: true,
    keeps: "Its trades moved into the DCA book stay there",
  },
  {
    id: "backtest",
    name: "Backtest",
    what: "Test a style on one coin's past candles, up to 3 months",
    startsOn: true,
  },
  {
    id: "risk",
    name: "Risk",
    what: "The biggest risks to your holdings",
    startsOn: true,
    keeps: "Your limits are still checked on every order",
  },
  {
    id: "tax",
    name: "Tax",
    what: "Gains and losses by financial year, lots, and staking income",
    startsOn: true,
  },
  {
    id: "bots",
    name: "Bots",
    what: "Swing bots and Grid bots",
    startsOn: true,
    keeps: "Bots you switched on keep running",
  },
  {
    id: "profile",
    name: "Profile",
    what: "Your Investment Policy Statement and My agents",
    startsOn: true,
  },
  { id: "settings", name: "Settings", what: "This page", startsOn: true, always: true },
];

export type Flags = Partial<Record<string, boolean>>;

export function featureOn(flags: Flags, id: FeatureId): boolean {
  const info = FEATURES.find((f) => f.id === id);
  if (!info) return false;
  if (info.always) return true;
  return flags[id] ?? info.startsOn;
}

// A feature that starts off and that the owner hasn't switched yet: tagged New in Settings.
export const isNew = (flags: Flags, info: FeatureInfo) =>
  !info.startsOn && flags[info.id] === undefined;

type Features = {
  // Null until the api answers; then the owner's choices (empty if it couldn't be read).
  flags: Flags | null;
  switchFeature: (id: FeatureId, on: boolean) => Promise<void>;
};

export const FeaturesContext = createContext<Features>({
  flags: {},
  switchFeature: () => Promise.resolve(),
});

export const useFeatures = () => useContext(FeaturesContext);

// Whether a feature shows. Off while the flags are loading, so a hidden page never flashes up.
export function useFeature(id: FeatureId): boolean {
  const { flags } = useFeatures();
  return flags !== null && featureOn(flags, id);
}

export function Feature({ id, children }: { id: FeatureId; children: ReactNode }) {
  return useFeature(id) ? children : null;
}
