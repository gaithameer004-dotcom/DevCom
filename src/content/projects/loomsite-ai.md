---
title: "LoomSite AI"
tagline: "An AI-powered web platform for generating, editing, and publishing responsive websites."
category: "web-ai"
ownership: "startup"
ownershipNote: "Independent startup venture co-founded by Tariq Al-Mansoor. Forgeline Collective claims zero equity or IP."
status: "active"
year: 2026
featured: true
featuredOrder: 2
coverImage: "../../assets/projects/loomsite-cover.png"
coverAlt: "LoomSite AI web platform interface banner"
gallery:
  - type: "image"
    src: "../../assets/projects/loomsite-editor.png"
    alt: "Streaming section canvas editor inside LoomSite AI"
    caption: "Live visual canvas paired with deterministic design-token controls."
techStack:
  - "TypeScript"
  - "Next.js"
  - "Edge Workers"
  - "Tailwind CSS"
  - "Streaming JSON AST"
members:
  - member: "tariq-al-mansoor"
    role: "Cofounder & Technical Lead"
links:
  live: "https://loomsite.example.com"
  website: "https://loomsite.example.com/about"
---

**LoomSite AI** helps small studios, founders, and indie teams go from a rough product brief to a clean, editable multi-page website without wrestling brittle raw HTML blobs.

### How It Works

Instead of asking a language model to emit unconstrained markup on every tweak, LoomSite AI compiles prompts into a typed section-and-token tree. Teams can regenerate copy, swap layout variants, adjust brand palettes, and export clean static bundles without losing manual edits.

### Technical Focus

- **Sub-400ms First Preview:** Incremental AST streaming renders sections progressively as tokens arrive.
- **Design-System Guardrails:** Color contrast, responsive spacing, and typography scales stay locked to accessible presets.
- **Clean Export:** Generated sites export as standard static assets with zero vendor lock-in.
