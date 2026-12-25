# Writing, SEO and digital marketing

## Looks

- **W1. An edit, with what changed:** the text in a box (`.txt`) with removed words struck through on red (`del`) and
  added words on green (`ins`); Why (green) with the word count before and after. The clean version to copy goes
  under the card as plain text.
- **W2. Review of a draft:** the title counts strengths and fixes; Keep (green); then one section per fix, Must fix
  (red) or Should fix (amber) with where ("paragraph 2"), the words quoted (`.q`) and what to do.
- **W3. An outline before the piece:** chips (length, reader, tone); one numbered row per part: its name in weight
  500, what it says, and its word count on the right.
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

## CSS to add after the core CSS

```css
td code,.m{font-family:var(--font-mono);font-size:12.5px}
.txt{background:var(--surface-1);border:0.5px solid var(--border);border-radius:var(--radius);padding:10px 13px;font-size:14px;line-height:1.9}
del{background:var(--bg-danger);color:var(--text-danger);text-decoration:line-through;padding:0 2px;border-radius:3px}
ins{background:var(--bg-success);color:var(--text-success);text-decoration:none;padding:0 2px;border-radius:3px}
.q{border-left:2px solid var(--border);padding-left:9px;color:var(--text-secondary);font-style:italic;margin:3px 0}
.row .r{margin-left:auto;flex:none;font-size:12.5px;color:var(--text-secondary)}
td.n,th.n{text-align:right;font-variant-numeric:tabular-nums}
.up{color:var(--text-success);font-weight:500}
.dn{color:var(--text-danger);font-weight:500}
.sc{width:64px;height:64px;border-radius:32px;display:flex;align-items:center;justify-content:center;font-size:22px;font-weight:500;border:4px solid var(--text-warning);color:var(--text-warning);flex:none}
.serp{background:var(--surface-1);border:0.5px solid var(--border);border-radius:var(--radius);padding:10px 13px}
.serp .url{font-size:12px;color:var(--text-secondary)}
.serp .tt{font-size:16px;color:var(--text-accent);margin:2px 0}
.serp .de{font-size:13px;line-height:1.6;color:var(--text-secondary)}
.cut{background:var(--bg-danger);color:var(--text-danger);border-radius:3px;padding:0 2px}
.vr{height:8px;border-radius:4px;display:inline-block;vertical-align:middle}
.cal{display:grid;grid-template-columns:repeat(7,1fr);gap:4px;font-size:11.5px}
.cal .h{color:var(--text-secondary);text-align:center}
.cal .dy{background:var(--surface-1);border:0.5px solid var(--border);border-radius:6px;min-height:58px;padding:4px 5px}
.cal .dy small{display:block;color:var(--text-secondary)}
.tag{display:block;border-radius:4px;padding:1px 5px;margin-top:3px;font-size:11px}
.fn{display:flex;align-items:center;gap:10px;margin:4px 0;font-size:13px}
.fn .w{flex:none;min-width:max-content;height:26px;border-radius:5px;background:var(--bg-accent);display:flex;align-items:center;padding:0 9px;color:var(--text-accent);font-weight:500;white-space:nowrap}
```

## Samples

Names and figures are made up. Copy the classes, change the words.

```html
<!-- W1. An edit, with what changed -->
<div class="cd"><h3>Your paragraph, edited</h3>
<div class="txt">Acme Tutor <del>is an innovative AI-powered solution that leverages</del><ins>is a tutor on your child's laptop. She</ins> <del>cutting-edge technology to help</del><ins>explains</ins> homework <ins>step by step</ins>, in any subject.</div>
<div class="s f"><b><i class="ti ti-tool" aria-hidden="true"></i>Why</b>Says <span class="u">what she does</span>; 24 words down to 17.</div>
</div>

<!-- W2. Review of a draft -->
<div class="cd"><h3>Your blog post: 2 strengths, 2 fixes</h3>
<div class="s f"><b><i class="ti ti-tool" aria-hidden="true"></i>Keep</b>The opening story. The plain price line.</div>
<div class="s p"><b><i class="ti ti-alert-triangle" aria-hidden="true"></i>Must fix · paragraph 2</b><div class="q">"studies show children learn 3x faster"</div>No source. <span class="u">Name the study or cut it</span>.</div>
<div class="s c"><b><i class="ti ti-search" aria-hidden="true"></i>Should fix · ending</b>No next step for the reader.</div>
</div>

<!-- W3. An outline before the piece -->
<div class="cd"><h3>Outline: "Why explaining beats answering"</h3>
<div><span class="ch ok">About 800 words</span><span class="ch ok">For parents</span><span class="ch ok">Tone: warm, plain</span></div>
<div class="row"><span class="ch bl">1</span><div><b style="font-weight:500">Open</b> · a child who has the answers and fails the test</div><span class="r">100 words</span></div>
<div class="row" style="border:0"><span class="ch bl">2</span><div><b style="font-weight:500">Close</b> · one thing to try tonight</div><span class="r">150</span></div>
</div>

<!-- D1. Where we rank -->
<div class="cd"><h3>Google rankings, this month</h3>
<div class="nums"><div><div class="big">4,820 <span class="up" style="font-size:14px">▲ 18%</span></div><div class="sub">visits from search</div></div><div><div class="big">7</div><div class="sub">keywords on page 1</div></div></div>
<table><tr><th>Keyword</th><th class="n">Searches a month</th><th class="n">Position</th><th class="n">Change</th><th>Page</th></tr>
<tr><td>ai tutor for kids</td><td class="n">2,400</td><td class="n">4</td><td class="n up">▲ 3</td><td>/</td></tr>
<tr><td>homework help app</td><td class="n">8,100</td><td class="n">23</td><td class="n dn">▼ 5</td><td>/</td></tr></table>
<div class="s c" style="margin-top:10px"><b><i class="ti ti-search" aria-hidden="true"></i>Closest win</b>A keyword at <span class="u">position 11</span>: one place from page 1.</div>
</div>

<!-- D2. Audit of one page -->
<div class="cd"><h3>SEO audit: the home page</h3>
<div style="display:flex;gap:14px;align-items:center;margin-bottom:8px"><div class="sc">68</div><div><span class="ch bd">2 must fix</span><span class="ch wn">2 should fix</span><span class="ch ok">9 fine</span><div class="sub">out of 100</div></div></div>
<div class="row"><span class="ch bd">Must fix</span><div>No <span class="id">&lt;h1&gt;</span> heading on the page</div><span class="r">content</span></div>
<div class="row"><span class="ch wn">Should</span><div>The description is 212 characters; Google cuts it at about 155</div><span class="r">snippet</span></div>
<div class="row" style="border:0"><span class="ch ok">Fine</span><div>Title, HTTPS, mobile layout, sitemap, 5 more</div><span class="r">9 checks</span></div>
</div>

<!-- D3. How the page shows in Google -->
<div class="cd"><h3>Search result for the home page</h3>
<div class="g">
<div><div class="sub" style="margin-bottom:4px">Today</div><div class="serp"><div class="url">example.com</div><div class="tt">Example</div><div class="de">Welcome to Example, an innovative platform that leverages AI to transform learning across <span class="cut">many subjects and boards…</span></div></div><div class="sub" style="margin-top:4px">Title 7 characters · description cut off</div></div>
<div><div class="sub" style="margin-bottom:4px">Proposed</div><div class="serp" style="border-color:var(--text-success)"><div class="url">example.com</div><div class="tt">An AI tutor that explains homework, step by step</div><div class="de">Your child asks, the tutor explains on their laptop, in every subject.</div></div><div class="sub" style="margin-top:4px">Title 48 · description 70 · has the keyword</div></div>
</div></div>

<!-- D4. Which keywords to go after -->
<div class="cd"><h3>Keyword and content plan</h3>
<table><tr><th>Keyword</th><th class="n">Searches</th><th>How hard</th><th>What they want</th><th>Page to write</th><th></th></tr>
<tr><td>class 8 algebra explained</td><td class="n">3,600</td><td><span class="vr" style="width:18px;background:var(--text-success)"></span> easy</td><td>To learn</td><td>A lesson page</td><td><span class="ch ok" style="margin:0">First</span></td></tr>
<tr><td>homework help</td><td class="n">40,000</td><td><span class="vr" style="width:58px;background:var(--text-danger)"></span> hard</td><td>Mixed</td><td>—</td><td><span class="ch bd" style="margin:0">Skip</span></td></tr></table>
</div>

<!-- D5. The week's posts -->
<div class="cd"><h3>Posts, 22–28 December</h3>
<div><span class="ch ok">3 posts</span><span class="ch ok">2 ready</span><span class="ch wn">1 needs a picture</span></div>
<div class="cal">
<div class="h">Mon</div><div class="h">Tue</div><div class="h">Wed</div><div class="h">Thu</div><div class="h">Fri</div><div class="h">Sat</div><div class="h">Sun</div>
<div class="dy"><small>22</small><span class="tag ok">Instagram · reel</span></div><div class="dy"><small>23</small></div>
<div class="dy"><small>24</small><span class="tag bl">LinkedIn · post</span></div><div class="dy"><small>25</small><span class="tag wn">Instagram · needs picture</span></div>
<div class="dy"><small>26</small></div><div class="dy"><small>27</small></div><div class="dy"><small>28</small></div>
</div>
<div class="s d" style="margin-top:10px"><b><i class="ti ti-help-circle" aria-hidden="true"></i>Monday's reel</b>The opening line, the length, how it ends.</div>
</div>

<!-- D6. How an email send did -->
<div class="cd"><h3>"Your free days end on Friday" · sent 12 Dec</h3>
<div class="fn"><div class="w" style="width:100%">Sent · 1,240</div></div>
<div class="fn"><div class="w" style="width:46%">Opened · 566 (47%)</div></div>
<div class="fn"><div class="w" style="width:12%;background:var(--bg-danger);color:var(--text-danger)">Clicked · 71</div><span class="sub">6%: low for this kind</span></div>
<div class="fn"><div class="w" style="width:8%;background:var(--bg-success);color:var(--text-success)">Paid · 19</div></div>
<div class="row" style="margin-top:6px"><span class="ch ok">Good</span><div>Subject line: 47% opened</div></div>
<div class="row" style="border:0"><span class="ch bd">Weak</span><div>The pay button is below three paragraphs; move it up</div><span class="r">4 unsubscribed</span></div>
</div>
```
