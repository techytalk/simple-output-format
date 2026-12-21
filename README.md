# simple-output-format

A skill for Claude (Claude Code and the Claude desktop app) that turns long answers into clear cards instead of walls
of text: a status row on top, one card per topic, coloured sections (problem, cause, fix, decide) and a reply button
for every decision.

It holds 105 looks, picked by the shape of the answer:

| Area | Looks |
|---|---|
| Everyday answers | built not live, now live, blocked, yes / no with reasons, looked-up data, still running, results, a change side by side |
| Code | a diff, files changed, a bug with its error, review findings, test results, code explained, a new file, an API endpoint, a database change, a command and its output |
| Testing | every level in one view, an end-to-end failure, coverage, load, security scan, a test plan |
| Learning | one idea explained, a learning path, a quiz, five kinds of comparison |
| Engineering | system design, a pull request summary, release notes, performance, tables and links, a slow query, the path of a request |
| Research and design | evidence with sources, numbers with how each was got, a screen review with pins, a user flow, colours and a component |
| Product, marketing, finance, writing, SEO | roadmap, priorities, project status, campaign funnel, plan against actual, an edit with changes, rankings, a page audit and more |
| Dashboards and diagrams | real charts (Chart.js) with colour rules; a decision, a flow, an architecture |
| Other work | teaching, legal, HR, support, operations, health, real estate, travel, personal life |

## The rule it follows

Judge by the answer, not the question: more than 3 sentences, or any list or table, goes out as cards. Up to 3
sentences, or something to copy or run, stays plain text.

## Install

```bash
git clone https://github.com/techytalk/simple-output-format ~/.claude/skills/simple-output-format
```

Then add this to your `~/.claude/CLAUDE.md` so Claude uses it in every conversation:

```markdown
## Answer format
An answer of more than 3 sentences, or with any list or table, goes out as cards (the show_widget tool).
Load the `simple-output-format` skill before the first card of a conversation. Never build a card from memory.
```

## What it needs

The cards are drawn with Claude's `show_widget` tool (the visualize tools in the Claude desktop app). Without that
tool the skill's rules still help, but the cards cannot be shown.

## Files

- `SKILL.md`: when to use cards, the sections, and the description of every look.
- `samples.html`: the CSS and sample HTML for every look.
- `dashboard.html`: a working dashboard with charts.
- `diagrams.html`: sample diagrams (a decision, a flow, an architecture).
- `select-popup.html`: the Reply and Copy icons shown when you select words in a card; every card ends with it.

All names and figures in the samples are made up.

## Licence

MIT. By Rajshekar Reddy B.
