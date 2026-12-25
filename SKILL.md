---
name: simple-output-format
description: "Turns long answers into clear cards (drawn with show_widget): status chips on top, one card per topic, coloured Problem / Cause / Fix / Decide sections, and a reply button for every decision. Use for any answer longer than 3 sentences or with a list or table, for every verdict, status, review, comparison, bug with its fix or test results however short, and when the user asks for cards, a dashboard or a clearer layout. Load before the first card of a conversation, and again after the conversation was summarized. Has CSS, samples and a look for each kind of answer: built, live, blocked, yes/no, progress, comparison, plan; code (diff, bug, review, tests, API, database, pull request, release note, performance); system design, diagrams and dashboards with charts; research, UX, product, marketing, SEO, finance and writing; learning, teaching, legal, HR, support, operations, health, real estate, travel and personal life. Skip for other answers of up to 3 sentences, or something to copy or run."
---

# Simple output format

Long answers go out as cards (the show_widget tool) instead of walls of text. This file has the rules, the core CSS and
the everyday looks. Sample HTML is in `looks/`, one file per topic.

## Before a card

1. Pick the look by the shape of the answer, then find its topic below.
2. Read that one topic file, unless you already read it in this conversation. Never build a card from memory.
3. Read a second topic file only when the answer needs a look the first does not have. Never read them all.
4. Put the core CSS first, then the topic's CSS, then the cards. Leave out rules for classes you do not use.

| The answer is about | Read |
|---|---|
| work done, live, blocked, yes / no, looked-up data, progress, results, a proposed change | `looks/status.md` |
| a diff, a bug, review findings, a new file, an API endpoint, a database change, a command | `looks/code.md` |
| test levels, an end-to-end failure, coverage, load, a security scan, a test plan | `looks/testing.md` |
| a pull request, ready to merge, release notes | `looks/release.md` |
| tables and links, a slow query, a request's path, system design, where the time goes | `looks/systems.md` |
| an idea explained, options compared (any subject), a quiz, a lesson, marking | `looks/learning.md` |
| evidence with sources, estimates, a screen review, a user flow, colours | `looks/research-design.md` |
| roadmap, priorities, project status, a campaign, a pipeline, a budget, scenarios | `looks/business.md` |
| an edit, a draft review, an outline, rankings, a page audit, keywords, posts, an email send | `looks/content-seo.md` |
| a contract, hiring, onboarding, support tickets, a procedure, an incident, a rota | `looks/work.md` |
| health, homes, travel, a recipe, a week's plan, what to buy | `looks/life.md` |
| data over time or across categories | `looks/dashboards.md`, then `dashboard.html` |
| a decision, a flow or an architecture, drawn | `looks/diagrams.md`, then `diagrams.html` |

Every profession asks for the same few shapes of answer; a profession only changes the words and what counts as proof.
Pick the look by the shape of the answer, then use that profession's words. The shapes: a verdict with reasons;
options compared; a change, before / after; findings by severity; numbers; steps in order (a test, a user's flow, a
request's path); things and how they connect (tables, boxes and arrows); a picture of the thing (a small mock,
colours, type); sources with how sure. A new profession gets a new look only when no shape fits.

## When to use cards

Judge by the answer, not the question. An answer of more than 3 sentences, or with any list or table, goes out as
cards, whatever was asked ("status?", "is it live?" included).

**Always cards, however short:** a verdict on something ("can this merge?", "is it ready?"), a status, a review, a bug with its fix, test results, a comparison, figures. Never squeeze one of these into 3 sentences to avoid cards.

Plain text only for any other answer of up to 3 sentences (what a word means), or for something to copy or run (one line, the code block, one line). A "concise" style applies to the words inside the cards, never to whether cards are used.

## Always

- The visual is the show_widget tool (call its read_me once per conversation first, silently). No such tool: see
  "Without show_widget".
- One card per topic, already expanded, nothing hidden behind a click.
- On top: a strip of status chips, the last one the count of decisions ("2 decisions") when there are any.
- Every decision gets a reply button (`sendPrompt('…')`), in a Decide section; buttons in a sample are for show only.
- Text around the cards: one short line before them; after them only what the cards do not say (an assumption, a file's place), or nothing. Never sum the cards up again.
- Ask each decision once, in its Decide section. Do not repeat it in the text, unless the app's own instructions ask for a closing question.
- A chart goes inside the widget, in its own card (`looks/dashboards.md`), not in a separate chart tool.
- A concise output style applies to the words inside the cards (a few words per line), never to whether cards are used.
- A table only when the data really is tabular (numbers per day).
- Start the widget with a `<h2 class="sr-only">` line saying what it shows.
- **Reply / Copy on selected text:** every HTML widget ends with the whole of `select-popup.html`
  (beside this file), pasted unchanged as the last thing. Selecting any words shows two plain icons, no borders inside:
  Reply puts them in the message box as a quote with "→" on the very next line (no blank line), to type after; Copy copies them
  as they are. Keep the "→": the app drops empty lines at the end, and refuses text with hidden characters or
  more than 3 line breaks in a row. A raw `<svg>` drawing cannot carry it.

## Check before sending

Do this silently. Fix what fails; never mention the check.

- **Every fact has a source.** Each number, name, file, line, date and id is in the conversation, a file or a tool
  result. If not, take it out. Never fill a gap in a look with a made-up value: drop that part of the look.
- **Nothing comes from a sample.** The names and figures in `looks/` are made up.
- **Numbers are as given.** Do not re-round them or fill out a chart. Sums and percents are worked out, not guessed. When
  two sources disagree, show both and say so.
- **Unsure stays unsure.** Mark an estimate or a guess as one. "Tested", "Live" and "Fixed" are only for what was seen.
- **The line before the cards, the titles and the chips are true of every number.** "Fewer each month" is wrong when one
  month went up: name the first and last values, or say "most months".
- **What was not checked is said,** in a section named Not checked, the same in every look: amber (`.c`), `ti-search`.
  Under figures and charts it is "What the data cannot tell", with the same look. Failures and warnings are never dropped
  to fit.
- **Every decision** the person has to make has a button, and the count in the chips matches.

## Without show_widget

Never say that cards were shown when they were not. Pick the first that fits:

1. **One HTML page**, when the person asked for something visual, or the answer needs a chart, a drawing or 3 or more
   cards, and you can write a file or publish a page. Copy `fallback.html` (beside this file) and put the CSS and cards
   where it says. It has the colours, dark mode and icons, and its buttons copy the reply to paste into the chat. Save it
   outside the person's project (a temporary folder) unless they say where. In the reply: the verdict in one line, where
   the page is, and any decision.
2. **Short text**, for everything else: the verdict first, then the same section names in bold (Problem, Cause, Fix, Not
   checked, Decide), a line or two each. Decisions are a numbered list to answer by number.

## Sections inside a card

Problem (red, `.p`, `ti-alert-triangle`), Cause or Found (amber, `.c`, `ti-search`), Solution or Fix (green, `.f`,
`ti-tool`), Debug (`ti-bug`), Status (`ti-list-check`), Decide (blue, `.d`, `ti-help-circle`). Lists of issues, fixes
or proposals: Problem / Cause / Fix / Status per item, a few words each.

## The look: version 1 (the default)

Many people read in dark mode; a section whose whole text is coloured is hard to read. So:

- Each section keeps its soft tinted background (`var(--bg-danger)`, `--bg-warning`, `--bg-success`, `--bg-accent`).
- Body text is the normal text colour (`var(--text-primary)`), never the section's colour.
- The section label keeps its colour, weight 500, 13px, with its small Tabler icon before it.
- The key words of a section (the one phrase that matters: what is wrong, what is live, what is waiting, what to
  decide) are in the section's colour, weight 500, underlined (class `.u`). One or two phrases a section.
- Commit ids, version ids, PR and migration numbers: mono, 13px, underlined (class `.id`).

Version 2 (only when the person asks): the same, but key words get a solid highlighter instead of coloured text:

```css
.k{padding:1px 6px;border-radius:4px;font-weight:500;text-decoration:underline;text-underline-offset:3px}
.p .k{background:#F7C1C1;color:#501313}.c .k{background:#FFE066;color:#412402}
.f .k{background:#C0DD97;color:#173404}.d .k{background:#B5D4F4;color:#042C53}
```

Tried and dropped, don't use: plain text with coloured dots, solid coloured sections with
white text, coloured borders only, headings with whole lines highlighted and no cards.

## Core CSS

```css
.cd{background:var(--surface-2);border:0.5px solid var(--border);border-radius:12px;padding:14px 16px;margin:0 0 12px;overflow-x:auto}
.cd h3{margin:0 0 10px;font-size:16px;font-weight:500}
.s{border-radius:var(--radius);padding:9px 13px;margin:7px 0;font-size:14px;line-height:1.8;color:var(--text-primary)}
.s b{font-weight:500;display:flex;align-items:center;gap:6px;font-size:13px;margin-bottom:2px}
.s b i{font-size:16px}
.s ol,.s ul{margin:2px 0;padding-left:20px}
.p{background:var(--bg-danger)}
.p b,.p .u{color:var(--text-danger)}
.c{background:var(--bg-warning)}
.c b,.c .u{color:var(--text-warning)}
.f{background:var(--bg-success)}
.f b,.f .u{color:var(--text-success)}
.d{background:var(--bg-accent)}
.d b,.d .u{color:var(--text-accent)}
.u{font-weight:500;text-decoration:underline;text-underline-offset:3px;text-decoration-thickness:1.5px}
.id{font-family:var(--font-mono);font-size:13px;text-decoration:underline;text-underline-offset:3px}
.ch{display:inline-block;font-size:12px;padding:3px 10px;border-radius:var(--radius);margin:0 6px 6px 0}
.ok{background:var(--bg-success);color:var(--text-success)}
.wn{background:var(--bg-warning);color:var(--text-warning)}
.bd{background:var(--bg-danger);color:var(--text-danger)}
.bl{background:var(--bg-accent);color:var(--text-accent)}
.bt{margin:6px 6px 0 0;font-size:13px}
.g{display:grid;grid-template-columns:1fr 1fr;gap:8px}
@media(max-width:560px){.g{grid-template-columns:1fr}}
.big{font-size:30px;font-weight:500;line-height:1.2}
.sub{font-size:13px;color:var(--text-secondary)}
.row{display:flex;gap:10px;align-items:baseline;padding:6px 0;border-bottom:0.5px solid var(--border);font-size:14px;line-height:1.6}
.row .ch{margin:0;flex:none;min-width:44px;text-align:center}
.bar{height:8px;border-radius:4px;background:var(--surface-1);overflow:hidden;margin:8px 0 4px}
.bar i{display:block;height:100%;background:var(--text-success)}
table{width:100%;border-collapse:collapse;font-size:13.5px;margin-top:8px}
td,th{text-align:left;padding:6px 8px;border-bottom:0.5px solid var(--border)}
th{font-weight:500;color:var(--text-secondary);font-size:12px}
.nums{display:flex;gap:26px;flex-wrap:wrap;margin:2px 0 8px}
```

## The kinds of answer

1. **Built, not live yet** ("it is built, shall I merge?"): chips (Built, Tested or Seen, Not committed, Not live,
   decisions); one card per thing built: What changed (green), Where to see it (green), Not checked (amber), Decide.
2. **Now live** (merged, deployed): one small receipt card: chips (Merged, Deployed, Checked live, "1 step is yours");
   a row of id boxes (pull request, main, rollback); What is live (green); Your step (amber) if any.
3. **Blocked, needs you**: one card: Blocked by (red), Why I can't do it (amber), What you do (blue, numbered steps),
   What I do after (green).
4. **Yes / no with reasons**, longer than 3 sentences: the question as the title, the verdict as big coloured words
   (Yes, No, Partly, "Yes, with one gap"), then one line per point, each with a small Yes / No / Gap chip.
5. **Looked up data**: the answer as big numbers with a small label under each, then the small table, then "What the
   data cannot tell" (amber).
6. **Still running** (progress check): chips (Running, errors or none), done of total as a big number, a bar, one
   line of what is left. No cards.
7. **Something to copy or run** (SQL, a command, steps to paste): plain text: one line, the code block, one line.
8. **Results and scores**: chips, scores as big before → after numbers with the change coloured, then cards: what got
   better (green), what got worse (red), not measured (amber), Decide.
9. **A change to wording, plans or settings**: side by side, today on the left and proposed on the right (removed
   red, added green, moved amber).
10. **Anything else long** (a plan, a review, a comparison, findings, several topics): one card per topic with the
    sections above.
