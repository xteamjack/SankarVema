---
title: "When Machines Stop Writing One Word at a Time: Next-Concept Modeling and the Enterprise"
slug: next-concept-modeling
date: 2026-11-26
tags: [ai, research, security, strategy]
status: White paper
excerpt: "Bots already send more traffic to the web than people do. A Stanford method called Next-Concept Modeling removes the main limit on how fast machines can write. This paper explains how it works, what it has and has not proven, and what leaders should do now."
image: /share/ncm-og.png
imageAlt: "57.5% of web requests now come from bots. Stanford's Next-Concept Modeling could let machines write 10 to 31 times faster."
draft: false
---

::ncm-infographic
::

## Executive summary

- **The web is already mostly machine traffic.** In June 2026 Cloudflare reported that 57.5% of requests to public web pages came from bots and 42.5% from people.
- **Every AI system today writes one token at a time.** That single habit is the main limit on how fast and how cheaply machines can produce text.
- **Stanford's Next-Concept Modeling (NCM) writes a whole passage in a few parallel passes.** It builds an outline first, then adds detail level by level. In the paper's tests it ran 10 to 31 times faster than diffusion models of the same size and needed 4 to 5 times less training data.
- **It is a research result, not a product.** The largest model tested has 725 million parameters. There are no results yet on code or mathematics, and the compressor at its core can swap names, dates and numbers.
- **The business risk is volume, not intelligence.** If writing gets 10 times cheaper again, bot traffic, spam and agent activity grow with it. Leaders should prepare their defences and their data for that now, before the method reaches production.

## 1. The web already belongs to machines

On 4 June 2026, [Tom's Hardware reported](https://www.tomshardware.com/tech-industry/artificial-intelligence/bots-have-now-passed-human-traffic-online-cloudflare-boss-laments-says-agentic-traffic-wasnt-expected-to-eclipse-real-people-until-next-year) that Cloudflare's chief executive, Matthew Prince, had confirmed bots passed people in web traffic. Cloudflare's data split requests 57.5% bots to 42.5% people. Prince had not expected this until 2027.

The reason is simple. A person comparing products opens a handful of pages. An AI agent doing the same task can open hundreds of pages in the same time. Every new agent multiplies the traffic of the person behind it.

Security vendors see the same pattern. The [Thales and Imperva 2026 Bad Bot Report](https://www.imperva.com/resources/resource-library/reports/2026-bad-bot-report/) states that bots now make up the majority of global web traffic. [Thales also reports](https://cpl.thalesgroup.com/about-us/newsroom) that daily AI-enabled bot attacks rose from 2 million to 25 million in a single year, and that 46% of account takeover attacks target financial services.

All of this happened while machines still wrote slowly. That limit is the subject of this paper.

## 2. The speed limit nobody talks about

Today's large language models are **autoregressive**. They predict one token (a word or part of a word), add it to the text, and run the whole model again to predict the next one. A 1,000 token answer needs about 1,000 runs of the model, one after another.

The cost of each run is mostly not arithmetic. It is moving the model's weights from memory to the processor every time. This is called the memory bandwidth limit. Faster chips help less than you would expect, because the chip spends much of its time waiting for data.

Even with this limit, machine text has grown very fast. At Google I/O in May 2025, Google said it was processing about 480 trillion tokens a month, up from 9.7 trillion a year earlier.

Researchers have tried to remove the limit with **diffusion language models**. These start from a page of random tokens and clean up every position at once over many rounds. The problem is the number of rounds. Diffusion models need 128 to 1,024 passes over the full text, and quality drops quickly when you cut the passes.

## 3. What Stanford built

On 9 October 2026, Stanford's Hazy Research group published [Next-Concept Modeling: Fast, Parallel Coarse-to-Fine Text Generation](https://arxiv.org/abs/2610.14162). The authors are Hermann Kumbong and Ishan S. Khare (joint first authors), Iddah Mlauzi, Andrew Woen, Charles Ding and E. Kelly Buchanan, with senior authors Simran Arora (Together AI), Azalia Mirhoseini and Christopher Ré. The [code is public](https://github.com/HazyResearch/ncm).

NCM changes two things at once: how text is represented, and the order in which it is written.

**Stage 1: a compressor turns text into levels of codes.** A model called a multiscale residual VQ-VAE is trained first and then frozen. It turns a passage into a stack of levels made of discrete codes from a small fixed vocabulary. The top level is short and holds the overall shape of the passage. Each level below is longer and holds what the levels above missed. The bottom level has one position per token. During training, the compressor is often forced to work with only the first few levels, so the top levels must carry real meaning on their own.

**Stage 2: a standard transformer writes one level at a time.** It predicts every code in a level in a single pass, all positions together, using what the levels above have already decided. Then it moves down one level. Because the top levels are short, the first passes are cheap. During training some codes are replaced with random ones, so the model learns to recover from its own mistakes.

The result is a full passage in 8 to 32 passes, where a diffusion model needs 128 to 1,024 and an autoregressive model needs one pass per token.

| Approach | How it writes a 1,000 token passage | Passes |
| --- | --- | --- |
| Autoregressive (today's chat models) | One token per pass, left to right | About 1,000 |
| Diffusion language model | Cleans every position at once, many rounds | 128 to 1,024 |
| Next-Concept Modeling | One level per pass, outline first, then detail | 8 to 32 in the paper |

## 4. What the results show

The paper's main models have about 100 million parameters and run on one NVIDIA H100. The comparisons are against diffusion models and an autoregressive model of similar size.

| Test | What NCM did | Compared with |
| --- | --- | --- |
| LM1B (general text) | 21× faster, 12 passes, better text quality score (93.05 vs 97.30, lower is better) | Best diffusion model, 128 passes |
| OpenWebText | 10× faster, 32 passes, slightly worse quality (83.12 vs 77.69) | Best diffusion model, 1,024 passes |
| XSum (news summaries) | 31× faster, 8 passes, same summary score | Best diffusion model, 128 passes |
| XSum against word by word | ROUGE-L 28.0 in 8 passes | Autoregressive model: 24.4 |
| WMT14 (German to English) | BLEU 22.6 in 11 passes | Autoregressive model: 25.2. NCM loses here |
| Sudoku, hard boards | 86.1% solved in 12 passes | Best diffusion model 81.3%; autoregressive 0.6% |
| Training data | 4 to 5× fewer training tokens | Diffusion models on LM1B and OpenWebText |

Two results stand out.

**Sudoku shows why the order matters.** A word by word model must commit to the first digit before it has seen the rest of the board. It solved under 1% of hard boards. NCM sees an outline of the whole board at every step and solved 86.1%.

**Speed can be turned into quality.** Because each answer is cheap, NCM can write many candidates and keep the one that agrees most with the rest. With this method its summary scores beat every baseline in the paper.

The paper is also honest about where it falls short. On translation an autoregressive model still wins, and on OpenWebText the best diffusion model writes better text, only far more slowly.

## 5. Why speed, not intelligence, is the multiplier

Most public debate about AI is about how smart models are. For the web, cost and speed matter more.

[Epoch AI found](https://epoch.ai/data-insights/llm-inference-price-trends) in March 2025 that the price of reaching a fixed level of AI performance fell by between 9 and 900 times a year, depending on the task. When a resource gets that much cheaper, people do not use the same amount for less money. They use far more of it.

Text is the raw material of the web: pages, reviews, search queries, support tickets, phishing mail, and the step by step plans that AI agents write before they act. An agent reads a page, writes a plan, takes an action, and reads the next page. If writing gets 10 to 30 times faster, the agent does not just answer faster. It completes whole chains of steps faster than any person can watch.

This matters most where speed decides the winner: ticket sales, limited stock, appointment slots, login attempts and payment flows. In those places people already compete with bots. Faster bots widen the gap.

## 6. Three risks to plan for

**More machine text, and model collapse.** A [2024 study in Nature](https://www.nature.com/articles/s41586-024-07566-y) by Shumailov and colleagues showed that models trained again and again on text written by earlier models lose information with each round, until the output becomes repetitive nonsense. [Epoch AI projects](https://arxiv.org/abs/2211.04325) that the public stock of human written text will be fully used for training between 2026 and 2032. Cheaper machine writing puts more synthetic text on the web and speeds up both problems. First-hand, human written material becomes scarcer and more valuable.

**A plan you cannot read.** With an autoregressive model you can at least watch the output appear in order. NCM's early decisions are made in its own code vocabulary, which no person reads. You see only the finished text. Audit and explanation get harder.

**Swapped facts.** The authors note that compressor errors tend to swap related words or named entities. In a chat reply that is a small mistake. In an automated workflow a swapped account number, dose or contract date is a serious failure.

## 7. What has not been proven

- **Scale.** The main models have about 100 million parameters. Scaling was studied only on one dataset, up to 725 million. Frontier models are over 100 times larger. Nobody knows yet if the speed advantage holds at that size.
- **Batch serving.** The paper measures speed per request. Data centres serve many requests together in a batch, which makes autoregressive models far more efficient per request. Public coverage of the paper cites an independent test where autoregressive models pulled ahead at a batch of 64. I could not retrieve that test, so treat it as unconfirmed. The question it raises is real, and it is open.
- **Hard domains.** The benchmarks are general text, summaries, translation and Sudoku. There are no results on code, mathematics or long multi-step reasoning.
- **A fixed design.** The number of levels and their lengths are fixed in advance, and the compressor is trained separately from the writer. The authors list both as future work.

## 8. Comparing the three ways to generate text

| Option | Pros | Cons | Design decision | Use when |
| --- | --- | --- | --- | --- |
| Autoregressive models | Best quality at every scale today. Mature tools, caching and batch serving. Output can be streamed and read as it forms | One pass per token, so long outputs are slow. Commits early, which hurts planning tasks like Sudoku | You accept sequential cost and rely on batching and caching to make serving affordable | Production systems today, especially code, reasoning, and anything needing frontier quality |
| Diffusion language models | Writes all positions in parallel. Can revise earlier text | Needs 128 to 1,024 passes. Quality falls fast with fewer passes. Each pass processes the full text, and caching is harder | You trade the per-token loop for many full-text rounds | Research, and editing tasks where revising the whole text helps |
| Next-Concept Modeling | 10 to 31× faster than diffusion at matched size. 4 to 5× less training data. Strong on planning tasks. Standard transformer, open code | Only proven up to 725M parameters. Lossy compressor that can swap entities. Early decisions are hard to inspect. Batch economics unproven | You commit to a two-stage pipeline and trust a frozen compressor you cannot read | Experiments on fast drafting, summaries and planning, where you can check facts afterwards. Not yet for regulated or high-stakes output |

## 9. What leaders should do now

1. **Plan for machine text to get much cheaper again.** Price your bot defences, review moderation and fraud controls for ten times today's volume, not today's volume.
2. **Move bot defence from blocking to behaviour.** Blocking by address or browser fingerprint is losing. Watch what an account does: how fast it moves, what it touches, whether the pattern makes sense for a person.
3. **Never let a generator copy facts.** In any automated workflow, names, amounts, dates and identifiers should come from the system of record and be checked by code, not retyped by a model.
4. **Treat your first-hand data as an asset.** Customer conversations, field notes, expert reviews and operating data written by your own people are becoming scarce. Record where they came from and decide who may train on them.
5. **Watch three signals before you build on NCM.** Results at more than one billion parameters, published batch serving benchmarks, and results on code or mathematics. Until those arrive, treat it as research.

The defences in steps 2 to 4 are themselves choices with trade-offs:

| Option | Pros | Cons | Design decision | Use when |
| --- | --- | --- | --- | --- |
| Crawler blocking and pay per crawl (for example Cloudflare's AI crawler controls) | Simple to switch on. Turns scraping into a licence you can price | Works only on crawlers that identify themselves. Ties you to one network provider's controls | You decide your content is a product, not a free public good | You publish valuable content and want a say in who trains on it |
| Behavioural bot governance | Catches bots that look like real browsers. Judges intent, not identity | Needs good telemetry and tuning. Risk of blocking real people | You accept some friction and false alarms in exchange for seeing agent behaviour | Login, checkout, ticketing, booking and any flow where speed wins |
| Deterministic fact checks in workflows | Stops swapped names and numbers reaching customers. Cheap to run | Needs a clean system of record. Adds engineering per workflow | Models write the words; your systems own the facts | Any automated output with money, health, legal or identity data |
| Content provenance (for example the C2PA standard) | Shows where content came from and how it was changed | Adoption is partial. Labels can be stripped | You invest in proving authorship instead of detecting machines | Brands, media and experts whose value depends on being trusted |

## 10. The human side

Two pictures sit side by side in this story. On one side, the largest technology companies are spending heavily on data centres and chips built around machines that write one token at a time. On the other, a small university team tested on a single chip whether that basic assumption was wrong.

Most research papers fade. Some point at the future. NCM is too early to say which it is. What is already clear is the direction: machine text will keep getting cheaper and faster, and text written by real people who did the work will become the scarce thing on the web. The organisations that win will be the ones that protect that scarce thing and stop treating volume as value.

## Notes on the numbers

This paper started from a widely shared video, [Stanford's NCM Is Coming… and It Could Be Worse Than AI](https://www.youtube.com/watch?v=o8zuaPbbaGU) (Ink Intelligence, 16 November 2026). I checked its figures against the original sources before using them.

- The NCM results come from the paper itself. Speed figures are the authors' own tests against diffusion models, not against production systems.
- The video said AI prices fall 50 to 200 times a year. Epoch AI's published range is 9 to 900 times a year, varying by task. This paper uses Epoch's figures.
- Several vendor figures in the video could not be checked because the reports are gated or the pages were not reachable. They are left out here, including agent traffic growth from HUMAN Security and most of the Thales report detail.
- Traffic figures are vendor-reported and depend on what each vendor can see.

## Sources

- Kumbong, Khare, Mlauzi, Woen, Ding, Buchanan, Arora, Mirhoseini, Ré. [Next-Concept Modeling: Fast, Parallel Coarse-to-Fine Text Generation](https://arxiv.org/abs/2610.14162). arXiv 2610.14162, 9 October 2026. [Code](https://github.com/HazyResearch/ncm).
- Tom's Hardware. ['Bots have now passed human traffic online,' Cloudflare boss laments](https://www.tomshardware.com/tech-industry/artificial-intelligence/bots-have-now-passed-human-traffic-online-cloudflare-boss-laments-says-agentic-traffic-wasnt-expected-to-eclipse-real-people-until-next-year). 4 June 2026.
- Imperva, a Thales company. [2026 Bad Bot Report](https://www.imperva.com/resources/resource-library/reports/2026-bad-bot-report/).
- Thales. [Newsroom](https://cpl.thalesgroup.com/about-us/newsroom).
- Epoch AI. [LLM inference prices have fallen rapidly but unequally across tasks](https://epoch.ai/data-insights/llm-inference-price-trends). 12 March 2025.
- Shumailov et al. [AI models collapse when trained on recursively generated data](https://www.nature.com/articles/s41586-024-07566-y). Nature, 2024.
- Villalobos et al. [Will we run out of data? Limits of LLM scaling based on human-generated data](https://arxiv.org/abs/2211.04325). Epoch AI.
- Ink Intelligence. [Stanford's NCM Is Coming… and It Could Be Worse Than AI](https://www.youtube.com/watch?v=o8zuaPbbaGU). YouTube, 16 November 2026.

A short version of this paper is on the blog: [The Internet's Speed Limit Just Moved](/writing/the-internets-speed-limit-just-moved).
