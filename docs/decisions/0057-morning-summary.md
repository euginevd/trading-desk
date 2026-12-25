# 0057. Morning summary

**Status:** Accepted, 15 November 2026

## Decision

A morning summary on the owner's phone through their own Telegram bot.

The bot token is saved from Settings to `.env` like the AI key (decision 51); the chat is linked only by a one-time code the owner sends the bot from Settings (bot names are public, so a stranger's message is never taken), and kept; one message a day at a set Sydney time with the coach's mood line, key points and deposits left, sent by the watcher, tried once a day. Telegram sees those figures, never keys. Credentials saved from Settings are reloaded from the mounted `.env` at start-up.

## Rationale

The owner chose the summary only, over alerts and fills.

## Alternatives

- Price alerts or fills by Telegram, for now.

The Plan page is renamed Profile and sits above Settings in the side panel (the owner's request, 15 Nov 2026); decision 52 still describes it.
