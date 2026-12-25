# Databases, system design and performance

System design goes in this order: SD1, then the drawing of the parts as its own diagram (`diagrams.md`), then SD2, SD3.

## Looks

- **S1. Tables and how they connect:** one box per table (`.tb`: name, then column and type in mono), joined by arrows
  labelled "1 → many" and the linking column, the table in question outlined in the accent colour; Why this shape
  (amber).
- **S2. Why a query is slow:** the plan as an indented tree in mono, the time on the right of each step, the slow step
  on a red tint marked "the problem"; Fix (green) with the new time.
- **S3. The path of one request** (services, middleware, queues): a row of boxes joined by arrows, each with a few
  words on what it does, the arrow labelled with what travels (HTTPS, a message), the waiting place on amber; then
  rows: Fast path (green), Later (amber), If it fails (red).
- **SD1. What it must do, and the numbers:** Must do (green) beside Not doing (gray, `ti-x`); big numbers (writes a
  day, reads a day, reads to writes, stored a year); "What the numbers say" (amber): the one thing they decide.
- **SD2. The choices, each with what it costs:** a table: the question, Chosen (green, underlined), Instead of, What
  we give up; "The one worth your say" (blue) for the choice the person should make.
- **SD3. What breaks first as it grows:** rows Today (green), ×50 (amber), ×500 (red), each with what fills up and
  what to do then, the load on the right; "If a part fails" (red): per part, what still works.
- **PF1. Where the time goes:** the title has the total; one row per step (`.wf`): name, a bar placed where the step
  starts and as wide as it lasts, the seconds; the slowest step red, the rest blue; The slow part (red) with its
  share; What would help most (green), and what would not.
- **PF2. Before and after a change:** pairs of bars (`.cmp`): before in gray, after in blue with the number in
  medium weight; one pair for the typical case and one for the slowest 1 in 20; Result (green) in percent; How it
  was measured (amber): how many, when, and what was not measured.
- **PF3. A web page's load:** three big numbers (main picture shown, things jumping, reply to a tap), each with its
  target, green when met and amber when not, in plain words not LCP / CLS / INP; a split bar of the page's weight
  by kind with sizes in the legend; Fix first (green).

## CSS to add after the core CSS

```css
td code,.m{font-family:var(--font-mono);font-size:12.5px}
.flow{display:flex;gap:6px;flex-wrap:wrap;align-items:stretch;font-size:13px}
.ar{align-self:center;color:var(--text-secondary);font-size:12px;text-align:center}
.ar small{display:block;font-size:11px}
.tb{border:0.5px solid var(--border);border-radius:var(--radius);background:var(--surface-1);font-size:12.5px;min-width:150px}
.tb b{display:block;padding:5px 9px;border-bottom:0.5px solid var(--border);font-weight:500;font-size:13px}
.tb div{padding:3px 9px;font-family:var(--font-mono);display:flex;justify-content:space-between;gap:10px}
.tb div span{color:var(--text-secondary)}
.pl div{display:flex;gap:10px;align-items:baseline;font-family:var(--font-mono);font-size:12.5px;padding:3px 8px;border-radius:4px}
.pl span{margin-left:auto;font-family:var(--font-sans);font-size:12px}
.bx{border:0.5px solid var(--border);border-radius:var(--radius);padding:8px 10px;background:var(--surface-1);min-width:92px}
.bx small{display:block;color:var(--text-secondary);font-size:11.5px;margin-top:2px}
.w{color:var(--text-success);font-weight:500;text-decoration:underline;text-underline-offset:3px}
.row .r{margin-left:auto;flex:none;font-size:12.5px;color:var(--text-secondary)}
td.n,th.n{text-align:right;font-variant-numeric:tabular-nums}
.wf{display:grid;grid-template-columns:150px 1fr 62px;gap:10px;align-items:center;padding:5px 0;font-size:13px}
.wf .t{position:relative;height:14px;background:var(--bg-neutral);border-radius:3px}
.wf .t i{position:absolute;top:0;height:14px;border-radius:3px}
.wf .n{text-align:right;font-variant-numeric:tabular-nums;color:var(--text-secondary)}
table.cmp td:first-child{color:var(--text-secondary);font-size:12.5px;width:24%}
table.cmp th{font-size:13px}
.cmp{display:grid;grid-template-columns:150px 1fr 70px;gap:10px;align-items:center;padding:4px 0;font-size:13px}
.cmp .t{height:12px;border-radius:3px}
.sb{display:flex;height:22px;border-radius:5px;overflow:hidden;gap:2px;margin:6px 0}
.sb i{display:block;height:100%}
.lg{display:flex;flex-wrap:wrap;gap:14px;margin:8px 0;font-size:12px;color:var(--text-secondary)}
.lg span{display:flex;align-items:center;gap:5px}
.lg i{width:10px;height:10px;border-radius:2px;display:inline-block}
```

## Samples

Names and figures are made up. Copy the classes, change the words.

```html
<!-- S1. Tables and how they connect -->
<div class="cd"><h3>Orders: three tables</h3>
<div class="flow">
<div class="tb"><b>users</b><div>id <span>key</span></div><div>email <span>text</span></div></div>
<div class="ar">1 → many<small>user_id</small></div>
<div class="tb" style="border-color:var(--text-accent)"><b>orders</b><div>id <span>key</span></div><div>user_id <span>→ users</span></div><div>total_paise <span>int</span></div></div>
<div class="ar">1 → many<small>order_id</small></div>
<div class="tb"><b>order_items</b><div>order_id <span>→ orders</span></div><div>qty <span>int</span></div></div>
</div>
<div class="s c" style="margin-top:10px"><b><i class="ti ti-search" aria-hidden="true"></i>Why this shape</b>The total is kept on the order, so <span class="u">a price change later</span> never alters an old order.</div>
</div>

<!-- S2. Why a query is slow -->
<div class="cd"><h3>The orders list takes 1.8 s</h3>
<div class="pl">
<div>Sort by created_at<span>40 ms</span></div>
<div style="background:var(--bg-danger)">&nbsp;&nbsp;└ Read ALL of orders (2.1 million rows)<span style="color:var(--text-danger)">1,760 ms · the problem</span></div>
<div>&nbsp;&nbsp;&nbsp;&nbsp;└ keep rows where user_id = 42<span>18 rows kept</span></div>
</div>
<div class="s f" style="margin-top:8px"><b><i class="ti ti-tool" aria-hidden="true"></i>Fix</b>An index on <span class="id">(user_id, created_at)</span>: <span class="u">6 ms</span>.</div>
</div>

<!-- S3. The path of one request -->
<div class="cd"><h3>What happens when a user places an order</h3>
<div class="flow">
<div class="bx">App<small>phone</small></div><div class="ar">→<small>HTTPS</small></div>
<div class="bx">API gateway<small>checks the token</small></div><div class="ar">→</div>
<div class="bx">Order service<small>saves the order</small></div><div class="ar">→<small>a message</small></div>
<div class="bx" style="background:var(--bg-warning)">Queue<small style="color:var(--text-warning)">waits here if busy</small></div><div class="ar">→</div>
<div class="bx">Email service<small>sends the receipt</small></div>
</div>
<div class="row" style="margin-top:8px"><span class="ch ok">Fast path</span><div>App to "order saved": about 120 ms.</div></div>
<div class="row"><span class="ch wn">Later</span><div>The receipt email, from the queue.</div></div>
<div class="row" style="border:0"><span class="ch bd">If it fails</span><div>Email service down: the order is still saved; the message is retried.</div></div>
</div>

<!-- SD1. What it must do, and the numbers -->
<div class="cd"><h3>Design: short links for marketing posts</h3>
<div class="g">
<div class="s f"><b><i class="ti ti-list-check" aria-hidden="true"></i>Must do</b><ul><li>Make a short link</li><li>Redirect in <span class="u">under 100 ms</span></li></ul></div>
<div class="s" style="background:var(--bg-neutral)"><b style="color:var(--text-secondary)"><i class="ti ti-x" aria-hidden="true"></i>Not doing</b><ul><li>Links per person</li><li>Custom domains</li></ul></div>
</div>
<div class="nums" style="margin-top:10px"><div><div class="big">50</div><div class="sub">links made a day</div></div><div><div class="big">20,000</div><div class="sub">clicks a day</div></div><div><div class="big">400 : 1</div><div class="sub">reads to writes</div></div></div>
<div class="s c"><b><i class="ti ti-search" aria-hidden="true"></i>What the numbers say</b>Almost all work is <span class="u">reading</span>: make the redirect fast.</div>
</div>

<!-- SD2. The choices, each with what it costs -->
<div class="cd"><h3>Two choices made</h3>
<table><tr><td></td><th>Chosen</th><th>Instead of</th><th>What we give up</th></tr>
<tr><td>Where links live</td><td><span class="w">Postgres + edge cache</span></td><td>A key-value store alone</td><td>A cache to keep fresh</td></tr>
<tr><td>Counting clicks</td><td><span class="w">After the redirect</span></td><td>Before it</td><td>A click may be lost</td></tr></table>
<div class="s d" style="margin-top:10px"><b><i class="ti ti-help-circle" aria-hidden="true"></i>The one worth your say</b>Losing a rare click to keep the redirect fast: <span class="u">is that fine</span>?</div>
</div>

<!-- SD3. What breaks first as it grows -->
<div class="cd"><h3>How far this design goes</h3>
<div class="row"><span class="ch ok">Today</span><div>One database, no trouble</div><span class="r">20,000 a day</span></div>
<div class="row"><span class="ch wn">×50</span><div>Click rows fill the table: sum by day</div><span class="r">1 million a day</span></div>
<div class="row" style="border:0"><span class="ch bd">×500</span><div>Writing every click is the limit: a queue</div><span class="r">10 million a day</span></div>
<div class="s p"><b><i class="ti ti-alert-triangle" aria-hidden="true"></i>If a part fails</b><ul><li>Cache down: redirects slow, <span class="u">still work</span></li></ul></div>
</div>

<!-- PF1. Where the time goes: each bar starts where the one before ended; slowest red (#ec4647), rest blue (#257de0) -->
<div class="cd"><h3>One answer: 3.4 seconds to the first word</h3>
<div class="wf"><div>Upload the screen</div><div class="t"><i style="left:0;width:12%;background:#257de0"></i></div><div class="n">0.4 s</div></div>
<div class="wf"><div>Router picks the model</div><div class="t"><i style="left:12%;width:9%;background:#257de0"></i></div><div class="n">0.3 s</div></div>
<div class="wf"><div>Model's first words</div><div class="t"><i style="left:21%;width:56%;background:#ec4647"></i></div><div class="n">1.9 s</div></div>
<div class="wf"><div>Voice starts</div><div class="t"><i style="left:77%;width:23%;background:#257de0"></i></div><div class="n">0.8 s</div></div>
<div class="s p" style="margin-top:8px"><b><i class="ti ti-alert-triangle" aria-hidden="true"></i>The slow part</b>Waiting for the model is <span class="u">56% of the time</span>.</div>
<div class="s f"><b><i class="ti ti-tool" aria-hidden="true"></i>What would help most</b>A smaller request for chat turns.</div>
</div>

<!-- PF2. Before and after a change -->
<div class="cd"><h3>After moving the servers closer to users</h3>
<div class="cmp"><div>Typical · before</div><div><div class="t" style="width:85%;background:var(--border-strong)"></div></div><div class="sub">3.4 s</div></div>
<div class="cmp"><div>Typical · after</div><div><div class="t" style="width:55%;background:#257de0"></div></div><div><b style="font-weight:500">2.2 s</b></div></div>
<div class="cmp" style="margin-top:6px"><div>Slowest 1 in 20 · before</div><div><div class="t" style="width:100%;background:var(--border-strong)"></div></div><div class="sub">6.1 s</div></div>
<div class="cmp"><div>Slowest 1 in 20 · after</div><div><div class="t" style="width:62%;background:#257de0"></div></div><div><b style="font-weight:500">3.8 s</b></div></div>
<div class="s f" style="margin-top:8px"><b><i class="ti ti-tool" aria-hidden="true"></i>Result</b><span class="u">35% faster</span> for a typical answer.</div>
<div class="s c"><b><i class="ti ti-search" aria-hidden="true"></i>How it was measured</b>400 answers each side, evenings. Not measured: slow home connections.</div>
</div>

<!-- PF3. A web page's load -->
<div class="cd"><h3>example.com home, on a phone</h3>
<div class="nums"><div><div class="big" style="color:var(--text-warning)">3.1 s</div><div class="sub">main picture shown · target 2.5</div></div><div><div class="big" style="color:var(--text-success)">0.04</div><div class="sub">things jumping · target 0.1</div></div><div><div class="big" style="color:var(--text-success)">120 ms</div><div class="sub">reply to a tap · target 200</div></div></div>
<div class="sb"><i style="width:58%;background:#257de0"></i><i style="width:24%;background:#f47230"></i><i style="width:12%;background:#00b894"></i><i style="width:6%;background:#f2a600"></i></div>
<div class="lg"><span><i style="background:#257de0"></i>Pictures 1.4 MB</span><span><i style="background:#f47230"></i>Scripts 580 KB</span><span><i style="background:#00b894"></i>Fonts 290 KB</span><span><i style="background:#f2a600"></i>Styles 140 KB</span></div>
<div class="s f" style="margin-top:8px"><b><i class="ti ti-tool" aria-hidden="true"></i>Fix first</b>The hero picture is 900 KB: a smaller format brings it <span class="u">under 2.5 s</span>.</div>
</div>
```
