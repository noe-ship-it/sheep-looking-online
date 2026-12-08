# LinkedIn: week 1 drafts (Tue 8 Dec – Mon 14 Dec 2026)

Rewritten to follow linkedin-principles.md (the 7 rules from the reel).
Post between 8:30 and 9:30 am IST. This is a common guess, not LinkedIn guidance; check your own analytics after 2 weeks.
Paste as plain text. Lines marked [VERIFY] need you to open a primary source first; delete the tag after.
Before each post: read it out loud (rule 7) and view it on your phone (rule 4).

---

## Tue 8 Dec · AI news × support metrics

AI support bots are judged on one number that quietly counts the customers who gave up. Here's the metric I'd replace it with:

The number is deflection rate: the share of customers who never reached a human. It can't tell a solved problem from a customer who closed the chat and left.

California is reportedly moving to require big companies to offer a human when AI handles customer service. [VERIFY: find the bill or an official source] I read that as a metric problem first.

What I'd track instead:
→ Resolved without recontact in 7 days
→ Churn among customers who touched the bot, against those who didn't

And one test: show "talk to a person" to half the users and compare both numbers for a month.

My guess is the honest metric looks worse for a few weeks and better after that. I don't know by how much.

If you run support or growth: what counts as "resolved" on your dashboard?

Image idea: a simple flow chart: Customer → Bot → Resolved / Gave up / Came back in 7 days. Label it "illustrative".

---

## Wed 9 Dec · Origin story

I spent 5 years studying literature before I learned analytics. Those years taught me the 3 questions I now ask every app:

1. What does this screen say? Look at what it asks you to do first.
2. What does it leave out? The fee shown at checkout, the cancel button two menus deep.
3. Who does it assume you are? An empty state written for a power user tells you who the team pictured.

Analytics gave me the other half. Once I've read a screen, I count how many people reached it and how many left.

A product is a text with a funnel attached. Reading it closely tells me where to look in the numbers.

Which app screen do you think says more than its designers meant it to?

Image idea: one real app screenshot (your own phone, nothing personal on screen) with 3 labelled arrows: says / leaves out / assumes.

---

## Thu 10 Dec · KPI definitions (internship lesson)

My first dashboard project had no hard technical problem. The question that took longest was this:

"What counts as one?"

One visit, one active user, one completed order. Every team I spoke to had a slightly different answer, and every answer gave a different number. Nobody was wrong; they were using the same word for different things.

So before building anything in Power BI, I wrote one line per metric covering:
→ What's counted
→ What's excluded
→ Where the data comes from
→ Who signs off

That page was the least exciting thing I made and probably the most useful.

When a dashboard starts an argument, check the definitions before the SQL.

Analysts: which metric caused the longest argument at your company?

Image idea: a blank metric-definition card with those 4 fields, filled in for a made-up metric like "active user" (label it as an example).

---

## Fri 11 Dec · Shipping a product (card game)

Before writing any code for my first shipped product, I wrote 52 requirements. The list of things I chose not to build taught me the most:

The product is an unofficial, fan-made browser version of the card game "Is That Sheep Looking At Me?" by Zedaph & DotDotDash / CREO Cards. Game design and card art are theirs, from their official Print & Play.

My part was the product work:
→ A BRD: what problem, for whom
→ An FRD: exactly what the game must do
→ 52 requirements sorted must / should / could / won't
→ A roadmap, then shipping it live

Every "won't" was a decision about what version one is for. Cutting things made the rest buildable.

Most early-career PM advice says to build something. I'd add one step: write down what you won't build, and why.

What's the best thing you ever cut from a v1?

Image idea: the MoSCoW counts as a 4-bar chart (fill in your real counts per bucket), or one page of the BRD with private bits blurred.
[VERIFY: check the Print & Play terms allow sharing a link before you add one]

---

## Sat 12 Dec · AI news × India

Real-time voice translation just had another big launch. For Indian apps, I think it exposes a drop-off most dashboards label wrong:

Google has reportedly released Gemini 4 Live Translate. [VERIFY on blog.google]

Many Indian apps filter users by English comfort without meaning to. It happens in form fields, error messages and the support chat. On a dashboard, the people who leave at those points usually get logged as "low intent".

If translation becomes good enough, that filter goes away, and some of the "low intent" drop-off may turn out to have been a language wall.

The test I'd want: same flow, same offer, with a live-translated support option for one Tier 2 city cohort. Compare completion against control.

My guess is the gap is bigger than most teams expect. I'd want data before betting on it.

Where have you seen language quietly decide who converts?

Image idea: a 5-step signup funnel with the language-heavy steps highlighted. Label it "illustrative, not real data".

---

## Sun 13 Dec · Method post

Five app reviews, read slowly, tell me more than a 5,000-review word cloud. Here's what I look for in each one:

1. The moment. Which screen, which step, when did it go wrong?
2. The expectation. What did the user think would happen?
3. The word choice. "Confusing" and "cheated" point to very different fixes.

Then I go to the numbers to check whether those five are a pattern or a one-off.

Reading first and counting second keeps me from building charts about problems nobody has.

What's your go-to method for finding the real problem in a product?

Image idea: one public review (with the reviewer's name and photo removed) annotated with the 3 labels: moment, expectation, word choice.

---

## Mon 14 Dec · Growth metric opinion

A high click-through rate can mean your ad disappointed more people, faster. Here's how I read an A/B test instead:

A click is a promise. A conversion is whether the page kept it.

In campaign work, it's tempting to celebrate the CTR and stop there. But a strong ad pointing at a weak landing page just sends more people to a let-down.

So I read every test as one sentence, not two numbers: "This ad made X people curious, and the page convinced Y of them."

If X goes up and Y goes down, the ad promised something the product didn't deliver.

Marketers and growth folks: which metric do you wish your team would stop celebrating?

Image idea: two-column table, Ad A vs Ad B, rows for CTR and conversion, with made-up numbers clearly labelled "example".

---

Footer option (write your own once, then reuse it): "Opinions mine. News checked against primary sources on posting day. Drafted with AI help."
