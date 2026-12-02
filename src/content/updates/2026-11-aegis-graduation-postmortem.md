---
title: "Shipping Aegis: Bastion Run in 16 Weeks for Our Graduation Showcase"
description: "A concise postmortem on cutting scope, stabilizing 3-player ENet co-op, and surviving weekly playtests on our Bachelor's capstone game."
publishedAt: 2026-11-18
type: "devlog"
authors:
  - "samir-vance"
  - "nora-lind"
relatedProject: "aegis-bastion-run"
tags:
  - "gamedev"
  - "godot"
  - "postmortem"
coverImage: "../../assets/updates/aegis-postmortem.png"
coverAlt: "Aegis: Bastion Run 16-week graduation postmortem graphic"
---

When the three of us kicked off our Bachelor's graduation project, our original design doc had six biomes, twelve playable classes, and a branching meta-progression tree. By Week 3, our playtest notes told us the truth: none of that mattered if walking into a room with two friends did not feel crisp in the first 30 seconds.

### Cutting to the Core Loop

We stripped the scope down to **one tightly tuned arena loop** built around a single mechanic: *shield relay*. Parrying an attack or defending an energy pylon transfers charge directly to the nearest teammate, turning positioning into a shared tactical conversation.

![Shield relay and synchronized turret defense combat slice](../../assets/projects/aegis-combat.png)

### Three Habits That Saved Our Timeline

- **Weekly external playtests:** Watching non-team players struggle with unreadable telegraphing in Week 5 led to our clearest visual upgrade—color-coded parry rings and crisp audio cues.
- **Automated itch.io nightlies:** Having Deniz wire CI exports early meant Samir and Nora could test multiplayer builds on separate laptops in minutes instead of passing zip files around.
- **Hard feature freeze at Week 12:** The final four weeks went strictly into bug fixes, frame-pacing, controller glyphs, and onboarding polish.

*Aegis: Bastion Run* is now playable on itch.io, and its source code is open on GitHub under the collective organization. Next up, we are taking the build to regional indie showcases while each of us pushes our solo projects forward.
