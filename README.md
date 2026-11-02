# Leadout Analytics

Independent working archive and portfolio for **Leadout Analytics**, exploring data visualization, digital storytelling, workflows, and public data systems. Built with Next.js, Tailwind CSS, and the Manrope typeface in a borderless Swiss minimalist style.

---

## Architecture & Features

- **Borderless Swiss Typography:** Strict high-contrast black-and-white layout, Manrope font scaling, and zero decorative border clutter.
- **Interactive Tag Engine:** Solid-color sharp tags (`TRANSIT DATA`, `EDMONTON`, etc.) with in-memory filtering and shareable URL query parameters (`/?tag=...`).
- **Author & Work Filtering:** Instant client-side switching between all projects and specific authors (`MARCUS`, `MATT`).
- **Interactive Transit Visualizer:** Standalone project viewer (`/projects/a-day-in-edmonton`) featuring a custom 24-hour timeline scrubber, scheduled milestone markers, speed presets, and transit mode legends.
- **Markdown Content Pipeline:** Articles and project entries live as Markdown files in `content/posts/` with frontmatter schemas for easy publishing.
- **Codespaces Ready:** Preconfigured `.devcontainer/devcontainer.json` for one-click setup in GitHub Codespaces.

---

## Project Structure

```
├── content/
│   └── posts/               # Markdown post entries with frontmatter
├── public/
│   ├── videos/              # Video assets (e.g. transit simulations)
│   ├── leadout-mark.png     # Transparent brand mark
│   └── ...
├── src/
│   ├── app/
│   │   ├── about/           # About Us page
│   │   ├── project-index/   # Archival directory
│   │   ├── projects/        # Dedicated interactive project pages
│   │   ├── posts/[slug]/    # Markdown article view
│   │   ├── layout.tsx       # Root layout with Manrope font
│   │   └── page.tsx         # Main portfolio cascade
│   ├── components/
│   │   ├── Header.tsx       # Swiss header with Peloton hover kinetic
│   │   ├── FilteredPostList # Interactive author/tag filter cascade
│   │   └── DayInEdmonton... # Bespoke transit visualizer player
│   ├── lib/
│   │   └── posts.ts         # Markdown reader & tag parser
│   └── types/
│       └── post.ts          # Post & metadata TypeScript interfaces
└── .devcontainer/           # GitHub Codespace configuration
```

---

## Local Development

### 1. Install Dependencies
```bash
npm install
```

### 2. Start the Development Server
```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### 3. Production Build
```bash
npm run build
npm run start -- -p 3000
```

---

## Adding New Projects

Create a new `.md` file inside `content/posts/`:

```markdown
---
title: "Project Name"
author: "Matt" # or Marcus
date: "2026-11-02"
summary: "Plain-language summary of what the project investigates."
category: "TRANSIT DATA"
tags: ["TRANSIT DATA", "EDMONTON"]
featured: true
projectUrl: "/projects/your-project-slug" # optional direct link
---

Content goes here...
```
