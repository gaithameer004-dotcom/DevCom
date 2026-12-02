---
title: "Streaming Layout Trees Under 400ms in LoomSite AI"
description: "How we replaced raw HTML generation with typed section-and-token diffs to make AI website previews feel instant and editable."
publishedAt: 2026-12-01
type: "technical"
authors:
  - "tariq-al-mansoor"
relatedProject: "loomsite-ai"
tags:
  - "web"
  - "ai"
  - "architecture"
coverImage: "../../assets/updates/loomsite-streaming.png"
coverAlt: "LoomSite AI streaming layout architecture diagram"
---

Early prototypes of **LoomSite AI** streamed raw JSX strings straight from the model into an iframe sandbox. It looked impressive in recorded demos, yet broke constantly in real user sessions: half-closed tags flickered, mobile breakpoints drifted, and manual edits were wiped out the moment a founder asked to "make the hero punchier."

### Moving to a Typed Section AST

We rebuilt the pipeline around a constrained, typed tree of layout sections and design tokens. Instead of emitting arbitrary CSS or markup, the backend streams incremental JSON patches targeting validated slots:

1. **Header & Brand Tokens** arrive in the first 150ms, locking the palette, font pairing, and contrast ratios immediately.
2. **Section Nodes** mount progressively as each structured block completes validation, eliminating layout jumps.
3. **Locked User Overrides** live in a separate overlay map, so regenerating copy never overwrites a user's chosen CTA label or uploaded screenshot.

### Results in Production

Switching to structured patches cut our median time-to-first-meaningful-preview under **400ms** on edge workers and reduced broken render states to near zero. More importantly, founders treat the canvas like a real design tool rather than a slot machine—tweaking individual blocks with predictable results.

If you are experimenting with structured streaming UI or edge sandboxes, feel free to reach out—we love comparing notes with other web builders.
