# Health, real estate, travel and personal life

- Health: always a "Not medical advice" chip, amber; never a diagnosis, never a changed dose.
- Travel: compare and plan only; the person books.

## Looks

- **HC1. A lab report explained:** chips (in range, low or high); one row per value (`.lab`): name, the value with
  its unit, a range bar (`.rg`: the green band is the lab's normal range, the mark is their value, amber when
  outside), and an In range / Low / High chip; a line saying what the bar means; what the out-of-range one means
  (amber); Ask your doctor (blue), as questions.
- **HC2. When to get help:** three sections in this order: Emergency, go now (red); See a doctor in the next days
  (amber); Usually fine at home (green). The emergency signs always come first and are never left out.
- **HC3. What to take, and when:** a table of medicines by Morning / Afternoon / Night with the count in a green
  cell and a "With" column; "From your prescription only" (amber): arranged from what they gave, no dose changed,
  and until when.
- **RE1. Homes side by side:** a table, one column per home, rows Price, Size, Per sq ft, To the office, Ready; the
  best in each row green and underlined (`.w`); In one line (green).
- **RE2. What it really costs:** big numbers (a month, needed up front, paid to the bank in all); a split bar
  (`.sb`) of loan against interest with its legend; an Estimate row with the rate and years assumed; an "Often
  missed" row (red) for costs outside the loan.
- **RE3. One home, before you decide:** For (green) and Against (red) side by side; "Ask before paying anything"
  (blue): the papers and the running costs.
- **TR1. The plan, day by day:** chips (who, dates, how many things to book); per day a heading (day, weekday, area)
  and a timeline (`.tl`) of time then what, "book ahead" in amber where needed; Good to know (amber).
- **TR2. What the trip costs:** big numbers (in all, a day); a split bar by flights, stay, food, getting around with
  the amounts in the legend; Where to save (green).
- **TR3. Which one to book:** a table, one column per option, the best in each row green and underlined, a row for
  what matters to them (with a child); "My pick" (blue) with the reason in one line.
- **PL1. A recipe:** chips (serves, time, how hard); You need (amber) in two columns (`.ing`); one numbered row per
  step with its minutes on the right; What makes it good (green).
- **PL2. A week's plan (fitness, meals, study):** seven small day boxes in a row, green for a day with work and gray
  for rest; then one day opened: a row per item with its amount as the chip (3 × 10) and the rest on the right.
- **PL3. Which one to buy:** the pick as a big green word; rows For the pick (green), For another (amber), Skip
  (red), each with the reason; Check before buying (amber): prices change, where the specs came from and when.

## CSS to add after the core CSS

```css
td code,.m{font-family:var(--font-mono);font-size:12.5px}
.lab{display:grid;grid-template-columns:130px 78px 1fr 70px;gap:10px;align-items:center;padding:8px 0;border-bottom:0.5px solid var(--border);font-size:13.5px}
.rg{position:relative;height:8px;border-radius:4px;background:var(--bg-neutral)}
.rg i{position:absolute;top:0;height:8px;border-radius:4px;background:var(--bg-success)}
.rg b{position:absolute;top:-4px;width:4px;height:16px;border-radius:2px;margin-left:-2px}
td.n,th.n{text-align:right;font-variant-numeric:tabular-nums}
.hm td.n,.hm th.n{text-align:center}
.hm td.n span{display:inline-block;min-width:34px;border-radius:4px;padding:2px 5px;font-size:12px}
.w{color:var(--text-success);font-weight:500;text-decoration:underline;text-underline-offset:3px}
.sb{display:flex;height:22px;border-radius:5px;overflow:hidden;gap:2px;margin:6px 0}
.sb i{display:block;height:100%}
.lg{display:flex;flex-wrap:wrap;gap:14px;margin:8px 0;font-size:12px;color:var(--text-secondary)}
.lg span{display:flex;align-items:center;gap:5px}
.lg i{width:10px;height:10px;border-radius:2px;display:inline-block}
.tl{position:relative;padding-left:18px;border-left:1.5px solid var(--border);margin-left:6px}
.tl div{position:relative;font-size:14px;line-height:1.6;padding:4px 0}
.tl div:before{content:"";position:absolute;left:-23px;top:11px;width:8px;height:8px;border-radius:4px;background:var(--text-secondary)}
.tl small{color:var(--text-secondary);font-variant-numeric:tabular-nums;margin-right:8px}
.dh{font-size:13px;font-weight:500;margin:10px 0 2px}
.row .r{margin-left:auto;flex:none;font-size:12.5px;color:var(--text-secondary)}
.ing{columns:2;font-size:14px;line-height:1.9;margin:0;padding-left:18px}
```

## Samples

Names and figures are made up. Copy the classes, change the words.

```html
<!-- HC1. A lab report explained -->
<div class="cd"><h3>Your blood test, 12 Dec</h3>
<div><span class="ch ok">1 in range</span><span class="ch wn">1 low</span><span class="ch wn">Not medical advice</span></div>
<div class="lab"><div>Haemoglobin</div><div><b style="font-weight:500">14.2</b> g/dL</div><div class="rg"><i style="left:35%;width:35%"></i><b style="left:48%;background:var(--text-success)"></b></div><div><span class="ch ok" style="margin:0">In range</span></div></div>
<div class="lab" style="border:0"><div>Vitamin D</div><div><b style="font-weight:500">18</b> ng/mL</div><div class="rg"><i style="left:30%;width:60%"></i><b style="left:18%;background:var(--text-warning)"></b></div><div><span class="ch wn" style="margin:0">Low</span></div></div>
<div class="sub">The green band is the lab's normal range; the mark is your value.</div>
<div class="s c"><b><i class="ti ti-search" aria-hidden="true"></i>What "low vitamin D" means</b>Common, usually from <span class="u">little sunlight</span>. Raise it with your doctor.</div>
<div class="s d"><b><i class="ti ti-help-circle" aria-hidden="true"></i>Ask your doctor</b><ul><li>Do I need a supplement, and how much?</li></ul></div>
</div>

<!-- HC2. When to get help: emergency first, always -->
<div class="cd"><h3>Headache: how urgent is it?</h3>
<div><span class="ch wn">Not medical advice</span></div>
<div class="s p"><b><i class="ti ti-alert-triangle" aria-hidden="true"></i>Emergency: go now or call an ambulance</b><ul><li>Sudden, the <span class="u">worst headache of your life</span></li><li>With weakness, confusion, trouble speaking or seeing</li></ul></div>
<div class="s c"><b><i class="ti ti-search" aria-hidden="true"></i>See a doctor in the next days</b><ul><li>Lasts more than a few days, or keeps coming back</li></ul></div>
<div class="s f"><b><i class="ti ti-tool" aria-hidden="true"></i>Usually fine at home</b><ul><li>Mild, after little sleep or a missed meal</li></ul></div>
</div>

<!-- HC3. What to take, and when -->
<div class="cd"><h3>Medicines for the day (as your doctor prescribed)</h3>
<table class="hm"><tr><th>Medicine</th><th class="n">Morning</th><th class="n">Afternoon</th><th class="n">Night</th><th>With</th></tr>
<tr><td>Tablet A · 500 mg</td><td class="n"><span class="ok">1</span></td><td class="n">—</td><td class="n"><span class="ok">1</span></td><td>after food</td></tr>
<tr><td>Drops C</td><td class="n"><span class="ok">2</span></td><td class="n"><span class="ok">2</span></td><td class="n"><span class="ok">2</span></td><td>each eye</td></tr></table>
<div class="s c" style="margin-top:10px"><b><i class="ti ti-search" aria-hidden="true"></i>From your prescription only</b>I arranged what you gave me; I did not change a dose. <span class="u">Until 24 Dec</span> for Tablet A.</div>
</div>

<!-- RE1. Homes side by side (TR3 "which one to book" is the same table) -->
<div class="cd"><h3>Three flats in Hyderabad</h3>
<table><tr><td></td><th>Kondapur 3BHK</th><th>Gachibowli 2BHK</th><th>Miyapur 3BHK</th></tr>
<tr><td>Price</td><td>₹1.42 cr</td><td>₹1.18 cr</td><td><span class="w">₹96 lakh</span></td></tr>
<tr><td>To the office</td><td>25 min</td><td><span class="w">10 min</span></td><td>50 min</td></tr></table>
<div class="s f" style="margin-top:10px"><b><i class="ti ti-tool" aria-hidden="true"></i>In one line</b>Miyapur is <span class="u">cheapest</span> but far; Kondapur is the balance.</div>
</div>

<!-- RE2. What it really costs (TR2 "what the trip costs" uses the same .sb split bar with four parts) -->
<div class="cd"><h3>Buying the Kondapur flat</h3>
<div class="nums"><div><div class="big">₹98,400</div><div class="sub">a month for 20 years</div></div><div><div class="big">₹28.4 lakh</div><div class="sub">needed up front</div></div></div>
<div class="sb"><i style="width:48%;background:#257de0"></i><i style="width:52%;background:#f47230"></i></div>
<div class="lg"><span><i style="background:#257de0"></i>Loan ₹1.14 cr</span><span><i style="background:#f47230"></i>Interest ₹1.22 cr</span></div>
<div class="row" style="margin-top:8px"><span class="ch wn">Estimate</span><div>At 8.5% for 20 years, 20% paid up front</div></div>
<div class="row" style="border:0"><span class="ch bd">Often missed</span><div>Registration and stamp duty are not part of the loan</div></div>
</div>

<!-- RE3. One home, before you decide -->
<div class="cd"><h3>Kondapur 3BHK: what to weigh</h3>
<div class="g">
<div class="s f"><b><i class="ti ti-tool" aria-hidden="true"></i>For</b><ul><li>Ready to move in</li><li>School 5 minutes away</li></ul></div>
<div class="s p"><b><i class="ti ti-alert-triangle" aria-hidden="true"></i>Against</b><ul><li><span class="u">12% above the area</span></li><li>One parking space</li></ul></div>
</div>
<div class="s d"><b><i class="ti ti-help-circle" aria-hidden="true"></i>Ask before paying anything</b><ul><li>Occupancy certificate</li><li>Monthly maintenance</li></ul></div>
</div>

<!-- TR1. The plan, day by day -->
<div class="cd"><h3>Goa, 3 days</h3>
<div><span class="ch ok">2 adults, 1 child</span><span class="ch ok">26–28 Dec</span><span class="ch wn">1 thing to book</span></div>
<div class="dh">Day 1 · Friday · North Goa</div>
<div class="tl"><div><small>10:40</small>Land at Mopa, taxi to Candolim (50 min)</div><div><small>15:00</small>Spice farm tour · <span style="color:var(--text-warning)">book ahead</span></div></div>
<div class="s c"><b><i class="ti ti-search" aria-hidden="true"></i>Good to know</b><span class="u">Leave for the airport 3 hours before</span>.</div>
</div>

<!-- TR3. Which one to book: the pick -->
<div class="s d"><b><i class="ti ti-help-circle" aria-hidden="true"></i>My pick: 09:25 direct</b>₹5,600 more than the cheapest, but <span class="u">no 3 am start and no change</span> with a child. I only compare; you book it.</div>

<!-- PL1. A recipe -->
<div class="cd"><h3>Dal tadka</h3>
<div><span class="ch ok">Serves 4</span><span class="ch ok">35 minutes</span><span class="ch ok">Easy</span></div>
<div class="s c"><b><i class="ti ti-list-check" aria-hidden="true"></i>You need</b><ul class="ing"><li>1 cup toor dal</li><li>3 cups water</li><li>1 onion, chopped</li><li>2 tbsp ghee</li></ul></div>
<div class="row"><span class="ch bl">1</span><div>Pressure cook the dal with water and turmeric</div><span class="r">15 min</span></div>
<div class="row" style="border:0"><span class="ch bl">2</span><div>Fry cumin in ghee, then onion, pour over the dal</div><span class="r">10 min</span></div>
<div class="s f"><b><i class="ti ti-tool" aria-hidden="true"></i>What makes it good</b>Let the cumin <span class="u">crackle before</span> the onion goes in.</div>
</div>

<!-- PL2. A week's plan -->
<div class="cd"><h3>Workout week: 4 days, 40 minutes</h3>
<div style="display:grid;grid-template-columns:repeat(7,1fr);gap:4px;font-size:11.5px">
<div class="s f" style="margin:0;padding:6px;line-height:1.5"><b style="font-size:11.5px">Mon</b>Legs</div>
<div class="s" style="margin:0;padding:6px;line-height:1.5;background:var(--bg-neutral)"><b style="font-size:11.5px;color:var(--text-secondary)">Tue</b>Walk</div>
<div class="s f" style="margin:0;padding:6px;line-height:1.5"><b style="font-size:11.5px">Wed</b>Push</div>
<div class="s" style="margin:0;padding:6px;line-height:1.5;background:var(--bg-neutral)"><b style="font-size:11.5px;color:var(--text-secondary)">Thu</b>Rest</div>
<div class="s f" style="margin:0;padding:6px;line-height:1.5"><b style="font-size:11.5px">Fri</b>Pull</div>
<div class="s f" style="margin:0;padding:6px;line-height:1.5"><b style="font-size:11.5px">Sat</b>Whole body</div>
<div class="s" style="margin:0;padding:6px;line-height:1.5;background:var(--bg-neutral)"><b style="font-size:11.5px;color:var(--text-secondary)">Sun</b>Rest</div>
</div>
<div class="dh">Monday · legs</div>
<div class="row" style="border:0"><span class="ch bl">3 × 10</span><div>Squats</div><span class="r">rest 90 s</span></div>
</div>

<!-- PL3. Which one to buy -->
<div class="cd"><h3>A laptop for a Class 8 child, under ₹50,000</h3>
<div class="big" style="color:var(--text-success)">Model B</div>
<div class="row"><span class="ch ok">For B</span><div>8 hours of battery; lightest to carry</div></div>
<div class="row"><span class="ch wn">For A</span><div>₹6,000 cheaper, but 4 hours of battery</div></div>
<div class="row" style="border:0"><span class="ch bd">Skip C</span><div>2.3 kg and loud: a gaming laptop</div></div>
<div class="s c"><b><i class="ti ti-search" aria-hidden="true"></i>Check before buying</b>Prices change daily; specs are from the makers' pages <span class="u">as of today</span>.</div>
</div>
```
