# How I decide

This page is for anyone judging my design judgement. It takes five decisions from the tools on this profile and shows the thinking behind each: the problem, what I assumed, what the evidence said, the options, what I chose and what it cost. Every claim links to a commit, so you can check it against the history.

## The method

I use the same five steps each time. The cases below show where they held and where I skipped one and paid for it.

1. **Name the problem as the person's pain,** not as the fix I already have in mind.
2. **Write down my assumption.** Most of my mistakes on this page started as an assumption I never said out loud.
3. **Test it against evidence:** a measurement, a live run, a real output. Not a design file, and not my sense that it looks right.
4. **Choose the simplest change that solves the whole problem,** and name what it costs.
5. **Check the result against the original problem,** not against the change I made.

---

## 1. A banner that showed nothing the product makes

**The problem.** The Studio card is the first thing a reviewer sees of Studio. It had to show, at a glance, that the tool makes real video.

**What I assumed.** That a phone with a reel on it would say "video tool". It did say that, about any video tool.

**The evidence.** The [first banner](https://github.com/heysuryansh/studio/commit/5cce0641e4303e33cb7549250e60aeccbce7744d) used placeholder content ("@yourname") in a phone that was not the shape of a real 6.7-inch phone. It looked like a stock mockup and proved nothing.

| First | Second | Current |
|---|---|---|
| <img src="https://raw.githubusercontent.com/heysuryansh/studio/5cce0641e4303e33cb7549250e60aeccbce7744d/docs/banner.png" alt="First Studio banner: navy background, one phone with placeholder text"> | <img src="https://raw.githubusercontent.com/heysuryansh/studio/e335e85fc2be0f2abb3963f094af9e61fe8ca723/docs/banner.png" alt="Second Studio banner: two phones showing real reel frames"> | <img src="https://raw.githubusercontent.com/heysuryansh/studio/0ea666bf13accebb7747e97a43a1d18c5e08414a/docs/banner.png" alt="Current Studio banner: light card, uppercase headline, one blue button"> |

**What I tried, in order.**

- [Real output](https://github.com/heysuryansh/studio/commit/e335e85fc2be0f2abb3963f094af9e61fe8ca723): frames from reels the tool had made, in a correctly proportioned phone. This fixed the proof and exposed a second problem: the banner now matched nothing else on the profile.
- [One layout for every tool](https://github.com/heysuryansh/studio/commit/d2bc111c26b59874a51993bd4c1969a0525a3212). Consistent, but three lines of small text competed with the headline.
- [An editorial system](https://github.com/heysuryansh/studio/commit/ddd1fe1366101396057fada1a4a1ad733433f935): one typeface, ink on paper, the headline carries the message, and colour appears on one button only.
- [Checked at the size people see it](https://github.com/heysuryansh/studio/commit/0ea666bf13accebb7747e97a43a1d18c5e08414a). At profile width the small text could not be read, so it grew, and a dark version was added.

**What it cost.** Character. Every banner now shares one structure, so no single tool stands out by style. I accepted that because a reviewer compares the products, and a shared frame makes the comparison fair.

**What I took away.** In that last check I also found the banner claiming 25 screens. That count included the cover and the case study page; the designed screens number 23. A number on a banner is a claim, and I now count before I print it.

---

## 2. Fixing the cards when the products were the problem

**The problem.** After step 1, every card looked like one family. Then a reviewer clicked through and landed on a product that looked nothing like its card.

**What I assumed.** That consistency was a property of the profile page.

**The evidence.** Studio opened in navy blue. BhūmiCheck opened in dark green with serif type. The profile showed three visual languages, and the cards were now promising something the products did not deliver.

| BhūmiCheck card, first | BhūmiCheck card, current |
|---|---|
| <img src="https://raw.githubusercontent.com/heysuryansh/bhumicheck/ba73d57948e6533500fc1ff1b6a2ef7c8321ab90/docs/banner.png" alt="First BhūmiCheck banner: dark green with a serif wordmark"> | <img src="https://raw.githubusercontent.com/heysuryansh/bhumicheck/33d6b5d79500b3f863eb591856beb439168c37fd/docs/banner.png" alt="Current BhūmiCheck banner: light card with a screenshot of the restyled product"> |

**The options.**

- Redraw the cards to look like each product. Honest, but it would undo the shared system and leave three languages.
- Restyle the products to the system the cards use. More work, and it changes software people use, not just its advertising.

**What I chose.** I [restyled the products](https://github.com/heysuryansh/bhumicheck/commit/6d49ee0): same typeface, same ink, no shadows, one accent on one control. The card now shows a screenshot of the restyled page, not a drawing of it. The [PDF report followed](https://github.com/heysuryansh/bhumicheck/commit/b862355), because it was the last place still printing the old green.

**What it cost.** BhūmiCheck lost a look that suited its subject. The map and the report read as more neutral now.

**What I took away.** Consistency belongs to the whole path a person walks, not to the screen I happen to be designing. The card and the product it opens are one experience.

---

## 3. A grey I trusted instead of measuring

**The problem.** Secondary text, such as captions and labels, has to be readable.

**What I assumed.** That the grey in the design file was correct, because it came from the design file.

**The evidence.** I [shipped `#A7A7A7`](https://github.com/heysuryansh/studio/commit/68674bd6095f8c2627dfa50ac86a8a2a24f9a254) on a near-white page. Measured, that is about 2.3 to 1, well below the 4.5 to 1 that body text needs.

| Grey | Contrast on the page | Where it belongs |
|---|---|---|
| `#A7A7A7` | about 2.3 to 1 | Dark surfaces only |
| `#666666` | 5.4 to 1 | Light surfaces |

**What I chose.** I [replaced it](https://github.com/heysuryansh/studio/commit/a07d5fd3301be1933ae8a1d0461324eaac1c652c) the same night. The file's grey was right for text on dark surfaces; I had used it on the wrong one.

**What I took away.** A swatch is a suggestion. The measured contrast on the real background decides. This is step 3 of the method, and the one I skipped.

---

## 4. A feature that failed every live test

**The problem.** BhūmiCheck's report includes nearby amenities. In every live test, the report loaded and that section stayed empty.

**What I assumed.** That the open map service it asked was reliable enough to call once.

**The evidence.** It was over capacity each time I tried. The page waited on it, so a single slow source held up the useful parts of the report.

**The options.**

- Hide the section. Simple, but it removes something buyers want and hides the failure.
- Retry the same service. Cheap, but it fails the same way under the same load.
- Show the report first, then fill amenities from a second source when the first is busy.

**What I chose.** The third, in two commits: [show the rest of the report at once](https://github.com/heysuryansh/bhumicheck/commit/2091275) and let amenities arrive later, then [ask a second source](https://github.com/heysuryansh/bhumicheck/commit/1542819) when the first is busy.

**What it cost.** The second source is slower and returns shorter lists. So a count that was cut short shows a plus sign (for example "20+") and does not pretend to be complete.

**What I took away.** When a dependency can fail, design the failure first: what the person sees, and what you must not claim.

---

## 5. A scanner that claimed more than a photo can prove

Valuater identifies and values a collectible from a photo. It changed four times in one day, and each change removed a reason someone would stop using it.

| What stopped people | What I assumed | What I changed |
|---|---|---|
| A sign-in screen before anything else | People would sign in to try it | [Removed](https://github.com/heysuryansh/valuater/commit/a969164a1cc40573e9e7897bb09befc2a369553b). The first screen is a full sample result, no account. |
| Scanning needed your own API key | Developers would add a key | [A hosted function](https://github.com/heysuryansh/valuater/commit/da3d040a5146ed47396c4fa08cfc1d25764e8c18) holds one key and accepts calls only from this site. Cost: everyone shares one free quota. |
| The first scan took over 20 seconds | The best model gives the best answer | Measured each model: the two largest timed out. [Fast models first](https://github.com/heysuryansh/valuater/commit/0b9c87ee0c6f263c527a3115f9ec84c5f6c5970a), about 2 seconds for the same question. |
| It called a poster an original | The model would know what a photo cannot show | [Reproductions are named and valued as reproductions](https://github.com/heysuryansh/valuater/commit/308ee088ac8d1227b0c5c60bc73cac4922efebea), and confidence from a photo stops at 90%. |

The last one mattered most. Given a photo of a *Starry Night* print, it answered "original oil on canvas" at 100% confidence. A photo cannot prove an original, so 100% was a false claim, however good the identification. The same photo now reads "Poster/Print Reproduction" at 85%.

**What I took away.** Confidence is part of the interface. When the evidence has a ceiling, the number shown should have one too.

---

## The pattern across the five

Looking back, the failures share three causes:

- **I trusted a source without testing it:** the design file's grey, the order of the models, the map service.
- **I fixed what I was looking at, not the problem:** the cards before the products.
- **A claim went further than the evidence:** 25 screens that were 23, 100% confidence from one photo.

Each is a step of the method I skipped. Writing them down is how I stop skipping them.

## What this page does not show

Research with other people. These decisions were tested against measurements, live runs and real outputs, not interviews or usability sessions. That is the gap I would close first on any of these tools.
