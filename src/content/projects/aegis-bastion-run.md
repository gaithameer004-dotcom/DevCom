---
title: "Aegis: Bastion Run"
tagline: "A 3-player co-op action roguelite built jointly as our Bachelor's graduation project."
category: "games"
ownership: "collective"
ownershipNote: "Built and owned jointly by Deniz Kaya, Samir Vance, and Nora Lind as our Bachelor's graduation capstone."
status: "shipped"
year: 2026
featured: true
featuredOrder: 1
coverImage: "../../assets/projects/aegis-cover.png"
coverAlt: "Aegis: Bastion Run key art showing tactical co-op shield arena"
gallery:
  - type: "image"
    src: "../../assets/projects/aegis-combat.png"
    alt: "Shield relay and synchronized turret defense combat slice"
    caption: "Synchronized shield-parry chaining during Wave 4 boss encounter."
techStack:
  - "Godot 4"
  - "GDScript"
  - "C#"
  - "ENet Multiplayer"
  - "GLSL Shaders"
members:
  - member: "deniz-kaya"
    role: "Lobby Networking, UI & Build Pipeline"
  - member: "samir-vance"
    role: "Combat Systems & Custom Shaders"
  - member: "nora-lind"
    role: "Level Design, Boss Encounters & Pacing"
links:
  itchio: "https://forgeline-collective.itch.io/aegis-bastion-run"
  github: "https://github.com/forgeline-collective/aegis-bastion-run"
---

**Aegis: Bastion Run** is a fast-paced 3-player co-op action roguelite where players defend moving energy pylons across collapsing orbital walkways. Instead of isolating players into separate DPS lanes, every weapon and defensive ability chains across teammates—parrying an incoming projectile charges the nearest ally's barrier.

### Why We Built It Together

We created Aegis over 16 weeks for our Bachelor's graduation project, splitting ownership cleanly across networking/UI, core combat mechanics, and encounter design. Shipping a multiplayer game under a strict academic deadline forced us to keep scope sharp, automate nightly builds, and playtest weekly with students outside our team.

### Highlights

- **Deterministic Co-op Rollback:** Lightweight state synchronization over ENet tuned for 3-player sessions.
- **Shared Energy Economy:** Players decide in real time whether to spend charge on personal dashes or pylon shields.
- **Playable Demo:** Released publicly on itch.io with full controller support and rebindable inputs.
