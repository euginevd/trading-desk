# 0085. Feature flags

**Status:** Accepted, 20 November 2026

## Decision

Feature flags: hide only, one registry, new ones off.

The owner wants to choose what's on the desk, and to add features behind a switch from now on. One registry in the desk lists each page or feature (id, name, one line, kind); Settings › Pages shows a switch for each, saved in the api's local store (`GET`/`PUT /settings/features`) so it holds across browsers, not in localStorage. Off hides it from the side panel and the Dashboard and skips loading its code (React.lazy); a link to it opens the Dashboard with a note pointing to Settings. Off never stops anything: bots, open trades' stops and targets, the risk checks on every order and the agents keep running, and the kill switch stays the one way to stop trading (a hidden page silently disarming a protection was the risk the owner chose against). Dashboard and Settings are always on (since decision 104, only Settings). Today's pages start on, so nothing vanishes on upgrade; each feature added later starts off, tagged New, until the owner turns it on. First build: the six pages; Dashboard widgets and Bots tabs can join the registry later, a line each.
