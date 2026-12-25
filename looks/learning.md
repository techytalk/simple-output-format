# Learning, comparing and teaching

C1–C5 replace a plain two-box comparison, for learners and for anyone choosing between options.

## Looks

- **L1. One idea explained:** in this order: The problem it solves (red), A real thing you know (amber), How it really
  works (green, with a tiny code box), Common mistake (amber, `ti-bug`), Try it (blue) with "Quiz me" and "Go deeper"
  buttons.
- **L2. A path to learn something:** a row of step pills joined by arrows: done ones green with ✓, the current one in
  the accent colour, the rest plain; "You are here" (blue) with the time it takes and what "done" means; Skip for now
  (amber).
- **L4. Quiz me:** "Question 2 of 5" as the title; the question (blue) with its code box; one button per answer and an
  "I don't know, explain" button.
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
- **E1. A lesson plan:** chips (class, length, what is needed); one row per part with its minutes as the chip (Recall,
  Explain, Practise, Check) and what happens; "They can, by the end" (green); Likely mistake (amber).
- **E2. A student's answer, marked:** the title has the marks ("3 of 5"); the working in a mono box (`.wk`), one line
  each, a green ✓ with the mark or a red ✗ with the reason at the right, the wrong line on a red tint; Where it went
  wrong (red); Next for this student (blue).
- **E3. A class at a glance:** a table of students by topics, each cell a small coloured score (`.hm`: green strong,
  amber middling, red weak); Found (red) naming the weak topic and who needs what first.

## CSS to add after the core CSS

```css
.code{background:var(--surface-1);border:0.5px solid var(--border);border-radius:var(--radius);font-family:var(--font-mono);font-size:12.5px;line-height:1.7;overflow:auto;margin:8px 0}
.ln{display:flex;white-space:pre}
.ln i{flex:none;width:34px;text-align:right;padding-right:10px;color:var(--text-secondary);font-style:normal;user-select:none}
.ln em{flex:none;width:14px;font-style:normal}
td code,.m{font-family:var(--font-mono);font-size:12.5px}
.path{display:flex;gap:6px;flex-wrap:wrap;align-items:center;font-size:13px}
.path span{border:0.5px solid var(--border);border-radius:var(--radius);padding:4px 10px;background:var(--surface-1)}
.path span.on{background:var(--bg-accent);color:var(--text-accent);font-weight:500}
.path span.dn{background:var(--bg-success);color:var(--text-success)}
table.cmp td:first-child{color:var(--text-secondary);font-size:12.5px;width:24%}
table.cmp th{font-size:13px}
th.a{color:var(--text-success)}
th.b{color:var(--text-accent)}
.w{color:var(--text-success);font-weight:500;text-decoration:underline;text-underline-offset:3px}
.fh{display:flex;justify-content:space-between;gap:8px;padding:6px 10px;border-bottom:0.5px solid var(--border);font-size:12px;color:var(--text-secondary)}
.fh b{font-weight:500;color:var(--text-primary);text-decoration:underline;text-underline-offset:3px}
.hl{background:var(--bg-warning)}
.nt{flex:none;margin-left:14px;font-family:var(--font-sans);font-size:12px;color:var(--text-accent)}
.wk{background:var(--surface-1);border:0.5px solid var(--border);border-radius:var(--radius);padding:9px 12px;font-size:14px;line-height:1.9;font-family:var(--font-mono)}
.wk .mk{float:right;font-family:var(--font-sans);font-size:12px}
td.n,th.n{text-align:right;font-variant-numeric:tabular-nums}
.hm td.n,.hm th.n{text-align:center}
.hm td.n span{display:inline-block;min-width:34px;border-radius:4px;padding:2px 5px;font-size:12px}
```

## Samples

Names and figures are made up. Copy the classes, change the words.

```html
<!-- L1. One idea explained -->
<div class="cd"><h3>What is a database index?</h3>
<div class="s p"><b><i class="ti ti-alert-triangle" aria-hidden="true"></i>The problem it solves</b>Without one, the database <span class="u">reads every row</span>.</div>
<div class="s c"><b><i class="ti ti-search" aria-hidden="true"></i>A real thing you know</b>The index at the back of a book: <span class="u">go straight to the page</span>.</div>
<div class="s f"><b><i class="ti ti-tool" aria-hidden="true"></i>How it really works</b>A sorted copy of one column, with a pointer to each row.
<div class="code"><div class="ln"><em> </em>create index on orders (user_id);</div></div></div>
<div class="s c"><b><i class="ti ti-bug" aria-hidden="true"></i>Common mistake</b>An index on every column: <span class="u">every write gets slower</span>.</div>
<div class="s d"><b><i class="ti ti-help-circle" aria-hidden="true"></i>Try it</b>Run the query with <span class="id">explain</span> before and after.
<button class="bt" onclick="sendPrompt('Quiz me on database indexes')">Quiz me on this ↗</button><button class="bt" onclick="sendPrompt('Go deeper on database indexes')">Go deeper ↗</button></div>
</div>

<!-- L2. A path to learn something -->
<div class="cd"><h3>Learning React, starting from HTML and JavaScript</h3>
<div class="path"><span class="dn">✓ HTML, CSS</span>→<span class="dn">✓ JavaScript basics</span>→<span class="on">Components and props</span>→<span>State</span>→<span>A small project</span></div>
<div class="s d" style="margin-top:10px"><b><i class="ti ti-help-circle" aria-hidden="true"></i>You are here: components and props</b>About <span class="u">2 hours</span>. Done when you can build a card that shows a name passed in.</div>
<div class="s c"><b><i class="ti ti-search" aria-hidden="true"></i>Skip for now</b>Redux, server components.</div>
</div>

<!-- L4. Quiz me -->
<div class="cd"><h3>Question 2 of 5</h3>
<div class="s d"><b><i class="ti ti-help-circle" aria-hidden="true"></i>What does this print?</b>
<div class="code"><div class="ln"><em> </em>console.log([1, 2, 3].map(n => n * 2).length)</div></div>
<button class="bt" onclick="sendPrompt('3')">3</button><button class="bt" onclick="sendPrompt('6')">6</button><button class="bt" onclick="sendPrompt('I don\'t know, explain')">I don't know, explain</button></div>
</div>

<!-- C1. Two things, the same questions for both (C4 is the same with a third column, th class="x") -->
<div class="cd"><h3>SQL or NoSQL database?</h3>
<table class="cmp">
<tr><td></td><th class="a">SQL (Postgres)</th><th class="b">NoSQL (MongoDB)</th></tr>
<tr><td>A real thing you know</td><td>A spreadsheet with fixed columns</td><td>A folder of forms, each a bit different</td></tr>
<tr><td>Joining data</td><td><span class="w">Built in (joins)</span></td><td>You do it in your code</td></tr>
<tr><td>Changing the shape</td><td>A migration each time</td><td><span class="w">Just save the new field</span></td></tr>
</table>
<div class="sub" style="margin-top:8px">Underlined green = the better one on that row.</div>
</div>

<!-- C2. The same task written in both -->
<div class="cd"><h3>"Double every number in a list"</h3>
<div class="g">
<div class="code" style="margin:0"><div class="fh"><b>Python</b><span>3 lines</span></div><div class="ln hl"><em> </em>out = [n * 2 for n in nums]<span class="nt">① a list comprehension</span></div></div>
<div class="code" style="margin:0"><div class="fh"><b>C++</b><span>6 lines</span></div><div class="ln hl"><em> </em>for (int n : nums) out.push_back(n * 2);<span class="nt">① a loop</span></div></div>
</div>
<div class="s c"><b><i class="ti ti-search" aria-hidden="true"></i>What is the same</b>Both walk the list once and <span class="u">build a new list</span>.</div>
<div class="s f"><b><i class="ti ti-tool" aria-hidden="true"></i>What is different</b>C++ makes you <span class="u">say the type</span>.</div>
</div>

<!-- C3. Which one for me -->
<div class="cd"><h3>For your quiz app: SQL or NoSQL?</h3>
<div class="big" style="color:var(--text-success)">SQL (Postgres)</div>
<div class="row"><span class="ch ok" style="min-width:76px">For SQL</span><div>Scores belong to users and quizzes: that is <b style="font-weight:500">joins</b>.</div></div>
<div class="row"><span class="ch wn" style="min-width:76px">For NoSQL</span><div>Question shapes vary.</div></div>
<div class="row" style="border:0"><span class="ch bl" style="min-width:76px">Answer</span><div>Keep that varying part in a JSON column inside Postgres.</div></div>
<div class="s d"><b><i class="ti ti-help-circle" aria-hidden="true"></i>Pick NoSQL instead when</b>every record has a different shape and <span class="u">nothing needs joining</span>.</div>
</div>

<!-- C5. Two ideas that get mixed up -->
<div class="cd"><h3>Authentication or authorization?</h3>
<div class="g">
<div class="s f"><b><i class="ti ti-tool" aria-hidden="true"></i>Authentication</b><span class="u">Who are you?</span><ul><li>The guard checks your ID at the gate</li><li>Fails with <span class="id">401</span></li></ul></div>
<div class="s d"><b><i class="ti ti-tool" aria-hidden="true"></i>Authorization</b><span class="u">What may you do?</span><ul><li>Your pass opens only some doors</li><li>Fails with <span class="id">403</span></li></ul></div>
</div>
<div class="s c"><b><i class="ti ti-search" aria-hidden="true"></i>How to remember</b>Authentication = <span class="u">name</span>. Authorization = <span class="u">zones</span>. Always in that order.</div>
<div class="s d"><b><i class="ti ti-help-circle" aria-hidden="true"></i>Check yourself</b>A signed-in student is refused the teacher's page. Which one failed?
<button class="bt" onclick="sendPrompt('Authentication')">Authentication</button><button class="bt" onclick="sendPrompt('Authorization')">Authorization</button></div>
</div>

<!-- E1. A lesson plan -->
<div class="cd"><h3>Lesson: adding fractions with different denominators</h3>
<div><span class="ch ok">Class 6</span><span class="ch ok">40 minutes</span><span class="ch ok">Needs: fraction strips</span></div>
<div class="row"><span class="ch bl">5 min</span><div><b style="font-weight:500">Recall</b> · same-denominator sums, three quick ones</div></div>
<div class="row"><span class="ch bl">12 min</span><div><b style="font-weight:500">Explain</b> · why ½ + ⅓ needs sixths</div></div>
<div class="row" style="border:0"><span class="ch bl">8 min</span><div><b style="font-weight:500">Check</b> · one sum each on a slip</div></div>
<div class="s f"><b><i class="ti ti-list-check" aria-hidden="true"></i>They can, by the end</b>Add two fractions by <span class="u">finding a common denominator</span>.</div>
<div class="s c"><b><i class="ti ti-search" aria-hidden="true"></i>Likely mistake</b>Adding tops and bottoms: ½ + ⅓ = ⅖.</div>
</div>

<!-- E2. A student's answer, marked -->
<div class="cd"><h3>Question 4 · 3 of 5 marks</h3>
<div class="wk">
<div>2x + 6 = 14 <span class="mk" style="color:var(--text-success)">✓ 1</span></div>
<div>2x = 14 − 6 = 8 <span class="mk" style="color:var(--text-success)">✓ 1</span></div>
<div style="background:var(--bg-danger)">x = 8 − 2 = 6 <span class="mk" style="color:var(--text-danger)">✗ subtracted, should divide</span></div>
</div>
<div class="s p"><b><i class="ti ti-alert-triangle" aria-hidden="true"></i>Where it went wrong</b>Line 3: 2x means 2 times x, so <span class="u">divide by 2</span>: x = 4.</div>
<div class="s d"><b><i class="ti ti-help-circle" aria-hidden="true"></i>Next for this student</b>Three one-step sums of the kind 3x = 12.</div>
</div>

<!-- E3. A class at a glance (HR1 candidates-by-needs and OP3 shifts-by-days use the same .hm table) -->
<div class="cd"><h3>Class 6B: fractions unit</h3>
<table class="hm"><tr><th>Student</th><th class="n">Compare</th><th class="n">Add</th><th class="n">Word sums</th></tr>
<tr><td>Aarav</td><td class="n"><span class="ok">85</span></td><td class="n"><span class="wn">60</span></td><td class="n"><span class="bd">35</span></td></tr>
<tr><td>Kabir</td><td class="n"><span class="bd">40</span></td><td class="n"><span class="bd">30</span></td><td class="n"><span class="bd">25</span></td></tr></table>
<div class="s p" style="margin-top:10px"><b><i class="ti ti-alert-triangle" aria-hidden="true"></i>Found</b><span class="u">Word sums</span> are weak for the whole class.</div>
</div>
```
