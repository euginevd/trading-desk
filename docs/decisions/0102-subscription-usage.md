# 0102. Subscription usage

**Status:** Accepted, 24 November 2026

## Decision

The subscription's usage: the plan for the whole account, the desk's own runs apart.

On the Claude subscription the desk recorded every run as $0 and kept nothing else, so the owner had no way to see how much of the plan it used. Anthropic reports plan usage only for the whole account, never per app: Claude Code's rate limit event carries each window's share (`unifiedWindows`: 5-hour and weekly, with reset times) on every run, and the run's result carries its tokens and `total_cost_usd`, what it would have cost at API prices. So Settings shows both, labelled apart: the plan's windows, the whole account's (Claude Code and claude.ai included), as of the desk's last run, since the desk only hears them when it runs; and this app's runs, tokens and API-equivalent cost, by Sydney day and month. Rejected: the desk's share as a percentage of the plan, by the window's rise across each run (other use in the same minutes counts as the desk's, the share moves in whole percents, and there's no reading before a run), and converting tokens to plan share (Anthropic doesn't publish the rate). A window whose reset time has passed shows as unknown, not still full. Flagged near at 80% or Claude's own warning. The API key gets the same, simpler: everything on it is this app's, so its card shows the month's spend against the cap as a meter, and its runs, tokens and billed dollars. Kept in `settings` (`sub_windows`, and `sub_usage_` or `api_usage_` with `d_<day>` or `m_<month>`); a failure to count never fails the plan (`ai_usage.py`).
