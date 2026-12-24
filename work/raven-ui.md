# Raven Design System

A design system for four Raven products, 2026, earlier called Raven UI. I did it solo: visual direction, tokens, React components and documentation.

<a href="https://heysuryansh.vercel.app/work/raven-design-system"><img src="https://heysuryansh.vercel.app/media/raven-ui-cover.png" alt="Raven Design System cover: one screen layout shown in four product themes" width="100%"></a>

<sub>Client names, plants and data are mock. The full case study, with the screens in motion, is on <a href="https://heysuryansh.vercel.app/work/raven-design-system">my portfolio site</a>.</sub>

## The problem

Raven builds AI tools for process plants. Four products were in use: near-miss reporting (NMMS), Raven Copilot, ESS and the P&ID tool. Each had been built quickly around its own users. When I looked across them, the same action was drawn four ways and the same status meant four different colours.

In most software that is a polish problem. Here it is a reading problem. A shift supervisor scanning a queue of near misses should not have to relearn what amber means in the next tool. AI coding agents writing new screens also had nothing consistent to copy.

<img src="../assets/work/raven-ui-before.jpg" alt="Before: the same submit button drawn four ways and the same finished status in four greens" width="100%">

## Decisions

**Three tiers of tokens.** Lock what affects safety, free what affects identity.

| Tier | What is in it | Who can change it |
|---|---|---|
| Locked | Status colours, type scale, spacing, focus states | No product theme |
| Guided | Layout, tables, dialogs, with documented props | Within the pattern |
| Free | Primary colour, illustration, feature screens | The product team |

The cost is real. Teams lose the freedom to tune status colours to their palette. A warm theme like copper sits close to the warning amber, so it needs its own contrast check. I accepted that, because the alternative was a status that means one thing in one tool and something else in the next.

<img src="../assets/work/raven-ui-tiers.jpg" alt="Three tiers across four themes: the button colour is free, the search field is guided, the status chip is locked" width="100%">

**Five status families, not twelve colours.** The obvious option was one colour for each of the twelve workflow states. It looks complete in a spec and fails on a real queue, because nobody holds twelve colours in their head. I grouped states by what they ask of the reader and gave colour to the group.

| Family | States |
|---|---|
| Neutral | Draft, Cancelled |
| Waiting | Pending review, Awaiting info, Pending approval |
| Active | In investigation, Action in progress |
| Decision | Approved, Classified |
| Terminal | Closed, Rejected, Archived |

Every chip has a dot and a sentence-case label, so colour is never the only signal. The chip is never themed: it is the same in purple NMMS and in copper ESS.

<img src="../assets/work/raven-ui-status.jpg" alt="The reports queue with status chips, and all twelve workflow states grouped into five families" width="100%">

**A visual language with depth.** I tested three routes on the same button and status chip. Flat and quiet turned the four products into one screen with a hue swap, so teams would add their own touches and drift again. Outlined, high contrast risked fading on bright tablets, and uppercase status read as alarm when nothing was wrong. I chose the third: a brand-tinted shadow, gloss and a soft rim over the product colour. On a bright tablet at arm's length, often used with gloves, a flat button read as a label. The rim and shadow give the target an edge.

<img src="../assets/work/raven-ui-routes.jpg" alt="Three visual routes on the same button and chip: flat, outlined, and the chosen layered depth" width="100%">

**No heavy type.** Source Sans 3 at 400, 500 and 600 only. Safety screens are dense, and heavy labels everywhere turn a table into shouting. Hierarchy comes from size, spacing and colour. Tabular figures keep IDs aligned.

**One colour in, a whole theme out.** A product team supplies one base colour. The pressed state, tints, focus ring and tinted shadow are derived from it by rule. Icons share one construction: a 24 px grid, a 1.5 px stroke with round ends, no fills.

**Documentation as an interface, for people and for AI agents.** New screens at Raven are increasingly written with AI-assisted development. If the agent guesses, the system starts drifting again. Every component lives in Storybook with props, states and do and don't notes, on a hosted docs site, and Playwright screenshot checks catch visual changes. An MCP server points agents at that Storybook before they write code, and three skills, Build, Check and Present, carry the three tiers.

## Outcome

| | |
|---|---|
| **4 to 1** | button recipes. Every product uses the same layered button. |
| **12 to 5** | status colours. Twelve states read through five families. |
| **3** | token tiers: locked, guided and free. |
| **1** | variable re-themes a product. |

Shipped in all four products. These figures count what the system defines, not how people use it. Usage has not been measured yet, so I make no adoption or speed claims. The first thing to measure is component adoption per product.

## What I would change

The shadow costs contrast on dark themes and adds paint cost on low-end tablets. Next time I would test a flatter variant with a stronger rim before adding the second shadow layer.

Next: usage analytics in the library, a contrast pass on the lighter warning tones across all four themes, and a Figma library that mirrors the code tokens one to one.

## Built with

React, TypeScript, MUI, Storybook, Playwright, an MCP server.

## See the work

- [Full case study on my portfolio site](https://heysuryansh.vercel.app/work/raven-design-system)
- Built on this system: [Near-miss reporting](near-miss-reporting.md) · [Raven Copilot](raven-copilot.md)
