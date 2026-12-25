# Pull requests and release notes

## Looks

- **PR1. The summary:** chips (tests, migrations, app change or not, lines and files); What it does (green); Why
  (amber); the files (`.fl`: path in mono, new / changed chip, +added in green, −removed in red), the main ones only;
  "Look closely at" (blue): where a reviewer should spend their time; Not checked (red).
- **PR2. Ready to merge?:** the verdict as a big word (green "Ready", amber "Not yet · n left", red "No"); rows Done
  (green), Waiting (red, with whose it is on the right), After merge (amber: what does and does not happen).
- **RN1. For the people who use it:** chips (platforms, how it arrives); New (green, `ti-sparkles`), Better (blue,
  `ti-arrow-up-circle`), Fixed (amber, `ti-tool`); their words, no code names, no PR numbers.
- **RN2. For the team:** a table: Version and builds, From (commit, PRs), Server (API version, migrations), To go
  back; "Known, shipped anyway" (red); "Checked after release" (green).

## CSS to add after the core CSS

```css
.fl{display:flex;gap:10px;align-items:center;padding:6px 0;border-bottom:0.5px solid var(--border);font-size:13px}
.fl code{flex:1;min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
td code,.m{font-family:var(--font-mono);font-size:12.5px}
th.a{color:var(--text-success)}
.fl .a{color:var(--text-success);font-variant-numeric:tabular-nums}
.fl .m{color:var(--text-danger);font-variant-numeric:tabular-nums}
.row .r{margin-left:auto;flex:none;font-size:12.5px;color:var(--text-secondary)}
.rn{font-size:14px;line-height:1.8;margin:2px 0;padding-left:20px}
```

## Samples

Names and figures are made up. Copy the classes, change the words.

```html
<!-- PR1. The summary -->
<div class="cd"><h3>PR: short links for marketing posts</h3>
<div><span class="ch ok">Tests pass · 2,104</span><span class="ch wn">1 migration</span><span class="ch ok">No app change</span><span class="ch bl">+412 −38 · 9 files</span></div>
<div class="s f"><b><i class="ti ti-tool" aria-hidden="true"></i>What it does</b>The team can make short links in the admin page; each click <span class="u">redirects only to our own pages</span>.</div>
<div class="s c"><b><i class="ti ti-search" aria-hidden="true"></i>Why</b>Nobody knew which post brought signups.</div>
<div class="fl"><code>server/src/links/redirect.ts</code><span class="ch ok" style="margin:0">new</span><span class="a">+140</span></div>
<div class="fl" style="border:0"><code>admin/src/links.ts</code><span class="ch wn" style="margin:0">changed</span><span class="a">+96</span><span class="m">−12</span></div>
<div class="s d"><b><i class="ti ti-help-circle" aria-hidden="true"></i>Look closely at</b><ul><li>The allowed-targets check in <code>redirect.ts</code></li></ul></div>
<div class="s p"><b><i class="ti ti-alert-triangle" aria-hidden="true"></i>Not checked</b>Clicks from a real phone.</div>
</div>

<!-- PR2. Ready to merge? -->
<div class="cd"><h3>PR 42: can it merge?</h3>
<div class="big" style="color:var(--text-warning)">Not yet · 1 thing left</div>
<div class="row"><span class="ch ok">Done</span><div>Type check and 2,104 tests pass here</div></div>
<div class="row"><span class="ch bd">Waiting</span><div>CI has not run</div><span class="r">yours</span></div>
<div class="row" style="border:0"><span class="ch wn">After merge</span><div>Nothing deploys; production on your word</div></div>
</div>

<!-- RN1. Release note for the people who use it -->
<div class="cd"><h3>Acme Notes 2.8</h3>
<div><span class="ch ok">Mac and Windows</span><span class="ch ok">Updates by itself</span></div>
<div class="s f"><b><i class="ti ti-sparkles" aria-hidden="true"></i>New</b><ul class="rn"><li>The assistant now <span class="u">explains first</span>, then asks</li></ul></div>
<div class="s d"><b><i class="ti ti-arrow-up-circle" aria-hidden="true"></i>Better</b><ul class="rn"><li>She hears short answers more reliably</li></ul></div>
<div class="s c"><b><i class="ti ti-tool" aria-hidden="true"></i>Fixed</b><ul class="rn"><li>The coins sometimes showed yesterday's number</li></ul></div>
</div>

<!-- RN2. Release note for the team -->
<div class="cd"><h3>Release 2.8: what went out</h3>
<table><tr><td>Version</td><td>2.8 · build 85</td></tr>
<tr><td>From</td><td>main <code>a1b2c3d4</code> · PRs 38, 40, 41</td></tr>
<tr><td>Server</td><td>API <code>e5f6a7b8</code> · migration 12 run</td></tr>
<tr><td>To go back</td><td>API <code>c9d0e1f2</code></td></tr></table>
<div class="s p" style="margin-top:10px"><b><i class="ti ti-alert-triangle" aria-hidden="true"></i>Known, shipped anyway</b>The Open card heading still shows the old words.</div>
<div class="s f"><b><i class="ti ti-list-check" aria-hidden="true"></i>Checked after release</b>Download links, the update feed.</div>
</div>
```
