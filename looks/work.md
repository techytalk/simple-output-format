# Legal, HR, support and operations

- Legal: always a "Not a lawyer's advice" chip, amber.
- HR: evidence only; the choice stays with the person.
- Support: nothing is sent without their yes.

## Looks

- **LG1. A contract read through:** the title counts what to push back on; chips (high, medium, clauses fine); one
  section per clause: High (red) or Medium (amber) with the clause number and name, the words quoted (`.q`) when they
  matter, and what to ask for.
- **LG2. The terms that matter, and the dates:** a table: What, Term, Clause; then one row per date with the date as
  the chip (red for a deadline, amber for a change) and what happens then.
- **HR1. Candidates against what the job needs:** a table of needs by candidates, each cell a small coloured answer
  (Yes green, partly amber, No red, a score); From the evidence (green); Not judged here (amber): what the table
  cannot show, and that the decision is theirs. Never a ranking or a "hire X".
- **HR2. A new joiner's first weeks:** chips (ready, late); one row per item or week with a Done / Late / Week n chip,
  what happens, and the owner or due date on the right.
- **CS1. One customer's problem, with the reply:** the title is the ticket in their words; chips (how long waiting,
  cause found or not); Their problem (red); Cause (amber); Reply to send (blue): the reply in a message box (`.msg`),
  with Send and Make it shorter buttons. The reply also goes under the card as plain text to copy. Nothing is sent
  without their yes.
- **CS2. The queue:** big numbers (open, waiting over a day in red, typical first reply, rating); one row per ticket
  waiting too long with the hours as a red chip, the problem, and the topic on the right; a last row "By topic".
- **OP1. A procedure:** chips (how long, who may do it, "Cannot be undone" in red when so); one numbered row per
  step, what to do on the left and what they should see or the exception on the right; the step that cannot be undone
  has a red number.
- **OP2. An incident:** chips (Fixed or Going on, how long, who was affected); a timeline (`.tl`): time then what
  happened, the start with a red dot and the fix with a green one; Cause (amber); "So it does not happen again"
  (green), each action with its owner.
- **OP3. Who is on, and where the gaps are:** a table of shifts by days, each cell the person's name on green or a
  dash on red; Gaps (red).

## CSS to add after the core CSS

```css
td code,.m{font-family:var(--font-mono);font-size:12.5px}
.q{border-left:2px solid var(--border);padding-left:9px;color:var(--text-secondary);font-style:italic;margin:3px 0}
td.n,th.n{text-align:right;font-variant-numeric:tabular-nums}
.hm td.n,.hm th.n{text-align:center}
.hm td.n span{display:inline-block;min-width:34px;border-radius:4px;padding:2px 5px;font-size:12px}
.row .r{margin-left:auto;flex:none;font-size:12.5px;color:var(--text-secondary)}
.msg{background:var(--surface-1);border:0.5px solid var(--border);border-radius:var(--radius);padding:10px 13px;font-size:14px;line-height:1.7}
th.x{color:var(--text-warning)}
.tl{position:relative;padding-left:18px;border-left:1.5px solid var(--border);margin-left:6px}
.tl div{position:relative;font-size:14px;line-height:1.6;padding:4px 0}
.tl div:before{content:"";position:absolute;left:-23px;top:11px;width:8px;height:8px;border-radius:4px;background:var(--text-secondary)}
.tl div.x:before{background:var(--text-danger)}
.tl div.y:before{background:var(--text-success)}
.tl small{color:var(--text-secondary);font-variant-numeric:tabular-nums;margin-right:8px}
```

## Samples

Names and figures are made up. Copy the classes, change the words.

```html
<!-- LG1. A contract read through -->
<div class="cd"><h3>Vendor agreement: 1 to push back on, 1 to ask about</h3>
<div><span class="ch bd">1 high</span><span class="ch wn">1 medium</span><span class="ch ok">11 clauses fine</span><span class="ch wn">Not a lawyer's advice</span></div>
<div class="s p"><b><i class="ti ti-alert-triangle" aria-hidden="true"></i>High · clause 9.2, liability</b><div class="q">"Vendor's total liability shall not exceed the fees paid in the preceding one month."</div>One month's fees is <span class="u">very low</span>. Ask for 12 months.</div>
<div class="s c"><b><i class="ti ti-search" aria-hidden="true"></i>Medium · clause 6, data</b>Does not say where the data is stored. Ask.</div>
</div>

<!-- LG2. The terms that matter, and the dates -->
<div class="cd"><h3>The agreement in one view</h3>
<div><span class="ch wn">Not a lawyer's advice</span></div>
<table><tr><th>What</th><th>Term</th><th>Clause</th></tr>
<tr><td>You pay</td><td>₹45,000 a month, 30 days after invoice</td><td>4.1</td></tr>
<tr><td>To leave early</td><td>60 days' notice</td><td>13</td></tr></table>
<div class="row" style="margin-top:6px"><span class="ch bd">3 Oct 2027</span><div>Last day to cancel before it renews</div></div>
<div class="row" style="border:0"><span class="ch wn">1 Jul 2027</span><div>Early exit becomes free</div></div>
</div>

<!-- HR1. Candidates against what the job needs -->
<div class="cd"><h3>Backend engineer: three candidates</h3>
<table class="hm"><tr><th>Needs</th><th class="n">Asha</th><th class="n">Rohan</th><th class="n">Meera</th></tr>
<tr><td>TypeScript, 3+ years</td><td class="n"><span class="ok">Yes</span></td><td class="n"><span class="ok">Yes</span></td><td class="n"><span class="wn">2 yrs</span></td></tr>
<tr><td>Postgres at scale</td><td class="n"><span class="ok">Yes</span></td><td class="n"><span class="bd">No</span></td><td class="n"><span class="ok">Yes</span></td></tr></table>
<div class="s f" style="margin-top:10px"><b><i class="ti ti-tool" aria-hidden="true"></i>From the evidence</b>Asha meets <span class="u">every need</span>.</div>
<div class="s c"><b><i class="ti ti-search" aria-hidden="true"></i>Not judged here</b>Only what the CVs and the task show. The choice is yours after the interviews.</div>
</div>

<!-- HR2. A new joiner's first weeks -->
<div class="cd"><h3>Onboarding: Asha, starts 6 Jan</h3>
<div><span class="ch ok">4 of 9 ready</span><span class="ch bd">1 late</span></div>
<div class="row"><span class="ch ok">Done</span><div>Offer letter signed, laptop ordered</div><span class="r">before day 1</span></div>
<div class="row"><span class="ch bd">Late</span><div>Email and GitHub accounts · owner: Ravi</div><span class="r">due 2 Jan</span></div>
<div class="row" style="border:0"><span class="ch wn">Week 1</span><div>Set up, first small fix</div><span class="r">buddy: Meera</span></div>
</div>

<!-- CS1. One customer's problem, with the reply -->
<div class="cd"><h3>Ticket: "The app doesn't hear my son"</h3>
<div><span class="ch wn">Waiting 3 hours</span><span class="ch ok">Cause found</span><span class="ch bl">1 decision</span></div>
<div class="s p"><b><i class="ti ti-alert-triangle" aria-hidden="true"></i>Their problem</b>Mac app: the mic icon is <span class="u">greyed out</span>.</div>
<div class="s c"><b><i class="ti ti-search" aria-hidden="true"></i>Cause</b>Microphone permission was switched off after a macOS update.</div>
<div class="s d"><b><i class="ti ti-help-circle" aria-hidden="true"></i>Reply to send</b>
<div class="msg">Hello Mrs Rao, sorry for the trouble. Please open System Settings, Privacy and Security, Microphone, and switch the app on, then reopen the app.</div>
<button class="bt" onclick="sendPrompt('Send this reply')">Send this reply ↗</button><button class="bt" onclick="sendPrompt('Make the reply shorter')">Make it shorter ↗</button></div>
</div>

<!-- CS2. The queue -->
<div class="cd"><h3>Support today</h3>
<div class="nums"><div><div class="big">14</div><div class="sub">open</div></div><div><div class="big" style="color:var(--text-danger)">3</div><div class="sub">waiting over a day</div></div><div><div class="big">2 h 10 m</div><div class="sub">typical first reply</div></div></div>
<div class="row"><span class="ch bd">26 h</span><div>Payment taken twice · Mr Shah</div><span class="r">billing</span></div>
<div class="row" style="border:0"><span class="ch wn">By topic</span><div>Microphone 5 · billing 4 · sign-in 3 · other 2</div></div>
</div>

<!-- OP1. A procedure -->
<div class="cd"><h3>Procedure: refund a payment</h3>
<div><span class="ch ok">About 5 minutes</span><span class="ch ok">Who: support or admin</span><span class="ch bd">Cannot be undone</span></div>
<div class="row"><span class="ch bl">1</span><div>Find the customer in the admin page and open Billing</div><span class="r">see: the payment row</span></div>
<div class="row"><span class="ch bd">2</span><div>Press Refund and type the reason</div><span class="r">cannot be undone</span></div>
<div class="row" style="border:0"><span class="ch bl">3</span><div>Tell the customer: 5–7 working days</div><span class="r">use the saved reply</span></div>
</div>

<!-- OP2. An incident -->
<div class="cd"><h3>Incident: voice answers silent for 22 minutes, 17 Dec</h3>
<div><span class="ch ok">Fixed</span><span class="ch bd">22 minutes</span><span class="ch bd">About 60 users affected</span></div>
<div class="tl">
<div class="x"><small>18:04</small>Voice requests start failing</div>
<div><small>18:15</small>Cause found: the voice key had expired</div>
<div class="y"><small>18:26</small>New key deployed, voice back</div>
</div>
<div class="s c"><b><i class="ti ti-search" aria-hidden="true"></i>Cause</b>The key had <span class="u">an expiry date nobody tracked</span>.</div>
<div class="s f"><b><i class="ti ti-tool" aria-hidden="true"></i>So it does not happen again</b><ul><li>Alert 14 days before any key expires · owner: you</li></ul></div>
</div>

<!-- OP3. Who is on, and where the gaps are -->
<div class="cd"><h3>Support cover, this week</h3>
<table class="hm"><tr><th></th><th class="n">Mon</th><th class="n">Tue</th><th class="n">Wed</th><th class="n">Thu</th></tr>
<tr><td>Morning</td><td class="n"><span class="ok">Ravi</span></td><td class="n"><span class="ok">Ravi</span></td><td class="n"><span class="ok">Meera</span></td><td class="n"><span class="ok">Meera</span></td></tr>
<tr><td>Evening</td><td class="n"><span class="ok">Meera</span></td><td class="n"><span class="ok">Meera</span></td><td class="n"><span class="ok">Ravi</span></td><td class="n"><span class="bd">—</span></td></tr></table>
<div class="s p" style="margin-top:10px"><b><i class="ti ti-alert-triangle" aria-hidden="true"></i>Gaps</b><span class="u">Thursday evening</span>.</div>
</div>
```
