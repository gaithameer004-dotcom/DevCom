---
title: "PulseBoard"
tagline: "An offline-first sprint and habit companion built for mobile and desktop browsers."
category: "apps"
ownership: "member"
ownershipNote: "100% independently owned and maintained by Deniz Kaya."
status: "active"
year: 2026
featured: true
featuredOrder: 4
coverImage: "../../assets/projects/pulseboard-cover.png"
coverAlt: "PulseBoard offline-first mobile and web app preview"
gallery:
  - type: "image"
    src: "../../assets/projects/pulseboard-screen-1.png"
    alt: "PulseBoard focus queue across mobile and web"
    caption: "Local-first task queue designed for zero-latency capture on the go."
techStack:
  - "React Native"
  - "TypeScript"
  - "SQLite"
  - "CRDT Sync"
  - "Tailwind CSS"
members:
  - member: "deniz-kaya"
    role: "Creator & Full-Stack Developer"
links:
  live: "https://pulseboard.example.com"
  github: "https://github.com/denizkaya-dev/pulseboard"
  appStore: "https://apps.apple.com/example/pulseboard"
---

**PulseBoard** combines lightweight daily focus queues with weekly project check-ins—built for solo developers who want fast capture on mobile without heavy enterprise PM bloat.

### Architecture & Craft

- **Offline-First Storage:** Local SQLite on mobile and IndexedDB on web ensure instant startup even on spotty conference Wi-Fi.
- **Conflict-Free Sync:** Deterministic CRDT merges keep mobile and desktop boards aligned without manual conflict prompts.
- **Keyboard-Driven Web Companion:** Full shortcut support for triaging tasks in seconds.
