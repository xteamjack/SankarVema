---
title: The Internet's Speed Limit Just Moved
slug: the-internets-speed-limit-just-moved
date: 2026-11-26
tags: [ai, research, security]
excerpt: "Bots already outnumber people on the web, and they still write one word at a time. A Stanford method writes a whole passage in a few passes. Here is what it means, in one picture."
image: /share/ncm-og.png
imageAlt: "57.5% of web requests now come from bots. Stanford's Next-Concept Modeling could let machines write 10 to 31 times faster."
draft: false
---

::ncm-infographic
::

## Bots already passed us

In June 2026, Cloudflare reported that 57.5% of requests to public web pages came
from bots. People made up 42.5%. That happened a year earlier than Cloudflare's own
chief executive expected.

## They still write slowly

Every AI model in production today writes one token at a time. A 1,000 word answer
means about 1,000 runs of the model, one after another. That single habit is the main
brake on how fast and how cheaply machines produce text.

## Stanford found a way around it

Next-Concept Modeling (NCM), from Stanford's Hazy Research group, writes an outline of
the whole passage first and then fills in detail level by level. Each level is written
in one pass. In the paper's tests it was 10 to 31 times faster than diffusion models
of the same size, used 4 to 5 times less training data, and solved 86.1% of hard
Sudoku boards. A word by word model solved under 1%.

## Why I am paying attention

Intelligence was never the multiplier on the web. Cost and speed are. If writing
gets ten times cheaper again, spam, fake reviews and agent traffic grow with it.
Agents that plan faster finish checkout, booking and login flows before a person can
click.

## Why I am not panicking

NCM has only been tested up to 725 million parameters. Frontier models are over 100
times larger. There are no results yet on code or mathematics, and its compressor can
swap names, dates and numbers. It is research, not a product.

| Option | Pros | Cons | Design decision | Use when |
| --- | --- | --- | --- | --- |
| Word by word (today's models) | Best quality, mature serving | Slow on long output, commits early | Pay per token, rely on batching | Production today |
| Diffusion models | Parallel, can revise | 128 to 1,024 passes | Many full-text rounds | Research, editing |
| NCM | 10 to 31× faster, strong at planning | Small scale only, can swap facts | Trust a compressor you cannot read | Experiments you can fact check |

## What to do this quarter

1. Size your bot, fraud and moderation controls for ten times today's machine traffic.
2. Make sure names, amounts and dates in automated workflows come from your systems, never from a model's output.
3. Treat the first-hand material your people write as an asset, and record where it came from.

The full analysis, with every number checked against its source, is in the white
paper: [When Machines Stop Writing One Word at a Time](/writing/papers/next-concept-modeling).

If most of the web is written by machines, what would make you trust that a page was
written by a person?
