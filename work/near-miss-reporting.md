# Near-miss reporting

Safety reporting for process plants at Raven, 2026, on web and mobile. My part was the visual and interaction design and the React front-end, on the shared [Raven UI](raven-ui.md) system.

<a href="https://heysuryansh.vercel.app/work/near-miss-reporting.html"><img src="https://heysuryansh.vercel.app/media/near-miss-reporting-cover.png" alt="Near-miss reporting cover: the desk form and the phone chat filling the same report" width="100%"></a>

<sub>Client names, plants and data are mock. The full case study, with the screens in motion, is on <a href="https://heysuryansh.vercel.app/work/near-miss-reporting.html">my portfolio site</a>.</sub>

## The problem

Near misses are the warning before the accident. On a plant floor, a dripping valve or an unsecured ladder is easy to notice and easy to forget. Paper forms and long web forms meant most of these sightings stayed in someone's head.

Safety teams needed more reports, cleaner data and a clear review path, without slowing down the people doing the reporting.

## Decisions

**Two ways in, one report.** Workers on a round have a phone in one gloved hand. They will answer a question. They will not fill twelve fields. Supervisors at a desk want the full form. Building two products would have split the data and the review path.

So the chat is a guided way of filling the same form. Each answer maps to a field, the worker sees a draft and submits it, and the safety manager receives one shape of report whichever way it came in.

| What the worker says | Field it fills |
|---|---|
| "Oil drip under the inlet valve at Pump Bay 3." | Title and Area, from the plant map |
| Sent at 07:40 | Date and time, from the phone |
| "No, the area was clear." | People and impact: no injury |
| Photo attached | Evidence, stays with the report |

The cost is a chat that cannot wander. It asks, it does not converse.

<img src="../assets/work/near-miss-two-ways.jpg" alt="A phone chat on the left and the desk form on the right, both holding the same draft report" width="100%">

**Built for gloves.** One question a screen. One tap adds the photo, and the phone fills the location from the plant map, so the worker only checks it. Severity is three full-width choices written as outcomes, not a dropdown of codes. The whole card is the target.

**One dialog pattern for the whole review path.** A report passes through four people before it closes: worker, safety manager, head of department, team. Each hand-off is a decision dialog, and each one used to be worded differently. I wrote them as one pattern: the question in the title, the consequence in the body, the safe action on the left. Returns always ask for a note, so nobody gets a report back without knowing why. Four variants cover the whole path.

<img src="../assets/work/near-miss-review-flow.jpg" alt="The four roles in the review path and the four decision dialogs written to one pattern" width="100%">

**Owner and status change together.** The safety manager picks an owner and approves in one view, so nobody is left guessing who has the report.

**Colour with one job each.** A deep purple, `#4A148C`, carries navigation and actions and is never a signal. Severity and status use the locked Raven UI families, so the amber on a worker's phone is the amber on the manager's queue.

**A dashboard that answers three questions: where, what, and how fast.** Leadership does not read reports one by one. The analysis view groups them by area and category and shows the time to close, with PDF and Excel exports for audits. Charts use the product colour at one weight. Status and severity colours stay out, so nothing on the dashboard looks like an alarm unless it is one.

<img src="../assets/work/near-miss-analysis.jpg" alt="The analysis view: report counts, reports by area and reports per week, in the product colour only" width="100%">

## Outcome

Shipped. Workers get a reporting path that feels like a message. Safety managers get structured, comparable reports and a single review flow. Leadership gets the analysis view and audit exports.

Impact has not been measured yet. The first thing to measure is reports per site, before and after.

## What I would do next

Test the chat in the field with gloves and glare, and add offline drafts for areas with no signal.

## Built with

React, MUI, Raven UI.

## See the work

- [Full case study on my portfolio site](https://heysuryansh.vercel.app/work/near-miss-reporting.html)
- The system underneath: [Raven UI](raven-ui.md)
