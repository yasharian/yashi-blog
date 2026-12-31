---
title: "The notebook of small days"
date: "2026-12-14"
description: "Most of a life happens in unfilmable, ordinary evenings. A four-line nightly notebook — plus one tiny script — is how I stopped losing them."
tags: ["journaling", "rituals"]
cover: "cover-notebook.svg"
---

The big days keep themselves: trips, moves, celebrations. What evaporates is the middle — the ordinary evening where nothing happened, which is to say, **most of your life**. This essay is about the tool that quietly changed my ratio of remembered-to-lived: a four-line nightly notebook, backed by a weekly shuffle I automated with a small script.

## The problem with "dear diary"

Classic journaling dies for a predictable reason: it demands an essay. After a long day, an essay is the last thing anyone can produce, so the notebook guilt-trips itself into a drawer by February.

The fix is to lower the unit of writing from *entry* to *line*. A line is cheap enough to survive any day, including bad ones — especially bad ones, which are precisely the ones your future self will want evidence about.

## The evening sweep

Four lines, in fixed order, about two minutes total:

1. **Peak** — the best moment of the day, in one concrete sentence (not "good day at work" — *the* moment).
2. **Line** — one thing I did that future-me would want to know about.
3. **Overheard** — one detail from the world: a sentence, a color, a smell.
4. **Tomorrow** — the single thing tomorrow must produce.

Line four is the secret lubricant: ending the notebook on a next action means the habit piggybacks on planning instead of nostalgia, and the nostalgia keeps happening anyway[^1].

[^1]: Ending on an intention also plays nicely with the peak–end rule from the previous essay — you close the day on purpose.

## Why fixed prompts beat free writing

Free writing asks "what matters today?", which is a heavy question. Fixed prompts ask "where was the *steam* today?" — the kind of hunting question that keeps attention pointed outward all day, as if the notebook were already listening.

After a few weeks, an interesting thing happens: you start noticing notebook-worthy moments **in real time**, because you know the slots they will fill. The prompts stop being a record and become a lens.

## The weekly shuffle

Sunday nights I pull seven random lines from the notebook and reread them — cheap, spaced reactivation, the thing memory research keeps recommending. Doing it manually lasted exactly three Sundays, so now it's a ten-line script over the exported notes:

```typescript
// shuffle.ts — pick n random lines from the notebook export
const lines = (await Deno.readTextFile("notebook.txt"))
	.split("\n")
	.filter((l) => l.trim().length > 0);

const shuffled = lines
	.map((value) => ({ value, order: Math.random() }))
	.sort((a, b) => a.order - b.order)
	.slice(0, 7)
	.map((x) => x.value);

console.log(shuffled.join("\n"));
```

The point is not the code — it is that the ritual must survive contact with real evenings. Automate whatever part is boring; never automate the part that makes you look back.

## What a year buys

Rereading an old notebook of small days produces a specific, quiet effect: the paste dissolves. Weeks that had merged into "autumn 2025, busy, unclear" split back into individual Tuesdays with weather and sentences. It is the closest thing to time travel I have found that requires no equipment beyond a pocket notebook.

Start tonight — four lines, two minutes. The you of next December will be oddly, specifically grateful.
