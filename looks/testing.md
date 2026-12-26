# Testing

## Looks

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
  chip (Unit, Integration, By hand); then Not checked (amber): what the plan leaves out or takes as given, such as code
  not seen.

## Styles

Add this line after the `card.css` line. Every class in the samples is in it; write no CSS for them.

```html
<link rel="stylesheet" href="https://cdn.jsdelivr.net/gh/techytalk/simple-output-format@look-1/web/testing.css">
```

## Samples

Names and figures are made up. Copy the classes, change the words.

```html
<!-- T1. Every level in one view -->
<div class="cd"><h3>All tests after the change</h3>
<div><span class="ch ok">4 levels pass</span><span class="ch bd">1 fails</span><span class="ch wn">1 not run</span></div>
<div class="row"><span class="ch ok">Pass</span><div><b style="font-weight:500">Unit</b> · one function at a time</div><span class="r">212 / 212 · 9 s</span></div>
<div class="row"><span class="ch bd">Fail</span><div><b style="font-weight:500">End to end</b> · a browser clicking through</div><span class="r">17 / 18 · 3 min</span></div>
<div class="row" style="border:0"><span class="ch wn">Not run</span><div><b style="font-weight:500">Load</b> · needs staging</div><span class="r">—</span></div>
</div>

<!-- T2. An end-to-end failure, step by step -->
<div class="cd"><h3><span class="id">checkout.spec.ts</span> · "pays with a saved card"</h3>
<div class="row"><span class="ch ok">1</span><div>Opens the cart</div></div>
<div class="row"><span class="ch bd">2</span><div>Clicks "Pay" · <span style="color:var(--text-danger)">button not found after 5 s</span></div></div>
<div class="row" style="border:0"><span class="ch wn">3</span><div class="sub">Sees "Order placed" · not reached</div></div>
<div class="s c"><b><i class="ti ti-search" aria-hidden="true"></i>Cause</b>The label changed to <span class="u">"Pay now"</span>.</div>
</div>

<!-- T3. Coverage -->
<div class="cd"><h3>How much of the code the tests run</h3>
<div class="nums"><div><div class="big">78% → <span style="color:var(--text-success)">84%</span></div><div class="sub">lines covered</div></div><div><div class="big" style="color:var(--text-danger)">2</div><div class="sub">files under 50%</div></div></div>
<div class="row"><div class="m" style="min-width:150px">cart/total.ts</div><div style="flex:1"><div class="bar"><i style="width:96%"></i></div></div><span class="r">96%</span></div>
<div class="row" style="border:0"><div class="m" style="min-width:150px">billing/refund.ts</div><div style="flex:1"><div class="bar"><i style="width:34%;background:var(--text-danger)"></i></div></div><span class="r" style="color:var(--text-danger)">34%</span></div>
<div class="s p"><b><i class="ti ti-alert-triangle" aria-hidden="true"></i>Not tested at all</b><span class="id">refund.ts:40–88</span>: <span class="u">the partial refund path</span>.</div>
</div>

<!-- T4. Load and speed -->
<div class="cd"><h3>Load test: 500 users for 5 minutes</h3>
<div class="nums"><div><div class="big">180 ms</div><div class="sub">typical (p50)</div></div><div><div class="big" style="color:var(--text-warning)">920 ms</div><div class="sub">slowest 5% (p95) · limit 800</div></div><div><div class="big">0.2%</div><div class="sub">errors</div></div></div>
<div class="s c"><b><i class="ti ti-search" aria-hidden="true"></i>Found</b><span class="id">GET /v1/orders</span> is the slow one: <span class="u">1.8 s at p95</span>.</div>
</div>

<!-- T5. Security scan -->
<div class="cd"><h3>Security scan of the packages</h3>
<div><span class="ch bd">1 high</span><span class="ch wn">2 medium</span><span class="ch ok">0 in our own code</span></div>
<div class="s p"><b><i class="ti ti-alert-triangle" aria-hidden="true"></i>High · <span class="id">lodash 4.17.20</span></b>Crafted input can change object behaviour. <span class="u">Fix: 4.17.21</span>.</div>
<div class="s c"><b><i class="ti ti-search" aria-hidden="true"></i>Medium · 2 packages</b>Only used by the build.</div>
</div>

<!-- T6. A test plan -->
<div class="cd"><h3>Test plan: sign in with a one-time code</h3>
<table><tr><th>#</th><th>Do this</th><th>Should see</th><th>Level</th></tr>
<tr><td>1</td><td>Right code within 5 minutes</td><td>Signed in</td><td><span class="ch ok" style="margin:0">Unit</span></td></tr>
<tr><td>2</td><td>Code after 5 minutes</td><td>"Code expired"</td><td><span class="ch bl" style="margin:0">Integration</span></td></tr>
<tr><td>3</td><td>Paste the code on a phone</td><td>All six boxes fill</td><td><span class="ch wn" style="margin:0">By hand</span></td></tr></table>
<div class="s c" style="margin-top:10px"><b><i class="ti ti-search" aria-hidden="true"></i>Not checked</b>The plan is written <span class="u">without seeing the code</span>. Texts that arrive late are not covered.</div>
</div>
```
