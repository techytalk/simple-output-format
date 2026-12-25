# Status and everyday answers

The base looks: most answers about work use one of these. The rules for each kind are in `SKILL.md`.

## CSS to add after the core CSS

```css
.ids{display:grid;grid-template-columns:repeat(3,1fr);gap:8px;margin:8px 0}
.ids div{background:var(--surface-1);border:0.5px solid var(--border);border-radius:var(--radius);padding:7px 10px;font-size:12px;color:var(--text-secondary)}
.ids div span{display:block;margin-top:2px;color:var(--text-primary)}
```

## Samples

Names and figures are made up. Copy the classes, change the words.

```html
<!-- 1. Built, not live yet -->
<div><span class="ch ok">Built</span><span class="ch ok">Seen in the browser</span><span class="ch wn">Not committed</span><span class="ch bd">Not live</span><span class="ch bl">1 decision</span></div>
<div class="cd"><h3>Billing page: one compact row per child</h3>
<div class="s f"><b><i class="ti ti-tool" aria-hidden="true"></i>What changed</b>Each child is <span class="u">one row</span>: name, plan, next charge, one button.</div>
<div class="s f"><b><i class="ti ti-list-check" aria-hidden="true"></i>Where to see it</b>Open in the browser pane, with sample children.</div>
<div class="s c"><b><i class="ti ti-search" aria-hidden="true"></i>Not checked</b>A child with a <span class="u">failed payment</span>: no sample data.</div>
<div class="s d"><b><i class="ti ti-help-circle" aria-hidden="true"></i>Decide</b>Commit, merge to main and deploy the website to production?
<button class="bt" onclick="sendPrompt('Merge and deploy')">Merge and deploy ↗</button><button class="bt" onclick="sendPrompt('Change something first: ')">Change something first ↗</button></div>
</div>

<!-- 2. Now live -->
<div class="cd"><h3>Change plan link fix is live</h3>
<div><span class="ch ok">Merged</span><span class="ch ok">Deployed</span><span class="ch ok">Checked live</span><span class="ch wn">1 step is yours</span></div>
<div class="ids"><div>Pull request<span class="id">42</span></div><div>Main<span class="id">e5f6a7b8</span></div><div>Rollback<span class="id">c9d0e1f2</span></div></div>
<div class="s f"><b><i class="ti ti-tool" aria-hidden="true"></i>What is live</b>"Change plan" now opens <span class="u">the parent's Billing page</span>.</div>
<div class="s c"><b><i class="ti ti-search" aria-hidden="true"></i>Your step</b>Hard-refresh the parent page once and try the button.</div>
</div>

<!-- 3. Blocked, needs you -->
<div class="cd"><h3>Lab test cannot start yet</h3>
<div class="s p"><b><i class="ti ti-alert-triangle" aria-hidden="true"></i>Blocked by</b>Staging has <span class="u">no course table</span>.</div>
<div class="s c"><b><i class="ti ti-search" aria-hidden="true"></i>Why I can't do it</b>The staging database address is not on this Mac.</div>
<div class="s d"><b><i class="ti ti-help-circle" aria-hidden="true"></i>What you do</b><ol><li>Open the SQL editor for staging.</li><li>Paste the SQL below and run it.</li><li>Tell me it is done.</li></ol></div>
<div class="s f"><b><i class="ti ti-tool" aria-hidden="true"></i>What I do after</b>Deploy the staging API and test.</div>
</div>

<!-- 4. Yes / no with reasons -->
<div class="cd"><h3>Is every plan on automatic payment from now on?</h3>
<div class="big" style="color:var(--text-success)">Yes, with one gap</div>
<div class="row"><span class="ch ok">Yes</span><div><b style="font-weight:500">Starter</b>: the customer approves the monthly payment.</div></div>
<div class="row" style="border:0"><span class="ch wn">Gap</span><div><b style="font-weight:500">Upgraded without approving</b>: no email reminds them.</div></div>
</div>

<!-- 5. Looked up data -->
<div class="cd"><h3>One user today</h3>
<div style="display:flex;gap:28px;flex-wrap:wrap"><div><div class="big">24</div><div class="sub">questions asked</div></div><div><div class="big">11:44</div><div class="sub">first connected</div></div></div>
<table><tr><th>Time</th><th>Questions</th></tr><tr><td>11:44 – 12:15</td><td>14</td></tr><tr><td>17:03 – 17:09</td><td>9</td></tr></table>
<div class="s c" style="margin-top:10px"><b><i class="ti ti-search" aria-hidden="true"></i>What the data cannot tell</b>Whether he was <span class="u">working on paper</span> in the quiet gaps.</div>
</div>

<!-- 6. Still running -->
<div class="cd" style="padding:12px 16px">
<div><span class="ch wn">Running</span><span class="ch ok">No errors</span><span class="sub">Test suite, main and branch</span></div>
<div style="display:flex;gap:28px;align-items:baseline"><div class="big">146 <span class="sub">of 208</span></div><div class="sub">68% passing so far · about 8 minutes left</div></div>
<div class="bar"><i style="width:70%"></i></div>
</div>

<!-- 8. Results and scores: before → after -->
<div style="display:flex;gap:28px;flex-wrap:wrap"><div><div class="big">21 → <span style="color:var(--text-success)">23</span> <span class="sub">of 30</span></div><div class="sub">runs passing everything</div></div></div>

<!-- 9. A change to wording: today / proposed -->
<div class="g">
<div class="s p"><b><i class="ti ti-alert-triangle" aria-hidden="true"></i>Today</b>The old wording.</div>
<div class="s f"><b><i class="ti ti-tool" aria-hidden="true"></i>Proposed</b>The new wording, <span class="u">what was added</span>.</div>
</div>
```
