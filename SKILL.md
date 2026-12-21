---
name: simple-output-format
description: A card-based answer format for Claude — how to build the cards (show_widget) for any answer longer than 3 sentences or with a list or table. Load before the first card of a conversation, and again after the conversation was summarized. Has the card CSS, the look for each kind of answer (built, live, blocked, yes/no, data, progress, plan, review, comparison) and each kind of code answer (diff, files changed, bug, review findings, test results, code explained, a new file, an API endpoint, a database change, a command and its output), testing (all levels, end-to-end failure, coverage, load, security, test plan) learning (one idea, a learning path, a quiz, comparisons), research (evidence with sources, numbers with how each was got), UX and UI (a screen review with pins, a user flow, colours and components) database and systems (tables and links, a slow query, the path of a request), product and project (roadmap, priorities, project status, a feature spec), marketing and sales (campaign funnel, versions tested, pipeline), finance (plan against actual, unit economics, scenarios), writing (an edit with changes, a draft review, an outline) and SEO and digital marketing (rankings, a page audit, the Google result, a keyword plan, a social calendar, an email report), dashboards with real charts (finance, marketing, product usage; chart type by question, colour rules) diagrams (a decision, a flow, an architecture), and teaching (lesson plan, marked answer, class grid), legal (contract review, terms and dates), HR (candidates against needs, onboarding), support (a ticket with its reply, the queue), operations (a procedure, an incident, cover), health (a lab report, when to get help, medicines), real estate (homes compared, the real cost), travel (itinerary, budget, which to book) and personal life (a recipe, a week's plan, which to buy), system design (requirements and numbers, trade-offs, what breaks first), a pull request (summary, ready to merge), a release note (for users, for the team) and performance (where the time goes, before and after, a page load), with sample HTML.
---

# Simple output format

Long answers go out as cards (the show_widget tool) instead of walls of text. This skill says when, and how to build
them. Full sample HTML for every kind is in `samples.html` beside this file: read it before the first card and copy
its classes. A working dashboard with charts is `dashboard.html`; diagram samples are `diagrams.html`.

## When to use cards

Judge by the answer, not the question. An answer of more than 3 sentences, or with any list or table, goes out as
cards, whatever was asked ("status?", "is it live?" included). Plain text only for an answer of up to 3 sentences, or
for something to copy or run (one line, the code block, one line). Text around the cards: 2 lines at most, never the
cards' content again. A "concise" style applies to the words inside the cards, never to whether cards are used.

## Always

- The visual is the show_widget tool (call its read_me once per conversation first, silently).
- One card per topic, already expanded, nothing hidden behind a click.
- On top: a strip of status chips, the last one the count of decisions ("2 decisions") when there are any.
- Every decision gets a reply button (`sendPrompt('…')`), in a Decide section; buttons in a sample are for show only.
- Text around the cards: 2 lines at most, never the cards' content again. If a decision is the user's, end the text
  with that one question on its own last line.
- A concise output style applies to the words inside the cards (a few words per line), never to whether cards are used.
- A table only when the data really is tabular (numbers per day).
- Start the widget with a `<h2 class="sr-only">` line saying what it shows.
- **Reply / Copy on selected text:** every HTML widget ends with the whole of `select-popup.html`
  (beside this file), pasted unchanged as the last thing. Selecting any words shows two plain icons, no borders inside:
  Reply puts them in the message box as a quote with "→" on the very next line (no blank line), to type after; Copy copies them
  as they are. Keep the "→": the app drops empty lines at the end, and refuses text with hidden characters or
  more than 3 line breaks in a row. A raw `<svg>` drawing cannot carry it.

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

The CSS is at the top of `samples.html`.

Version 2 (only when the person asks): the same, but key words get a solid highlighter instead of coloured text:

```css
.k{padding:1px 6px;border-radius:4px;font-weight:500;text-decoration:underline;text-underline-offset:3px}
.p .k{background:#F7C1C1;color:#501313}.c .k{background:#FFE066;color:#412402}
.f .k{background:#C0DD97;color:#173404}.d .k{background:#B5D4F4;color:#042C53}
```

Tried and dropped, don't use: plain text with coloured dots, solid coloured sections with
white text, coloured borders only, headings with whole lines highlighted and no cards.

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

## Code answers (any language)

Code inside a card is for reading; code meant to be copied also goes under the card as a plain markdown code block
(that one has the copy button). The code box (`.code` in `samples.html`): mono 12.5px on `var(--surface-1)`, a header
with the file path underlined and "+3 −2 · line 41", line numbers, removed lines on `--bg-danger` with −, added on
`--bg-success` with +, the line that matters on `--bg-warning`, a short note at the end of a line in the accent colour.

- **A. Code change (diff):** title says what changed in plain words; the code box with a few lines around; Why (green).
- **B. Files changed in one piece of work:** chips (files, +/− lines, tests, committed or not); one row per file: a
  New / Edit / Gone chip, the path in mono, a few words on what it does, +/− counts.
- **C. Bug with its error:** Error (red: the message, file:line, function, in mono); the code box with the failing
  line highlighted and a note; Cause (amber); the fix as a diff; Status (green: fixed, test added, pass count).
- **D. Code review findings:** chips counting must fix / should fix / small; one section per finding, red / amber /
  green, its label "Must fix · file:line", the finding in a line, a diff when the fix is short.
- **E. Test results:** big numbers (pass, fail, skipped, time); one section per failing test with its name in mono,
  expected and got, and whether it is from this change (red) or failed before too (amber).
- **F. Code explained line by line:** the code box, read only, with numbered notes ①②③ at the lines; then "In one
  line" (green).

More build looks:

- **G. A new file:** chips (New, line count, committed or not); What it is for (green); the code box with only the
  parts that matter (the function lines, each with a numbered note); Uses / used by (amber). The whole file is linked
  or goes under the card.
- **H. An API endpoint:** the title is a method badge (`.vb`) and the path in mono; What it does (green, with what it
  needs, such as a token); Request and Response as two code boxes side by side, notes for required fields and limits;
  a small table of status codes (chip + when). The curl to try it goes under the card as a plain code block.
- **I. A database change:** chips (safe to run twice, locks or not, how long, run or not run); Before (red) and After
  (green) side by side with the numbers; the SQL as a diff; To undo (amber); Decide.
- **J. A command and what it printed:** the code box header is the command with its exit code and time; only the lines
  that matter, the key one highlighted with a note, "… 38 more lines" for the rest; Means (amber).

## Testing looks

- **T1. Every level in one view:** chips (levels passing, failing, not run); one row per level (unit, integration, end
  to end, API contract, security scan, load): a Pass / Fail / Not run chip, the level with a few words on what it
  is, and passed / total with the time on the right in mono.
- **T2. An end-to-end failure, step by step:** the title is the test file and its name; one row per step with a
  numbered chip: green for passed, red for the step that failed with its message, amber for steps not reached; Cause
  (amber). A screenshot goes under the card.
- **T3. Coverage:** big before → after percent and the count of weak files; one row per file with a bar and its
  percent (red under 50%); "Not tested at all" (red) with file and lines.
- **T4. Load and speed:** big numbers (typical p50, slowest 5% p95 with its limit, errors, requests a second), the one
  over its limit in amber or red; Found (amber) naming the slow endpoint.
- **T5. Security scan:** chips counting high / medium / in our own code; one section per finding: red for high with
  the package, what it allows and the fix; amber for medium.
- **T6. A test plan** (cases to write or try by hand): a table (this is tabular): #, Do this, Should see, Level as a
  chip (Unit, Integration, By hand).

## Learning looks

- **L1. One idea explained:** in this order: The problem it solves (red), A real thing you know (amber), How it really
  works (green, with a tiny code box), Common mistake (amber, `ti-bug`), Try it (blue) with "Quiz me" and "Go deeper"
  buttons.
- **L2. A path to learn something:** a row of step pills joined by arrows: done ones green with ✓, the current one in
  the accent colour, the rest plain; "You are here" (blue) with the time it takes and what "done" means; Skip for now
  (amber).
- **L4. Quiz me:** "Question 2 of 5" as the title; the question (blue) with its code box; one button per answer and an
  "I don't know, explain" button.

Learning by comparison (these replace a plain two-box comparison):

- **C1. Two things, the same questions for both:** a table with a column per thing (headers green and accent) and a
  row per question (a real thing you know, shape, strengths, first hour of learning…); the better one on each row in
  green underlined (`.w`), and one line under it saying so.
- **C2. The same task written in both:** the task in quotes as the title; two code boxes side by side, the key line of
  each highlighted with a note; What is the same (amber); What is different (green).
- **C3. Which one for me:** the question with their own project in it as the title; the pick as big green words; one
  row per reason with a "For X" chip (green for the pick, amber for the other), a blue "Answer" row for how to get
  the other's benefit; "Pick the other instead when" (blue).
- **C4. Three or more options:** a table with a column per option and a row per question, best cells in green
  underlined; In one line (green).
- **C5. Two ideas that get mixed up:** two boxes side by side, each opening with its question in key words ("Who are
  you?" / "What may you do?"), a real-life picture, examples, how it fails; How to remember (amber); Check yourself
  (blue) with an answer button for each.

## Shapes, not professions

Every profession asks for the same few shapes of answer; a profession only changes the words and what counts as proof.
Pick the look by the shape of the answer, then use that profession's words. The shapes: a verdict with reasons;
options compared; a change, before / after; findings by severity; numbers; steps in order (a test, a user's flow, a
request's path); things and how they connect (tables, boxes and arrows); a picture of the thing (a small mock,
colours, type); sources with how sure. A new profession gets a new look only when no shape fits.

Example figures in a sample are made up; in a real answer every number is real, or marked as an estimate or a guess.

Research:

- **R1. What the evidence says:** the question as the title; the verdict as big coloured words; chips (Sure: high /
  medium / low, how many sources read, the gap in the evidence); one row per point with an Agreed / Mixed / Unknown
  chip, small source numbers after the claim (`.src`), and "5 of 7 studies" on the right; Sources (amber): numbered,
  each a link.
- **R2. Sources side by side:** a table: Study, Who, Found, How strong (a Strong / Weak chip with the reason).
- **R3. Numbers with how each was got:** the estimate and its likely range as big numbers; one row per input with a
  Fact (green) / Estimate (amber) / Guess (red) chip and where it came from on the right.

UX and UI design:

- **U1. Review of a screen:** left, a small mock of the screen (`.mock`: grey bars for fields, the button) with
  numbered pins at the places; right, one section per pin: Must fix (red) or Should fix (amber), the finding in a line.
- **U2. A user's flow:** a row of boxes joined by arrows, each with the share of people who reach it; the biggest drop
  on a red tint, the goal on green; Where it breaks (red).
- **U3. Colours, type and a component:** colour swatches with name and hex in mono; the component drawn in its real
  colours in each state; one row per check with a Pass / Fail chip (contrast, size).

Database and systems:

- **S1. Tables and how they connect:** one box per table (`.tb`: name, then column and type in mono), joined by arrows
  labelled "1 → many" and the linking column, the table in question outlined in the accent colour; Why this shape
  (amber).
- **S2. Why a query is slow:** the plan as an indented tree in mono, the time on the right of each step, the slow step
  on a red tint marked "the problem"; Fix (green) with the new time.
- **S3. The path of one request** (services, middleware, queues): a row of boxes joined by arrows, each with a few
  words on what it does, the arrow labelled with what travels (HTTPS, a message), the waiting place on amber; then
  rows: Fast path (green), Later (amber), If it fails (red).

Product and project:

- **P1. What to build, in order:** three columns (`.col`): Now (green heading, with the period), Next (accent), Later
  (grey); one small item box per thing (`.it`) with the reason in a small line.
- **P2. Which to pick first:** a table: #, Request, Value (a green bar), Effort (an amber bar), Verdict chip (Do first,
  Do, Not now).
- **P3. Where a project stands:** chips (On track / At risk / Late, the due date, tasks done, blockers); a small
  timeline grid (`.gt`): one row per piece of work with its owner, a bar across the weeks, green done, amber going,
  red blocked; Blocker (red).
- **P4. One feature written up:** Who and why (blue); Done when (green, a short list that can be checked); Not
  included (amber).

Marketing and sales:

- **M1. How a campaign did:** big numbers (cost per result, spent, results); a funnel of bars (`.fn`), each narrower,
  with the count and percent inside, the biggest drop in red, the goal in green.
- **M2. Versions side by side:** two boxes: the winner green ("A · winner"), the other amber, each with the words in
  quotes and its numbers in a small line; Why A won (green).
- **M3. The pipeline:** a column per stage with its count in the heading, an item box per deal with its value or next
  step, a stuck one marked in red; Do next (amber).

Finance and accounting:

- **F1. Plan against actual:** a table (tabular): Line, Plan, Actual, Difference, numbers right-aligned, over in red
  and under or better in green, the bottom line in weight 500; Watch (red).
- **F2. Money in and out for one unit:** a waterfall of bars (`.wf`): price in green, each cost in red with its minus
  amount, what is left in the accent colour; In one line (green) with the percent left.
- **F3. What happens if:** three boxes side by side: Bad (red), Likely (amber), Good (green), each a big number and a
  small line with what it assumes.

Writing and content:

- **W1. An edit, with what changed:** the text in a box (`.txt`) with removed words struck through on red (`del`) and
  added words on green (`ins`); Why (green) with the word count before and after. The clean version to copy goes
  under the card as plain text.
- **W2. Review of a draft:** the title counts strengths and fixes; Keep (green); then one section per fix, Must fix
  (red) or Should fix (amber) with where ("paragraph 2"), the words quoted (`.q`) and what to do.
- **W3. An outline before the piece:** chips (length, reader, tone); one numbered row per part: its name in weight
  500, what it says, and its word count on the right.

SEO and digital marketing:

- **D1. Where we rank:** big numbers (visits from search with ▲ or ▼ percent, keywords on page 1, click rate); a
  table: Keyword, Searches a month, Position, Change (▲ green, ▼ red), Page; Closest win (amber).
- **D2. Audit of one page:** the score in a ring (`.sc`) with chips counting must fix / should fix / fine; one row per
  finding with its chip, the finding with its number, and the area on the right (content, speed, snippet); the fine
  ones together in one last row.
- **D3. How the page shows in Google:** two search results side by side (`.serp`: address, title in the accent colour,
  description), Today with the cut-off part marked in red, Proposed outlined in green; under each, the character
  counts.
- **D4. Which keywords to go after:** a table: Keyword, Searches, How hard (a bar: green easy, amber medium, red
  hard), What they want (to learn, to compare, to buy), Page to write, and a First / Second / Skip chip.
- **D5. The week's posts:** chips (posts, ready, waiting on something); a seven-day grid (`.cal`), each post a small
  tag with the place and kind, green ready, amber waiting; one post's words in a blue section. Captions to copy go
  under the card.
- **D6. How an email send did:** the subject and date as the title; the funnel (sent, delivered, opened, clicked, the
  goal); then rows: Good (green) and Weak (red) with what to change.

## Dashboards and charts

When the answer is data over time or across categories (finance, marketing, usage, any analysis), it is a dashboard:
real charts, not bars made of boxes. A working sample is `dashboard.html` beside this file: copy its script and
change the data. Before drawing, also load the `dataviz` skill and the show_widget read_me's `chart` module; where
they and this section disagree on layout, this section wins; on chart rules, they win.

Layout, top to bottom:

1. Chips: the period, the one good and one bad headline, "Sample data" or "Estimate" when the figures are not real,
   the count of decisions.
2. Headline numbers: a row of 3–4 tiles (`.k`): a small label, the number at 24px, the change under it with ▲ or ▼,
   green when good for the business and red when bad (costs up is red).
3. One chart per question, each in its own card with a title that says what it shows, a small line for the unit, and
   its legend above the chart. Two small charts sit side by side; the main trend is full width.
4. A meter for one ratio against a limit (budget used): the percent big, "52,000 of 60,000" beside it, a bar on a
   lighter track of the same colour.
5. "What it means": Watch (red), Good (green), Decide (blue) with reply buttons. A dashboard never ends on charts
   alone.

Chart type by the question:

- How did it change over time → a line (2px, no points until hover); a second series gets a dotted line as well as
  its colour.
- What is it made of, over time → stacked columns; at one moment → one stacked bar or a short list with bars. No pie
  with more than 4 slices.
- Which is bigger → bars, sorted, horizontal when the names are long.
- Better or worse than plan, above or below zero → horizontal bars from a zero line, blue for better and red for
  worse.
- One ratio against a limit → a meter. One number → a tile, never a one-bar chart.
- Steps people drop out of → the funnel (M1). More than about 7 things that all matter → a table.
- Never two y-axes; two scales are two charts.

Colours (type the hex: a canvas cannot read CSS variables; pick the set by dark or light mode as `dashboard.html`
does):

- Series, in this fixed order, never cycled: blue `#257de0`/`#338ced`, orange `#f47230`/`#e76624`, aqua
  `#00b894`/`#00a888`, yellow `#f2a600`/`#d28e05`, magenta `#ee7fac`/`#e24d8b`, green `#008a17`/`#0aac23`, violet
  `#6a4ce2`/`#9887ef`, red `#ec4647`/`#eb6263` (light/dark). A 9th series folds into "Other".
- One colour means one thing on the whole dashboard: if Income is blue in one chart it is blue in every chart, and
  nothing else is.
- Better / worse is blue / red; good / bad words and ▲▼ use the text success and danger colours. Status colours are
  never used as "series 4".
- Gridlines faint (`#e7e7e7`/`#303030`), no vertical gridlines on a time axis, axis text in the secondary text
  colour, never in a series colour.
- Legends are HTML above the chart (a 10px square and the name, with the latest value), never Chart.js's own. Every
  canvas has `role="img"`, an `aria-label` and fallback text. Hover shows the values.
- Round every number shown; the sign goes before the currency (−₹38, not ₹−38).

Two more dashboards, built the same way as `dashboard.html`:

- **Marketing:** tiles (spent of budget, signups, cost per signup, share that paid); signups a week by channel (a
  line per channel: solid, dotted, long-dashed); cost per signup by channel (horizontal bars, each channel in its own
  colour, the same as in the line chart); what it means.
- **Product usage:** tiles (active this week, sessions per user, minutes per session, still using it at week 4);
  active each week (one line with a faint fill); questions by subject (sorted horizontal bars, one colour); still
  using it week by week (columns, one colour); what it means. One series in a chart is one colour and needs no legend.

For a change that is better when it goes down (cost per signup), write "▼ 11% (better)" in the success colour.

## Diagrams

When something is better shown than told (a decision, a flow of steps, an architecture, how parts connect), draw it.
Samples to copy are in `diagrams.html`. Before drawing, load the show_widget read_me's `diagram` module: its rules on
sizes, spacing and classes are the rules.

How to present:

- One drawing per idea, each its own show_widget call with the raw `<svg>` (viewBox `0 0 680 H`, a `<title>` and
  `<desc>`). One or two lines of text before each drawing say what it shows and what the colours mean. Never two
  drawings back to back without a line between.
- At most 4–5 boxes a drawing; a box has a title and a subtitle of 5 words at most. A big system is an overview first
  (boxes only, the main path), then one drawing per part.
- A colour means one thing in a drawing, at most two colours and gray. Say the meaning in the line of text.
- After the drawings, anything to decide still goes in a card with reply buttons; the meaning ("the slow part is the
  queue") goes in a Found or Watch section, not inside the drawing.

Which drawing:

- **A decision** ("which one do I use", "what happens if"): the questions in a column down the middle (purple, each
  with what it checks as the subtitle), the outcomes to the right or at the bottom (teal), "yes" and "no" beside the
  arrows, the start box neutral.
- **A flow** (steps in order, a process, a pipeline): boxes left to right, four of 130 wide at x = 50, 200, 350, 500;
  ordinary steps gray, the step that waits for a person amber, the end teal. More than five steps: two rows, or two
  drawings. A loop is never drawn as a ring: say "then back to step 1" or build a stepper.
- **An architecture** (what is inside what, what talks to what): the system as one big rounded box (purple) with its
  name at the top left, its parts inside (teal, each with what it does), what it talks to outside (gray), arrows
  only for the main path.
- **Tables and their links** (a database schema): the HTML table boxes (S1) for two or three tables; mermaid
  `erDiagram` for more.
- **The path of one request with what can go wrong:** the HTML boxes and rows (S3), because it needs the Fast path /
  Later / If it fails rows under it.
- **How something works, to build a picture in the mind** ("how does a cache work"): an illustrative drawing or one
  with a slider, as the `diagram` module describes, not boxes and arrows.

## Teaching, legal, HR, support, operations

Teaching:

- **E1. A lesson plan:** chips (class, length, what is needed); one row per part with its minutes as the chip (Recall,
  Explain, Practise, Check) and what happens; "They can, by the end" (green); Likely mistake (amber).
- **E2. A student's answer, marked:** the title has the marks ("3 of 5"); the working in a mono box (`.wk`), one line
  each, a green ✓ with the mark or a red ✗ with the reason at the right, the wrong line on a red tint; Where it went
  wrong (red); Next for this student (blue).
- **E3. A class at a glance:** a table of students by topics, each cell a small coloured score (`.hm`: green strong,
  amber middling, red weak); Found (red) naming the weak topic and who needs what first.

Legal (always a "Not a lawyer's advice" chip, amber):

- **LG1. A contract read through:** the title counts what to push back on; chips (high, medium, clauses fine); one
  section per clause: High (red) or Medium (amber) with the clause number and name, the words quoted (`.q`) when they
  matter, and what to ask for.
- **LG2. The terms that matter, and the dates:** a table: What, Term, Clause; then one row per date with the date as
  the chip (red for a deadline, amber for a change) and what happens then.

HR (evidence only; the choice stays with the person):

- **HR1. Candidates against what the job needs:** a table of needs by candidates, each cell a small coloured answer
  (Yes green, partly amber, No red, a score); From the evidence (green); Not judged here (amber): what the table
  cannot show, and that the decision is theirs. Never a ranking or a "hire X".
- **HR2. A new joiner's first weeks:** chips (ready, late); one row per item or week with a Done / Late / Week n chip,
  what happens, and the owner or due date on the right.

Customer support:

- **CS1. One customer's problem, with the reply:** the title is the ticket in their words; chips (how long waiting,
  cause found or not); Their problem (red); Cause (amber); Reply to send (blue): the reply in a message box (`.msg`),
  with Send and Make it shorter buttons. The reply also goes under the card as plain text to copy. Nothing is sent
  without their yes.
- **CS2. The queue:** big numbers (open, waiting over a day in red, typical first reply, rating); one row per ticket
  waiting too long with the hours as a red chip, the problem, and the topic on the right; a last row "By topic".

Operations:

- **OP1. A procedure:** chips (how long, who may do it, "Cannot be undone" in red when so); one numbered row per
  step, what to do on the left and what they should see or the exception on the right; the step that cannot be undone
  has a red number.
- **OP2. An incident:** chips (Fixed or Going on, how long, who was affected); a timeline (`.tl`): time then what
  happened, the start with a red dot and the fix with a green one; Cause (amber); "So it does not happen again"
  (green), each action with its owner.
- **OP3. Who is on, and where the gaps are:** a table of shifts by days, each cell the person's name on green or a
  dash on red; Gaps (red).

## Health, real estate, travel, personal life

Health (always a "Not medical advice" chip, amber; never a diagnosis, never a changed dose):

- **HC1. A lab report explained:** chips (in range, low or high); one row per value (`.lab`): name, the value with
  its unit, a range bar (`.rg`: the green band is the lab's normal range, the mark is their value, amber when
  outside), and an In range / Low / High chip; a line saying what the bar means; what the out-of-range one means
  (amber); Ask your doctor (blue), as questions.
- **HC2. When to get help:** three sections in this order: Emergency, go now (red); See a doctor in the next days
  (amber); Usually fine at home (green). The emergency signs always come first and are never left out.
- **HC3. What to take, and when:** a table of medicines by Morning / Afternoon / Night with the count in a green
  cell and a "With" column; "From your prescription only" (amber): arranged from what they gave, no dose changed,
  and until when.

Real estate:

- **RE1. Homes side by side:** a table, one column per home, rows Price, Size, Per sq ft, To the office, Ready; the
  best in each row green and underlined (`.w`); In one line (green).
- **RE2. What it really costs:** big numbers (a month, needed up front, paid to the bank in all); a split bar
  (`.sb`) of loan against interest with its legend; an Estimate row with the rate and years assumed; an "Often
  missed" row (red) for costs outside the loan.
- **RE3. One home, before you decide:** For (green) and Against (red) side by side; "Ask before paying anything"
  (blue): the papers and the running costs.

Travel (compare and plan only; the person books):

- **TR1. The plan, day by day:** chips (who, dates, how many things to book); per day a heading (day, weekday, area)
  and a timeline (`.tl`) of time then what, "book ahead" in amber where needed; Good to know (amber).
- **TR2. What the trip costs:** big numbers (in all, a day); a split bar by flights, stay, food, getting around with
  the amounts in the legend; Where to save (green).
- **TR3. Which one to book:** a table, one column per option, the best in each row green and underlined, a row for
  what matters to them (with a child); "My pick" (blue) with the reason in one line.

Personal life:

- **PL1. A recipe:** chips (serves, time, how hard); You need (amber) in two columns (`.ing`); one numbered row per
  step with its minutes on the right; What makes it good (green).
- **PL2. A week's plan (fitness, meals, study):** seven small day boxes in a row, green for a day with work and gray
  for rest; then one day opened: a row per item with its amount as the chip (3 × 10) and the rest on the right.
- **PL3. Which one to buy:** the pick as a big green word; rows For the pick (green), For another (amber), Skip
  (red), each with the reason; Check before buying (amber): prices change, where the specs came from and when.

## System design, pull requests, release notes, performance

System design (in this order: SD1, then the drawing of the parts as its own diagram, then SD2, SD3):

- **SD1. What it must do, and the numbers:** Must do (green) beside Not doing (gray, `ti-x`); big numbers (writes a
  day, reads a day, reads to writes, stored a year); "What the numbers say" (amber): the one thing they decide.
- **SD2. The choices, each with what it costs:** a table: the question, Chosen (green, underlined), Instead of, What
  we give up; "The one worth your say" (blue) for the choice the person should make.
- **SD3. What breaks first as it grows:** rows Today (green), ×50 (amber), ×500 (red), each with what fills up and
  what to do then, the load on the right; "If a part fails" (red): per part, what still works.

Pull request:

- **PR1. The summary:** chips (tests, migrations, app change or not, lines and files); What it does (green); Why
  (amber); the files (`.fl`: path in mono, new / changed chip, +added in green, −removed in red), the main ones only;
  "Look closely at" (blue): where a reviewer should spend their time; Not checked (red).
- **PR2. Ready to merge?:** the verdict as a big word (green "Ready", amber "Not yet · n left", red "No"); rows Done
  (green), Waiting (red, with whose it is on the right), After merge (amber: what does and does not happen).

Release note:

- **RN1. For the people who use it:** chips (platforms, how it arrives); New (green, `ti-sparkles`), Better (blue,
  `ti-arrow-up-circle`), Fixed (amber, `ti-tool`); their words, no code names, no PR numbers.
- **RN2. For the team:** a table: Version and builds, From (commit, PRs), Server (API version, migrations), To go
  back; "Known, shipped anyway" (red); "Checked after release" (green).

Performance:

- **PF1. Where the time goes:** the title has the total; one row per step (`.wf`): name, a bar placed where the step
  starts and as wide as it lasts, the seconds; the slowest step red, the rest blue; The slow part (red) with its
  share; What would help most (green), and what would not.
- **PF2. Before and after a change:** pairs of bars (`.cmp`): before in gray, after in blue with the number in
  medium weight; one pair for the typical case and one for the slowest 1 in 20; Result (green) in percent; How it
  was measured (amber): how many, when, and what was not measured.
- **PF3. A web page's load:** three big numbers (main picture shown, things jumping, reply to a tap), each with its
  target, green when met and amber when not, in plain words not LCP / CLS / INP; a split bar of the page's weight
  by kind with sizes in the legend; Fix first (green).
