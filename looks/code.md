# Code

The code box (`.code`): mono 12.5px on `var(--surface-1)`, a header with the file path underlined and "+3 −2 · line 41",
line numbers, removed lines on `--bg-danger` with −, added on `--bg-success` with +, the line that matters on
`--bg-warning`, a short note at the end of a line in the accent colour. Code in a card is for reading; code meant to be
copied also goes under the card as a plain markdown code block (that one has the copy button).

## Looks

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

## CSS to add after the core CSS

```css
.code{background:var(--surface-1);border:0.5px solid var(--border);border-radius:var(--radius);font-family:var(--font-mono);font-size:12.5px;line-height:1.7;overflow:auto;margin:8px 0}
.fh{display:flex;justify-content:space-between;gap:8px;padding:6px 10px;border-bottom:0.5px solid var(--border);font-size:12px;color:var(--text-secondary)}
.fh b{font-weight:500;color:var(--text-primary);text-decoration:underline;text-underline-offset:3px}
.ln{display:flex;white-space:pre}
.ln i{flex:none;width:34px;text-align:right;padding-right:10px;color:var(--text-secondary);font-style:normal;user-select:none}
.ln em{flex:none;width:14px;font-style:normal}
.rm{background:var(--bg-danger)}
.rm em{color:var(--text-danger)}
.ad{background:var(--bg-success)}
.ad em{color:var(--text-success)}
.fl{display:flex;gap:10px;align-items:baseline;padding:6px 0;border-bottom:0.5px solid var(--border);font-size:13.5px}
.fl code{font-family:var(--font-mono);font-size:12.5px;flex:none}
.fl .pm{flex:none;font-family:var(--font-mono);font-size:12px;margin-left:auto}
.hl{background:var(--bg-warning)}
.nt{flex:none;margin-left:14px;font-family:var(--font-sans);font-size:12px;color:var(--text-accent)}
td code,.m{font-family:var(--font-mono);font-size:12.5px}
.vb{display:inline-block;font-family:var(--font-mono);font-size:12px;font-weight:500;padding:2px 8px;border-radius:4px;margin-right:8px}
```

## Samples

Names and figures are made up. Copy the classes, change the words.

```html
<!-- A. Code change (diff) -->
<div class="cd"><h3>Orders are paged in the database, not in PHP</h3>
<div class="code"><div class="fh"><b>app/Http/OrderController.php</b><span>+3 −2 · line 41</span></div>
<div class="ln"><i>40</i><em> </em>public function index(Request $r) {</div>
<div class="ln rm"><i>41</i><em>−</em>    $orders = Order::all();</div>
<div class="ln ad"><i>41</i><em>+</em>    return Order::query()->paginate(20);</div>
<div class="ln"><i>42</i><em> </em>}</div></div>
<div class="s f"><b><i class="ti ti-tool" aria-hidden="true"></i>Why</b>The old code <span class="u">loaded every order</span> into memory to show 20.</div>
</div>

<!-- B. Files changed -->
<div class="cd"><h3>Sign-in with a one-time code</h3>
<div><span class="ch ok">3 files</span><span class="ch ok">+116 −12</span><span class="ch ok">Tests 42 pass</span><span class="ch wn">Not committed</span></div>
<div class="fl"><span class="ch ok" style="margin:0">New</span><code>api/src/auth/otp.ts</code><span>makes and checks the code</span><span class="pm" style="color:var(--text-success)">+64</span></div>
<div class="fl"><span class="ch wn" style="margin:0">Edit</span><code>web/src/SignIn.tsx</code><span>the code box</span><span class="pm">+30 −5</span></div>
<div class="fl" style="border:0"><span class="ch bd" style="margin:0">Gone</span><code>web/src/PasswordHint.tsx</code><span>no longer used</span><span class="pm" style="color:var(--text-danger)">−4</span></div>
</div>

<!-- C. Bug with its error -->
<div class="cd"><h3>Crash when the list is empty</h3>
<div class="s p"><b><i class="ti ti-alert-triangle" aria-hidden="true"></i>Error</b><span class="id">Segmentation fault</span> at <span class="id">stats.cpp:18</span>, in <span class="id">average()</span></div>
<div class="code"><div class="fh"><b>src/stats.cpp</b><span>line 18</span></div>
<div class="ln"><i>17</i><em> </em>double average(const std::vector&lt;int&gt;&amp; v) {</div>
<div class="ln hl"><i>18</i><em> </em>    int first = v[0];<span class="nt">← reads item 0 of an empty list</span></div></div>
<div class="s c"><b><i class="ti ti-search" aria-hidden="true"></i>Cause</b>Nothing checks for <span class="u">an empty list</span>.</div>
<div class="code"><div class="ln ad"><i>18</i><em>+</em>    if (v.empty()) return 0.0;</div></div>
<div class="s f"><b><i class="ti ti-list-check" aria-hidden="true"></i>Status</b>Fixed, <span class="u">test added</span>, 12 of 12 pass.</div>
</div>

<!-- D. Code review findings -->
<div class="cd"><h3>Review: 3 findings</h3>
<div><span class="ch bd">1 must fix</span><span class="ch wn">1 should fix</span><span class="ch ok">1 small</span></div>
<div class="s p"><b><i class="ti ti-alert-triangle" aria-hidden="true"></i>Must fix · <span class="id">users/views.py:52</span></b>The search text goes <span class="u">straight into the SQL</span>.
<div class="code"><div class="ln rm"><i>52</i><em>−</em>cur.execute(f"select * from users where name = '{q}'")</div><div class="ln ad"><i>52</i><em>+</em>cur.execute("select * from users where name = %s", (q,))</div></div></div>
<div class="s c"><b><i class="ti ti-search" aria-hidden="true"></i>Should fix · <span class="id">users/views.py:70</span></b>One query per user inside the loop.</div>
<div class="s f"><b><i class="ti ti-tool" aria-hidden="true"></i>Small · <span class="id">users/forms.py:9</span></b>Unused import.</div>
</div>

<!-- E. Test results -->
<div class="cd"><h3>Tests after the change</h3>
<div style="display:flex;gap:28px;flex-wrap:wrap;margin-bottom:6px"><div><div class="big" style="color:var(--text-success)">212</div><div class="sub">pass</div></div><div><div class="big" style="color:var(--text-danger)">2</div><div class="sub">fail</div></div><div><div class="big">38 s</div><div class="sub">time</div></div></div>
<div class="s p"><b><i class="ti ti-alert-triangle" aria-hidden="true"></i><span class="id">test_cart.py::test_discount_rounding</span></b>expected <span class="id">19.99</span>, got <span class="id">20.00</span>. <span class="u">From this change</span>.</div>
<div class="s c"><b><i class="ti ti-search" aria-hidden="true"></i><span class="id">test_mail.py::test_send</span></b>timed out. <span class="u">Failed before this change too</span>.</div>
</div>

<!-- F. Code explained line by line -->
<div class="cd"><h3>What this debounce does</h3>
<div class="code"><div class="fh"><b>web/src/debounce.js</b><span>read only</span></div>
<div class="ln"><i>2</i><em> </em>  let t;<span class="nt">① remembers the waiting timer</span></div>
<div class="ln hl"><i>4</i><em> </em>    clearTimeout(t);<span class="nt">② a new call cancels the old wait</span></div></div>
<div class="s f"><b><i class="ti ti-tool" aria-hidden="true"></i>In one line</b>However many times you call it, <span class="u">fn runs once</span>.</div>
</div>

<!-- G. A new file -->
<div class="cd"><h3>New file: sends the weekly report email</h3>
<div><span class="ch ok">New</span><span class="ch ok">64 lines</span><span class="ch wn">Not committed</span></div>
<div class="s f"><b><i class="ti ti-tool" aria-hidden="true"></i>What it is for</b>Builds each parent's weekly summary and <span class="u">sends it on Sunday</span>.</div>
<div class="code"><div class="fh"><b>reports/weekly_email.py</b><span>the parts that matter</span></div>
<div class="ln"><i>8</i><em> </em>def build_summary(family_id: str) -> Summary:<span class="nt">① reads the week's sessions</span></div>
<div class="ln"><i>52</i><em> </em>def send_all(today: date) -> int:<span class="nt">② one email per parent</span></div></div>
<div class="s c"><b><i class="ti ti-search" aria-hidden="true"></i>Uses / used by</b>Uses <span class="id">mail/client.py</span>. Called by <span class="id">cron/sunday.py</span>.</div>
</div>

<!-- H. An API endpoint -->
<div class="cd"><h3><span class="vb ok">POST</span><span class="m">/v1/orders</span></h3>
<div class="s f"><b><i class="ti ti-tool" aria-hidden="true"></i>What it does</b>Creates an order for the signed-in user. Needs <span class="u">a bearer token</span>.</div>
<div class="g">
<div class="code" style="margin:0"><div class="fh"><b>Request</b><span>JSON</span></div><div class="ln"><em> </em>{ "item_id": "sku_42",<span class="nt">required</span></div><div class="ln"><em> </em>  "qty": 2 }<span class="nt">1–10</span></div></div>
<div class="code" style="margin:0"><div class="fh"><b>Response 201</b><span>JSON</span></div><div class="ln"><em> </em>{ "id": "ord_981",</div><div class="ln"><em> </em>  "total_paise": 39800 }</div></div>
</div>
<table><tr><th>Status</th><th>When</th></tr><tr><td><span class="ch ok" style="margin:0">201</span></td><td>Created</td></tr><tr><td><span class="ch wn" style="margin:0">400</span></td><td><code>qty</code> out of range</td></tr><tr><td><span class="ch bd" style="margin:0">401</span></td><td>No token</td></tr></table>
</div>

<!-- I. A database change -->
<div class="cd"><h3>Migration 12: an index for the orders list</h3>
<div><span class="ch ok">Safe to run twice</span><span class="ch ok">No lock on writes</span><span class="ch wn">About 40 s</span><span class="ch bd">Not run</span></div>
<div class="g"><div class="s p"><b><i class="ti ti-alert-triangle" aria-hidden="true"></i>Before</b><span class="u">Reads all 2.1 million rows</span>: 1,840 ms.</div>
<div class="s f"><b><i class="ti ti-tool" aria-hidden="true"></i>After</b>Reads by index: <span class="u">6 ms</span>.</div></div>
<div class="code"><div class="fh"><b>migrations/012_orders_user_index.sql</b><span>+2</span></div>
<div class="ln ad"><i>1</i><em>+</em>create index concurrently if not exists orders_user_created</div>
<div class="ln ad"><i>2</i><em>+</em>  on orders (user_id, created_at desc);</div></div>
<div class="s c"><b><i class="ti ti-search" aria-hidden="true"></i>To undo</b><span class="id">drop index orders_user_created;</span> Nothing is lost.</div>
</div>

<!-- J. A command and what it printed -->
<div class="cd"><h3>Build failed at the type check</h3>
<div class="code"><div class="fh"><b>$ npm run build</b><span>exit 1 · 14 s</span></div>
<div class="ln"><em> </em>✓ 212 modules transformed</div>
<div class="ln hl"><em> </em>src/cart.ts:31 error TS2345: 'string' is not assignable to 'number'<span class="nt">← the only line that matters</span></div>
<div class="ln"><em> </em>… 38 more lines, nothing else wrong</div></div>
<div class="s c"><b><i class="ti ti-search" aria-hidden="true"></i>Means</b>The quantity arrives as <span class="u">text, not a number</span>.</div>
</div>
```
