# Dashboards and charts

When the answer is data over time or across categories (finance, marketing, usage, any analysis), it is a dashboard:
real charts, not bars made of boxes. A working sample is `dashboard.html` beside `SKILL.md`: copy its script and
change the data. Draw the chart inside the widget with that script, even when another chart tool is there: a chart outside the cards splits the answer in two. Before drawing, also load the `dataviz` skill and the show_widget read_me's `chart` module; where
they and this section disagree on layout, this section wins; on chart rules, they win.

Layout, top to bottom:

1. Chips: the period, the one good and one bad headline, "Sample data" or "Estimate" when the figures are not real,
   the count of decisions.
2. Headline numbers: a row of 3–4 tiles (`.k`): a small label, the number at 24px, the change under it with ▲ or ▼,
   green when good for the business and red when bad (costs up is red).
3. One chart per question, each in its own card with a title that says what it shows, a small line for the unit, and
   its legend above the chart. Two small charts sit side by side; the main trend is full width.
4. A meter for one ratio against a limit (budget used): the percent big, "52,000 of 60,000" beside it, a bar on a
   lighter track of the same colour.
5. "What it means": Watch (red), Good (green), Decide (blue) with reply buttons. A dashboard never ends on charts
   alone.

Chart type by the question:

- How did it change over time → a line (2px, no points until hover); a second series gets a dotted line as well as
  its colour.
- What is it made of, over time → stacked columns; at one moment → one stacked bar or a short list with bars. No pie
  with more than 4 slices.
- Which is bigger → bars, sorted, horizontal when the names are long.
- Better or worse than plan, above or below zero → horizontal bars from a zero line, blue for better and red for
  worse.
- One ratio against a limit → a meter. One number → a tile, never a one-bar chart.
- Steps people drop out of → the funnel (M1). More than about 7 things that all matter → a table.
- Never two y-axes; two scales are two charts.
- Give each chart its own scales; never share one options object between charts: a line chart changes it, and the next
  chart's first and last columns are cut in half.

Colours (type the hex: a canvas cannot read CSS variables; pick the set by dark or light mode as `dashboard.html`
does):

- Series, in this fixed order, never cycled: blue `#257de0`/`#338ced`, orange `#f47230`/`#e76624`, aqua
  `#00b894`/`#00a888`, yellow `#f2a600`/`#d28e05`, magenta `#ee7fac`/`#e24d8b`, green `#008a17`/`#0aac23`, violet
  `#6a4ce2`/`#9887ef`, red `#ec4647`/`#eb6263` (light/dark). A 9th series folds into "Other".
- One colour means one thing on the whole dashboard: if Income is blue in one chart it is blue in every chart, and
  nothing else is.
- Better / worse is blue / red; good / bad words and ▲▼ use the text success and danger colours. Status colours are
  never used as "series 4".
- Gridlines faint (`#e7e7e7`/`#303030`), no vertical gridlines on a time axis, axis text in the secondary text
  colour, never in a series colour.
- Legends are HTML above the chart (a 10px square and the name, with the latest value), never Chart.js's own. Every
  canvas has `role="img"`, an `aria-label` and fallback text. Hover shows the values.
- Round every number shown; the sign goes before the currency (−₹38, not ₹−38).

Two more dashboards, built the same way as `dashboard.html`:

- **Marketing:** tiles (spent of budget, signups, cost per signup, share that paid); signups a week by channel (a
  line per channel: solid, dotted, long-dashed); cost per signup by channel (horizontal bars, each channel in its own
  colour, the same as in the line chart); what it means.
- **Product usage:** tiles (active this week, sessions per user, minutes per session, still using it at week 4);
  active each week (one line with a faint fill); questions by subject (sorted horizontal bars, one colour); still
  using it week by week (columns, one colour); what it means. One series in a chart is one colour and needs no legend.

For a change that is better when it goes down (cost per signup), write "▼ 11% (better)" in the success colour.
