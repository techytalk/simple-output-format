# simple-output-format

**Turns Claude's walls of text into cards you can decide from.**

![The same answer as plain text on the left and as cards with reply buttons on the right](images/before-after.png)

"Be concise" makes an answer shorter. This skill makes it easier to act on: status on top, one card per topic, and a
button under every decision, so you reply with a click instead of typing.

> **Check first:** the cards are drawn by Claude's `show_widget` tool, which the Claude desktop app has. Without it, for
> example in a plain terminal, you get one HTML page for bigger answers and short, clearly headed text for the rest.

## Install

As a plugin, in your shell:

```bash
claude plugin marketplace add techytalk/simple-output-format
claude plugin install simple-output-format@techytalk
```

Or as a plain skill:

```bash
git clone https://github.com/techytalk/simple-output-format ~/.claude/skills/simple-output-format
```

Then ask Claude something with a long answer, such as "review this file" or "compare these two options as cards".

**To get cards every time**, add this to `~/.claude/CLAUDE.md`. Without it, Claude decides when to load the skill.

```markdown
## Answer format
An answer of more than 3 sentences, or with any list or table, goes out as cards (the show_widget tool).
So does every verdict, status, review, comparison, bug with its fix or test results, however short.
Load the `simple-output-format` skill before the first card of a conversation. Never build a card from memory.
```

## Which models it works with

The model you chat with writes the answer and draws the card. There is no separate model for the cards.

| Model | Cards drawn | Three answers, plain → cards |
|---|---|---|
| Haiku 5.5 | 3 of 3 with the rule above, 2 of 3 without | under $0.01 → $0.01 |
| Sonnet 5.6 | 6 of 6 | $0.05 → $0.16 |
| Opus 5.6 | 3 of 3 | $0.10 → $0.24 |
| Fable 5.2 | 6 of 6 | $0.19 → $0.65 |

**On Haiku, add the rule above to `CLAUDE.md`.** Even then it can repeat the answer under the card, so check what matters.

Measured with version 1.0.3 in December 2026: the same three questions, one run each, at API prices. Take the costs as rough.

## What it looks like

| A code review | A bug, its cause and its fix |
|---|---|
| ![Review card with must fix, should fix and small findings](images/code-review.png) | ![Bug card with the error, the failing line, the cause and the fix](images/bug.png) |

A dashboard with real charts:

![Dashboard with key numbers and three charts](images/dashboard.png)

All names and figures in the samples are made up.

## The rule it follows

More than 3 sentences, or any list or table: cards. A verdict, status, review, comparison, bug with its fix or test results: cards, however short. Other answers of up to 3 sentences, or something to copy or run: plain text.

## Looks for more than 90 kinds of answer

| Area | Looks |
|---|---|
| Everyday answers | built not live, now live, blocked, yes / no with reasons, looked-up data, still running, results |
| Code and testing | a diff, a bug, review findings, test results, an API endpoint, a database change, coverage, load, security |
| Engineering | system design, a pull request summary, release notes, performance, a slow query |
| Business | roadmap, project status, campaign funnel, plan against actual, rankings, a page audit |
| Research, design, learning | evidence with sources, a screen review with pins, a user flow, a quiz, comparisons |
| Dashboards and diagrams | charts (Chart.js), a decision, a flow, an architecture |
| Other work and life | teaching, legal, HR, support, operations, health, real estate, travel, personal life |

## What it checks before sending

Every number, name and file must come from the conversation, a file or a tool result. Estimates are marked, what was not
tested is said, and failures are never dropped to make a card fit. These are instructions to Claude, not a guarantee:
check what matters.

## Privacy

The skill is instructions and sample HTML. It has no server and collects nothing. Dashboards load Chart.js from
cdnjs.cloudflare.com, and every card loads its styles from cdn.jsdelivr.net (the fallback page its icons too). Nothing from your
answer is sent there. With no internet a card is plain text; its reply buttons still work.

## Files

- `SKILL.md`: when to use cards, the checks, the classes, and which topic file to read.
- `looks/`: one file per topic with its looks and samples. Claude reads only the one it needs.
- `dashboard.html`, `diagrams.html`: a working dashboard and sample diagrams.
- `web/`: the styles, and the Reply and Copy icons shown when you select words. Cards load these from cdn.jsdelivr.net at the
  tag `look-1`, so Claude does not write them out each time. After changing a file in `web/`, make a new tag (`look-2`) and
  put it in every address.
- `fallback.html`: the page used when `show_widget` is not there.

## Licence

MIT. By Rajshekar Reddy B.
