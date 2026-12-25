# 0076. Visual refresh

**Status:** Accepted, 17 November 2026

## Decision

A visual refresh of the whole desk, in its own language.

Made with the frontend-design skill at the owner's request to make the desk "visually stunning, modern and sleek". The layout, words and behaviour stay; the change is in the tokens and type. Surfaces step from a deeper ink-blue (`bg` #070B0D) up through `panel` and `panel-2`, so a card reads as raised without a shadow. The one bold element is type: the sentences every page leads with (decisions 62 to 66) and page titles are set in Newsreader (the variable font from npm, never a web font link, known-mistakes 25a), sized to Inter's x-height with `font-size-adjust`, with lining figures; Inter stays for every figure, label and control, with tabular figures. Raised controls and cards catch a hairline of light on their top edge (`--sheen`), the primary button brightens on hover, tabs and table rows answer the pointer, and a page's sentence settles in once as it opens; all motion stops under reduced motion. Plain links use the accent, not the browser's purple. The teal accent, up and down colours, and the dark-only rule are unchanged.

## Rationale

The owner's request of 17 Nov 2026.

## Alternatives

- Inter for everything and flat surfaces (decision 15).
