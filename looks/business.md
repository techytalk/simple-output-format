# Product, marketing, sales and finance

A dashboard with real charts is in `dashboards.md`.

## Looks

- **P1. What to build, in order:** three columns (`.col`): Now (green heading, with the period), Next (accent), Later
  (grey); one small item box per thing (`.it`) with the reason in a small line.
- **P2. Which to pick first:** a table: #, Request, Value (a green bar), Effort (an amber bar), Verdict chip (Do first,
  Do, Not now).
- **P3. Where a project stands:** chips (On track / At risk / Late, the due date, tasks done, blockers); a small
  timeline grid (`.gt`): one row per piece of work with its owner, a bar across the weeks, green done, amber going,
  red blocked; Blocker (red).
- **P4. One feature written up:** Who and why (blue); Done when (green, a short list that can be checked); Not
  included (amber).
- **M1. How a campaign did:** big numbers (cost per result, spent, results); a funnel of bars (`.fn`), each narrower,
  with the count and percent inside, the biggest drop in red, the goal in green.
- **M2. Versions side by side:** two boxes: the winner green ("A · winner"), the other amber, each with the words in
  quotes and its numbers in a small line; Why A won (green).
- **M3. The pipeline:** a column per stage with its count in the heading, an item box per deal with its value or next
  step, a stuck one marked in red; Do next (amber).
- **F1. Plan against actual:** a table (tabular): Line, Plan, Actual, Difference, numbers right-aligned, over in red
  and under or better in green, the bottom line in weight 500; Watch (red).
- **F2. Money in and out for one unit:** a waterfall of bars (`.wf`): price in green, each cost in red with its minus
  amount, what is left in the accent colour; In one line (green) with the percent left.
- **F3. What happens if:** three boxes side by side: Bad (red), Likely (amber), Good (green), each a big number and a
  small line with what it assumes.

## CSS to add after the core CSS

```css
td code,.m{font-family:var(--font-mono);font-size:12.5px}
.g3{display:grid;grid-template-columns:repeat(3,1fr);gap:8px}
.col{background:var(--surface-1);border:0.5px solid var(--border);border-radius:var(--radius);padding:8px 10px}
.col>b{display:block;font-size:12px;font-weight:500;margin-bottom:6px}
.it{font-size:13px;padding:5px 8px;border-radius:6px;background:var(--surface-2);border:0.5px solid var(--border);margin:5px 0}
.it small{display:block;color:var(--text-secondary);font-size:11.5px}
.vr{height:8px;border-radius:4px;display:inline-block;vertical-align:middle}
th.b{color:var(--text-accent)}
.gt{display:grid;grid-template-columns:130px repeat(6,1fr);gap:3px;font-size:12px;align-items:center}
.gt .h{color:var(--text-secondary);text-align:center}
.gt .b{height:16px;border-radius:4px}
.fn{display:flex;align-items:center;gap:10px;margin:4px 0;font-size:13px}
.fn .w{flex:none;min-width:max-content;height:26px;border-radius:5px;background:var(--bg-accent);display:flex;align-items:center;padding:0 9px;color:var(--text-accent);font-weight:500;white-space:nowrap}
td.n,th.n{text-align:right;font-variant-numeric:tabular-nums}
.wf{display:flex;align-items:flex-end;gap:8px;height:120px;margin:8px 0 4px}
.wf div{flex:1;text-align:center;font-size:11.5px;color:var(--text-secondary);display:flex;flex-direction:column;justify-content:flex-end;height:100%}
.wf i{display:block;border-radius:4px 4px 0 0;margin-bottom:3px}
.wf b{font-weight:500;font-size:12.5px;color:var(--text-primary)}
@media(max-width:560px){.g3{grid-template-columns:1fr}}
```

## Samples

Names and figures are made up. Copy the classes, change the words.

```html
<!-- P1. What to build, in order -->
<div class="cd"><h3>Roadmap for the kids' page</h3>
<div class="g3">
<div class="col"><b style="color:var(--text-success)">Now · this month</b><div class="it">Revision sheets<small>most asked by parents</small></div></div>
<div class="col"><b style="color:var(--text-accent)">Next · 1–2 months</b><div class="it">Streak and goals</div></div>
<div class="col"><b style="color:var(--text-secondary)">Later · not planned</b><div class="it">Friends' leaderboard<small>needs a privacy decision</small></div></div>
</div></div>

<!-- P2. Which to pick first -->
<div class="cd"><h3>Five requests, ranked</h3>
<table><tr><th>#</th><th>Request</th><th>Value</th><th>Effort</th><th>Verdict</th></tr>
<tr><td>1</td><td>Email the install link</td><td><span class="vr" style="width:60px;background:var(--text-success)"></span></td><td><span class="vr" style="width:14px;background:var(--text-warning)"></span></td><td><span class="ch ok" style="margin:0">Do first</span></td></tr>
<tr><td>3</td><td>Dark mode</td><td><span class="vr" style="width:16px;background:var(--text-success)"></span></td><td><span class="vr" style="width:44px;background:var(--text-warning)"></span></td><td><span class="ch bd" style="margin:0">Not now</span></td></tr></table>
</div>

<!-- P3. Where a project stands -->
<div class="cd"><h3>Windows release 0.3</h3>
<div><span class="ch wn">At risk</span><span class="ch ok">Due 12 Jan</span><span class="ch ok">6 of 9 tasks done</span><span class="ch bd">1 blocker</span></div>
<div class="gt">
<div></div><div class="h">W1</div><div class="h">W2</div><div class="h">W3</div><div class="h">W4</div><div class="h">W5</div><div class="h">W6</div>
<div>Build · Ravi</div><div class="b" style="grid-column:2/5;background:var(--text-success)"></div><div style="grid-column:5/8"></div>
<div>Testing · Meera</div><div style="grid-column:2/4"></div><div class="b" style="grid-column:4/7;background:var(--text-warning)"></div><div></div>
<div>Signing · you</div><div style="grid-column:2/6"></div><div class="b" style="grid-column:6/8;background:var(--text-danger)"></div>
</div>
<div class="s p" style="margin-top:10px"><b><i class="ti ti-alert-triangle" aria-hidden="true"></i>Blocker</b>The signing certificate <span class="u">expires on 5 Jan</span>.</div>
</div>

<!-- P4. One feature written up -->
<div class="cd"><h3>Feature: email the install link</h3>
<div class="s d"><b><i class="ti ti-help-circle" aria-hidden="true"></i>Who and why</b>A parent who signs up on a phone needs the link <span class="u">on their laptop</span>.</div>
<div class="s f"><b><i class="ti ti-list-check" aria-hidden="true"></i>Done when</b><ul><li>An email arrives within a minute</li><li>Asking twice sends one email</li></ul></div>
<div class="s c"><b><i class="ti ti-search" aria-hidden="true"></i>Not included</b>SMS, WhatsApp.</div>
</div>

<!-- M1. How a campaign did (D6, an email send, uses the same funnel then Good / Weak rows) -->
<div class="cd"><h3>Parents ad, 1–14 Dec</h3>
<div class="nums"><div><div class="big">₹412</div><div class="sub">cost per signup</div></div><div><div class="big">92</div><div class="sub">signups</div></div></div>
<div class="fn"><div class="w" style="width:100%">Saw the ad · 184,000</div></div>
<div class="fn"><div class="w" style="width:46%">Clicked · 3,100 (1.7%)</div></div>
<div class="fn"><div class="w" style="width:22%;background:var(--bg-danger);color:var(--text-danger)">Started signup · 240</div><span class="sub">biggest drop</span></div>
<div class="fn"><div class="w" style="width:16%;background:var(--bg-success);color:var(--text-success)">Finished · 92</div></div>
</div>

<!-- M2. Versions side by side -->
<div class="cd"><h3>Two headlines tested</h3>
<div class="g">
<div class="s f"><b><i class="ti ti-tool" aria-hidden="true"></i>A · winner</b>"Homework help that explains, not just answers"<div class="sub">Clicks 2.3% · ₹340 a signup</div></div>
<div class="s c"><b><i class="ti ti-search" aria-hidden="true"></i>B</b>"An AI tutor for every subject"<div class="sub">Clicks 1.1% · ₹610 a signup</div></div>
</div>
<div class="s f"><b><i class="ti ti-list-check" aria-hidden="true"></i>Why A won</b>It names <span class="u">the parent's worry</span>.</div>
</div>

<!-- M3. The pipeline -->
<div class="cd"><h3>Schools pipeline, December</h3>
<div class="g3" style="grid-template-columns:repeat(4,1fr)">
<div class="col"><b>Contacted · 18</b><div class="it">Green Valley<small>call on Monday</small></div></div>
<div class="col"><b>Demo done · 6</b><div class="it">St. Mary's<small>₹4.2 lakh</small></div></div>
<div class="col"><b style="color:var(--text-warning)">Waiting on them · 3</b><div class="it">Oakridge<small style="color:var(--text-danger)">quiet 12 days</small></div></div>
<div class="col"><b style="color:var(--text-success)">Won · 2</b><div class="it">DPS East<small>₹6 lakh</small></div></div>
</div>
<div class="s c"><b><i class="ti ti-search" aria-hidden="true"></i>Do next</b>Oakridge: <span class="u">one follow-up today</span>.</div>
</div>

<!-- F1. Plan against actual -->
<div class="cd"><h3>November: budget and what was spent</h3>
<table><tr><th>Line</th><th class="n">Plan</th><th class="n">Actual</th><th class="n">Difference</th></tr>
<tr><td>Income</td><td class="n">₹4,00,000</td><td class="n">₹4,36,000</td><td class="n" style="color:var(--text-success)">+₹36,000</td></tr>
<tr><td>AI models</td><td class="n">₹90,000</td><td class="n">₹1,28,000</td><td class="n" style="color:var(--text-danger)">+₹38,000 over</td></tr>
<tr><td style="font-weight:500">Left over</td><td class="n">₹2,50,000</td><td class="n" style="font-weight:500">₹2,56,000</td><td class="n" style="color:var(--text-success)">+₹6,000</td></tr></table>
<div class="s p" style="margin-top:10px"><b><i class="ti ti-alert-triangle" aria-hidden="true"></i>Watch</b>AI models are <span class="u">42% over plan</span>.</div>
</div>

<!-- F2. Money in and out for one unit -->
<div class="cd"><h3>One Starter family, one month</h3>
<div class="wf">
<div><i style="height:100%;background:var(--text-success)"></i><b>₹967</b>Price</div>
<div><i style="height:38%;background:var(--text-danger)"></i><b>−₹370</b>AI models</div>
<div><i style="height:9%;background:var(--text-danger)"></i><b>−₹85</b>Voice</div>
<div><i style="height:49%;background:var(--text-accent)"></i><b>₹472</b>Left</div>
</div>
<div class="s f"><b><i class="ti ti-tool" aria-hidden="true"></i>In one line</b><span class="u">49% is left</span> after the costs of serving the family.</div>
</div>

<!-- F3. What happens if -->
<div class="cd"><h3>How long the money lasts</h3>
<div class="g3">
<div class="s p"><b><i class="ti ti-alert-triangle" aria-hidden="true"></i>Bad</b><div class="big">7 months</div><div class="sub">no growth, costs as now</div></div>
<div class="s c"><b><i class="ti ti-search" aria-hidden="true"></i>Likely</b><div class="big">11 months</div><div class="sub">+15 families a month</div></div>
<div class="s f"><b><i class="ti ti-tool" aria-hidden="true"></i>Good</b><div class="big">No end</div><div class="sub">+40 a month</div></div>
</div></div>
```
