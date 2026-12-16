# How these got here

What I tried, what failed and what changed. Every item links to the commit, so you can check it against the history.

## 1. The Studio banner took five tries

| First version | Second | Fifth, current |
|---|---|---|
| <img src="https://raw.githubusercontent.com/heysuryansh/studio/5cce0641e4303e33cb7549250e60aeccbce7744d/docs/banner.png" alt="First Studio banner: navy background, one phone with placeholder text"> | <img src="https://raw.githubusercontent.com/heysuryansh/studio/e335e85fc2be0f2abb3963f094af9e61fe8ca723/docs/banner.png" alt="Second Studio banner: two phones showing real reel frames"> | <img src="https://raw.githubusercontent.com/heysuryansh/studio/0ea666bf13accebb7747e97a43a1d18c5e08414a/docs/banner.png" alt="Current Studio banner: light card, uppercase headline, one blue button"> |

1. **[First](https://github.com/heysuryansh/studio/commit/5cce0641e4303e33cb7549250e60aeccbce7744d).** One phone with placeholder content ("@yourname") in a frame that was not the proportion of a real 6.7-inch phone. I rejected it: it looked like a stock mockup and showed nothing the product makes.
2. **[Second](https://github.com/heysuryansh/studio/commit/e335e85fc2be0f2abb3963f094af9e61fe8ca723).** Redrawn at 6.7-inch proportions, with frames from reels the tool had really made. Better, but it only matched itself. The other tools had their own banners in their own styles.
3. **[Third](https://github.com/heysuryansh/studio/commit/d2bc111c26b59874a51993bd4c1969a0525a3212).** One card layout for every tool. Still a dark gradient with three lines of small text competing with the headline.
4. **[Fourth](https://github.com/heysuryansh/studio/commit/ddd1fe1366101396057fada1a4a1ad733433f935).** The editorial system: one typeface, ink on paper, the headline does the work, and the only colour is on one button.
5. **[Fifth](https://github.com/heysuryansh/studio/commit/0ea666bf13accebb7747e97a43a1d18c5e08414a).** At profile size the small text could not be read, so it got larger, and a dark version was added. I also corrected a count: the banner said 25 screens, which included the cover and the case study page. The designed screens number 23.

## 2. The cards matched each other before the products did

| BhūmiCheck, first | BhūmiCheck, current |
|---|---|
| <img src="https://raw.githubusercontent.com/heysuryansh/bhumicheck/ba73d57948e6533500fc1ff1b6a2ef7c8321ab90/docs/banner.png" alt="First BhūmiCheck banner: dark green with a serif wordmark"> | <img src="https://raw.githubusercontent.com/heysuryansh/bhumicheck/33d6b5d79500b3f863eb591856beb439168c37fd/docs/banner.png" alt="Current BhūmiCheck banner: light card with a screenshot of the restyled product"> |

After the cards shared one system, each one opened a product that looked nothing like it. Studio was navy blue. BhūmiCheck was dark green with serif type. Three visual languages across one profile.

Redrawing more cards would not have helped, so I [restyled the products themselves](https://github.com/heysuryansh/bhumicheck/commit/6d49ee0): same typeface, same ink, no shadows, one accent on one control. The banner now shows a screenshot of the real restyled page, not a drawing of it. BhūmiCheck's PDF report [followed](https://github.com/heysuryansh/bhumicheck/commit/b862355), because it was the last place still using the old green.

## 3. I shipped a grey that could not be read

| Secondary text | Contrast on the page background | What happened |
|---|---|---|
| `#A7A7A7` | about 2.3 to 1 | [Shipped](https://github.com/heysuryansh/studio/commit/68674bd6095f8c2627dfa50ac86a8a2a24f9a254) because it was the grey in the design file |
| `#666666` | 5.4 to 1 | [Replaced it](https://github.com/heysuryansh/studio/commit/a07d5fd3301be1933ae8a1d0461324eaac1c652c) the same night |

The design file's grey was right for text on dark surfaces and wrong on a near-white page. I followed the file without measuring. Now `#A7A7A7` is used only on dark surfaces, and the number that decides is the measured contrast, not the swatch.

## 4. BhūmiCheck's nearby amenities failed in every live test

The report loaded, and the amenities section stayed empty. The open map server it asked was over capacity each time I tried.

- [First change](https://github.com/heysuryansh/bhumicheck/commit/2091275): show the rest of the report at once and let amenities arrive later, with a retry.
- [Second change](https://github.com/heysuryansh/bhumicheck/commit/1542819): when the first source is busy, ask a second one. It is slower and returns a shorter list, so a count that was cut short is shown with a plus sign, not as if it were complete.

## 5. Valuater changed shape four times in a day

1. **It opened with a sign-in screen.** [Removed](https://github.com/heysuryansh/valuater/commit/a969164a1cc40573e9e7897bb09befc2a369553b). The first thing you see is now a full sample result, with no account.
2. **Scanning your own item needed your own API key.** That is a setup step most people will not take. [Replaced](https://github.com/heysuryansh/valuater/commit/da3d040a5146ed47396c4fa08cfc1d25764e8c18) with a small hosted function that holds one key and answers only this site.
3. **The first scan took over 20 seconds.** The app tried its two largest models first and both timed out. [Reordered](https://github.com/heysuryansh/valuater/commit/0b9c87ee0c6f263c527a3115f9ec84c5f6c5970a) so the fast ones go first: about 2 seconds for the same question.
4. **It called a poster an original.** Given a photo of a *Starry Night* print, it answered "original oil on canvas" at 100% confidence. A photo cannot prove that. [Changed](https://github.com/heysuryansh/valuater/commit/308ee088ac8d1227b0c5c60bc73cac4922efebea) so it names a reproduction as a reproduction and values it as one, and the confidence shown from a photo stops at 90%. The same photo now reads "Poster/Print Reproduction" at 85%.

## What this page does not show

Research with other people. These notes cover decisions I can point to in the history. Where there is no evidence, I have left it out.
