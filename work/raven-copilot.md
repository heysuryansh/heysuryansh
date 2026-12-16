# Raven Copilot

An AI assistant that answers from a plant's own documents, at Raven, 2026, on web. My part was the visual and interaction design and the React front-end, on the shared [Raven UI](raven-ui.md) system.

<a href="https://heysuryansh.vercel.app/work/raven-copilot.html"><img src="https://heysuryansh.vercel.app/media/raven-copilot-cover.png" alt="Raven Copilot cover: an answer with numbered citations beside the source page it came from" width="100%"></a>

<sub>Client names, plants and data are mock. The full case study, with the screens in motion, is on <a href="https://heysuryansh.vercel.app/work/raven-copilot.html">my portfolio site</a>.</sub>

## The problem

A plant runs on thousands of documents: operating procedures, piping drawings, datasheets and years of incident reports. The answer exists. It is on page 47 of a PDF nobody can find. Engineers spend real time hunting for one valve number or one step.

In a safety setting, a chatbot that answers confidently but cannot show its source is worse than no chatbot. So the brief I designed to was trust: a fast answer, always next to its evidence, and an honest way to say "I don't know".

## Decisions

**Evidence beside the answer.** I split the screen instead of stacking sources under the answer. An engineer reading step 3 can see the procedure page it came from without scrolling, and click a citation pill to light the matching source card. A pill opens the source at the cited page, with the quoted line marked.

The trade-off is width. The answer column is narrower than a plain chat. For short procedural answers that was worth it. Long explanations wrap more, which I accepted.

<img src="../assets/work/raven-copilot-evidence.jpg" alt="Citation pills after each claim, the source card with its quote, and the four behaviour rules" width="100%">

<img src="../assets/work/raven-copilot-citation.jpg" alt="A citation pill opens the procedure at page 4 with the quoted line highlighted" width="100%">

**Four rules the answer design follows.**

| Rule | What it means on screen |
|---|---|
| Cite every claim | No step appears without a numbered source. |
| Quote safety steps | Isolation and lock-out steps are quoted from the procedure, never reworded. |
| Name the page | Each source card names the document and the page. |
| Say when it is not there | If the documents do not cover it, the copilot says so and names who to ask. |

**The quiet states are designed, not left to a spinner.**

- **Searching.** The copilot names the documents it is reading, so people see the scope of an answer before the answer.
- **Not found.** "I don't know" is an answer. A wrong torque value is worse than none, so the copilot does not guess and points to the best person to ask.
- **Feedback.** Two words, not a five-star scale. "Needs a fix" opens a one-line note that goes to the owner of the source document, and the answer stays flagged until they review it.

<img src="../assets/work/raven-copilot-states.jpg" alt="Three designed states: searching, not found, and feedback" width="100%">

**Deep blue for calm, amber only for caution.** The copilot shares Raven UI's type, spacing and components. Its own identity is one primary blue, `#01579B`, plus three tints with one job each: evidence, caution and quotation.

## Outcome

Shipped. Engineers get a first answer with the evidence one click away, so they can check it and not take it on faith.

Impact has not been measured yet. The first thing to measure is how many answers are opened at their source.

## What I would do next

Drawing-aware answers that highlight the exact valve on the P&ID, and a review mode where safety teams correct an answer at its source.

## Built with

React, MUI, Raven UI.

## See the work

- [Full case study on my portfolio site](https://heysuryansh.vercel.app/work/raven-copilot.html)
- The system underneath: [Raven UI](raven-ui.md)
