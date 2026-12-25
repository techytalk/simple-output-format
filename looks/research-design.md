# Research, UX and UI design

## Looks

- **R1. What the evidence says:** the question as the title; the verdict as big coloured words; chips (Sure: high /
  medium / low, how many sources read, the gap in the evidence); one row per point with an Agreed / Mixed / Unknown
  chip, small source numbers after the claim (`.src`), and "5 of 7 studies" on the right; Sources (amber): numbered,
  each a link.
- **R2. Sources side by side:** a table: Study, Who, Found, How strong (a Strong / Weak chip with the reason).
- **R3. Numbers with how each was got:** the estimate and its likely range as big numbers; one row per input with a
  Fact (green) / Estimate (amber) / Guess (red) chip and where it came from on the right.
- **U1. Review of a screen:** left, a small mock of the screen (`.mock`: grey bars for fields, the button) with
  numbered pins at the places; right, one section per pin: Must fix (red) or Should fix (amber), the finding in a line.
- **U2. A user's flow:** a row of boxes joined by arrows, each with the share of people who reach it; the biggest drop
  on a red tint, the goal on green; Where it breaks (red).
- **U3. Colours, type and a component:** colour swatches with name and hex in mono; the component drawn in its real
  colours in each state; one row per check with a Pass / Fail chip (contrast, size).

## CSS to add after the core CSS

```css
.row .r{margin-left:auto;flex:none;font-size:12.5px;color:var(--text-secondary)}
td code,.m{font-family:var(--font-mono);font-size:12.5px}
.src{font-size:11px;vertical-align:super;color:var(--text-accent);font-weight:500}
th.a{color:var(--text-success)}
.mock{position:relative;border:0.5px solid var(--border);border-radius:10px;background:var(--surface-1);padding:12px;max-width:300px}
.mock .bar{height:10px;border-radius:5px;background:var(--border);margin:6px 0}
.mock .btn{border-radius:6px;padding:7px;text-align:center;font-size:12.5px;margin-top:8px}
.pin{display:inline-flex;align-items:center;justify-content:center;width:18px;height:18px;border-radius:9px;font-size:11px;font-weight:500;background:var(--text-danger);color:var(--surface-1)}
.pin.a{background:var(--text-warning)}
.mock .pin{position:absolute;right:-9px}
.flow{display:flex;gap:6px;flex-wrap:wrap;align-items:stretch;font-size:13px}
.bx{border:0.5px solid var(--border);border-radius:var(--radius);padding:8px 10px;background:var(--surface-1);min-width:92px}
.bx small{display:block;color:var(--text-secondary);font-size:11.5px;margin-top:2px}
.ar{align-self:center;color:var(--text-secondary);font-size:12px;text-align:center}
.ar small{display:block;font-size:11px}
.sw{display:flex;gap:8px;flex-wrap:wrap}
.sw div{font-size:11.5px;color:var(--text-secondary);text-align:center}
.sw i{display:block;width:54px;height:34px;border-radius:6px;margin-bottom:3px;border:0.5px solid var(--border)}
```

## Samples

Names and figures are made up. Copy the classes, change the words.

```html
<!-- R1. What the evidence says -->
<div class="cd"><h3>Does spaced practice beat cramming for school maths?</h3>
<div class="big" style="color:var(--text-success)">Yes, clearly</div>
<div><span class="ch ok">Sure: high</span><span class="ch ok">7 studies read</span><span class="ch wn">Few on ages 10–12</span></div>
<div class="row"><span class="ch ok">Agreed</span><div>Spread practice gives better recall weeks later<span class="src">1,2,4</span></div><span class="r">5 of 7 studies</span></div>
<div class="row"><span class="ch wn">Mixed</span><div>How long the gap should be<span class="src">3,5</span></div><span class="r">2 disagree</span></div>
<div class="row" style="border:0"><span class="ch bd">Unknown</span><div>Whether it holds for word problems</div><span class="r">no study</span></div>
<div class="s c"><b><i class="ti ti-search" aria-hidden="true"></i>Sources</b><span class="src">1</span> <a href="#">Author, journal, 2019</a> (review of 29 trials) · <span class="src">2</span> <a href="#">Author, 2021</a> (1,200 pupils)</div>
</div>

<!-- R2. Sources side by side -->
<div class="cd"><h3>The seven studies</h3>
<table><tr><th>Study</th><th>Who</th><th>Found</th><th>How strong</th></tr>
<tr><td>Review, 2019</td><td>29 trials</td><td>Spacing better, medium effect</td><td><span class="ch ok" style="margin:0">Strong</span></td></tr>
<tr><td>Small study, 2016</td><td>48 pupils</td><td>No difference</td><td><span class="ch wn" style="margin:0">Weak: small</span></td></tr></table>
</div>

<!-- R3. Numbers with how each was got -->
<div class="cd"><h3>How many families could pay for a home tutor app?</h3>
<div style="display:flex;gap:26px;flex-wrap:wrap;margin-bottom:6px"><div><div class="big">≈ 9 million</div><div class="sub">families, my estimate</div></div><div><div class="big">6–14 million</div><div class="sub">likely range</div></div></div>
<div class="row"><span class="ch ok">Fact</span><div>Children in classes 5–10 in private schools<span class="src">1</span></div><span class="r">a published count</span></div>
<div class="row"><span class="ch wn">Estimate</span><div>Share with a laptop at home</div><span class="r">from a survey</span></div>
<div class="row" style="border:0"><span class="ch bd">Guess</span><div>Share who would pay</div><span class="r">my assumption: 15%</span></div>
</div>

<!-- U1. Review of a screen, findings pinned to it -->
<div class="cd"><h3>Signup screen: 3 findings</h3>
<div class="g">
<div class="mock"><div class="sub">Create account</div><div class="bar"></div><div class="bar"></div><span class="pin" style="top:54px">1</span><div class="bar"></div><div class="bar" style="width:60%"></div><span class="pin a" style="top:98px">2</span><div class="btn" style="background:var(--border);color:var(--text-secondary)">Continue</div><span class="pin" style="top:136px">3</span></div>
<div>
<div class="s p"><b><span class="pin">1</span>Must fix</b>The password rules appear <span class="u">only after an error</span>.</div>
<div class="s c"><b><span class="pin a">2</span>Should fix</b>Seven fields on one screen.</div>
<div class="s p"><b><span class="pin">3</span>Must fix</b>The button looks <span class="u">switched off</span>.</div>
</div></div>
</div>

<!-- U2. A user's flow, with where people leave -->
<div class="cd"><h3>From the ad to the first lesson</h3>
<div class="flow">
<div class="bx">Ad<small>100%</small></div><div class="ar">→</div>
<div class="bx">Signup page<small>41% arrive</small></div><div class="ar">→</div>
<div class="bx" style="background:var(--bg-danger)">Phone code<small style="color:var(--text-danger)">19% · biggest drop</small></div><div class="ar">→</div>
<div class="bx" style="background:var(--bg-success)">First lesson<small style="color:var(--text-success)">11%</small></div>
</div>
<div class="s p" style="margin-top:10px"><b><i class="ti ti-alert-triangle" aria-hidden="true"></i>Where it breaks</b>Half of those who reach signup <span class="u">leave at the phone code</span>.</div>
</div>

<!-- U3. Colours, type and a component (real colours here are the thing being shown, so hex is right) -->
<div class="cd"><h3>Proposed look for the buttons</h3>
<div class="sw"><div><i style="background:#1D6FE0"></i>Primary<br><span class="m">#1D6FE0</span></div><div><i style="background:#E8F1FD"></i>Soft<br><span class="m">#E8F1FD</span></div></div>
<div style="display:flex;gap:10px;flex-wrap:wrap;margin:12px 0 4px;align-items:center">
<span style="background:#1D6FE0;color:#fff;border-radius:8px;padding:8px 16px;font-size:14px">Continue</span>
<span style="background:#1D6FE0;color:#fff;border-radius:8px;padding:8px 16px;font-size:14px;opacity:.45">Switched off</span></div>
<div class="row"><span class="ch ok">Pass</span><div>White on Primary: contrast 4.9</div></div>
<div class="row" style="border:0"><span class="ch bd">Fail</span><div>The switched-off button: contrast 2.1, too faint</div></div>
</div>
```
