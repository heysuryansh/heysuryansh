# Raven notification platform

Raven's earlier product, a single API for transactional messages. I worked on it as a product designer from 2022 to the end of 2023.

<a href="https://www.raven.dev/"><img src="https://www.raven.dev/how_it_works_1.png" alt="Raven's Connect your provider screen: a grid of messaging providers and a Connect button" width="100%"></a>

<sub>Image: Raven, from the public product site, <a href="https://www.raven.dev/">raven.dev</a>.</sub>

The product description on this page comes from the public site. The product belongs to Raven, so the screens stay there and I link to them.

## The problem

A product sends its users many transactional messages: one-time passwords, order updates, payment receipts. Each channel has its own providers, each provider has its own API, and each keeps its own logs. An engineering team ends up maintaining all of them, and a support team has no single place to see what a user was sent.

## What the product does

Raven puts one platform between a product and its messaging providers. The site describes four parts:

| Part | What it does |
|---|---|
| Channel management | One API for every channel: SMS, email, push, WhatsApp, voice, in-app and chat. The site lists 40+ providers across 10 channels. |
| No-code template editor | Teams add or change a notification without a deployment, with consistent content across channels. |
| Orchestration | Fallbacks, retries and rules, so a critical message still arrives, routed to the channel a user prefers. |
| Logs and analytics | Logs and data from every provider in one dashboard. |

Getting started is three steps: connect a provider, set up the notification workflow, trigger messages through the Raven API.

## Who used it

Engineering and product teams. The audience is technical, and the design job is to make infrastructure legible: which provider is connected, which rule fired, where a message stopped.

## Scale, as the site states it

| | |
|---|---|
| **8M+** | API requests in a month |
| **15M+** | notifications delivered in a month |
| **99.99%** | infrastructure uptime |
| **100 ms** | average latency in sending to a provider |

These are Raven's published figures from 2023. They describe the platform, not the design work.

## What this page does not show

My own design decisions on the product, the alternatives I rejected, and the screens. I will add them here.

## See the work

- [raven.dev](https://www.raven.dev/)
- What I did at Raven after this: [Raven UI](raven-ui.md) · [Near-miss reporting](near-miss-reporting.md) · [Raven Copilot](raven-copilot.md)
