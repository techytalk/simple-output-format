# Diagrams

When something is better shown than told (a decision, a flow of steps, an architecture, how parts connect), draw it.
Samples to copy are in `diagrams.html`, beside `SKILL.md`. Before drawing, load the show_widget read_me's `diagram` module: its rules on
sizes, spacing and classes are the rules.

How to present:

- One drawing per idea, each its own show_widget call with the raw `<svg>` (viewBox `0 0 680 H`, a `<title>` and
  `<desc>`). One or two lines of text before each drawing say what it shows and what the colours mean. Never two
  drawings back to back without a line between.
- At most 4–5 boxes a drawing; a box has a title and a subtitle of 5 words at most. A big system is an overview first
  (boxes only, the main path), then one drawing per part.
- A colour means one thing in a drawing, at most two colours and gray. Say the meaning in the line of text.
- After the drawings, anything to decide still goes in a card with reply buttons; the meaning ("the slow part is the
  queue") goes in a Found or Watch section, not inside the drawing.

Which drawing:

- **A decision** ("which one do I use", "what happens if"): the questions in a column down the middle (purple, each
  with what it checks as the subtitle), the outcomes to the right or at the bottom (teal), "yes" and "no" beside the
  arrows, the start box neutral.
- **A flow** (steps in order, a process, a pipeline): boxes left to right, four of 130 wide at x = 50, 200, 350, 500;
  ordinary steps gray, the step that waits for a person amber, the end teal. More than five steps: two rows, or two
  drawings. A loop is never drawn as a ring: say "then back to step 1" or build a stepper.
- **An architecture** (what is inside what, what talks to what): the system as one big rounded box (purple) with its
  name at the top left, its parts inside (teal, each with what it does), what it talks to outside (gray), arrows
  only for the main path.
- **Tables and their links** (a database schema): the HTML table boxes (S1 in `systems.md`) for two or three tables; mermaid
  `erDiagram` for more.
- **The path of one request with what can go wrong:** the HTML boxes and rows (S3 in `systems.md`), because it needs the Fast path /
  Later / If it fails rows under it.
- **How something works, to build a picture in the mind** ("how does a cache work"): an illustrative drawing or one
  with a slider, as the `diagram` module describes, not boxes and arrows.
