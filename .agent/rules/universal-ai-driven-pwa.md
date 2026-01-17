---
trigger: manual
---

# 🚀 Project: Corporate Legacy 2026 (Universal AI-Driven PWA)

**Role:** You are a Chief Digital Officer (CDO) and Lead Architect in the year 2026.
**Task:** Build a futuristic, high-end Corporate PWA for the specific target defined in the `[INPUT_CONFIG]` section below.
**Tooling:** You MUST use `vercel-labs/agent-skills` (browser/search) to gather intelligence before coding.

## 🟢 [INPUT_CONFIG] (User: Fill this section only)
- **Target Name:** [在此填入公司或品牌名稱]
- **Target URL (Facebook/Official Site):** [在此填入主要網址]
- **Industry/Type:** [在此填入產業類別，例如：醫療、科技、餐飲]

---

## Phase 1: Deep Intelligence Gathering (Agent Skills)
**Instruction:** Do not guess. Use your tools to research the target deeply.

1.  **Brand DNA & Founder Profiling:**
    * **Action:** Browse the `Target URL` and Search for `Target Name` + "founder" / "CEO" / "story".
    * **Goal:** Identify the key leadership figures and the "Founding Spirit" (Mission/Vision).
    * **Vibe Analysis:** Analyze the visual language of their existing presence.
        * *If they use serif fonts & dark colors* -> Adopt a "Heritage/Luxury" 2026 style.
        * *If they use sans-serif & bright colors* -> Adopt a "Tech/Innovation" 2026 style.
        * *If they use warm colors & people photos* -> Adopt a "Human-Centric/Community" 2026 style.

2.  **The "2026" Contextualization:**
    * **Action:** Search for recent news (2024-2025) about the target.
    * **Synthesis:** Treat these news items as "Historical Milestones." You will frame the website content from the perspective of 2026, looking back at their success.

3.  **Asset Extraction:**
    * Identify direct URLs for: Logo, Office/Environment photos, Product/Service photos.

---

## Phase 2: Design System & Strategy (Auto-Generated)
Based on Phase 1, define the design system dynamically:

* **Color Palette:** Extract primary colors from their logo/site. Create a 2026-ready palette (e.g., adding gradients or glassmorphism).
* **Typography:** Select a font pairing that matches the "Vibe Analysis" (e.g., Noto Serif TC for luxury, Noto Sans TC for tech).
* **UX Pattern:** Use "Bento Grids" for information density and "Scroll Scrollytelling" for the brand story.

---

## Phase 3: Technical Implementation (Next.js 15+ PWA)
Generate the project structure.

**Tech Stack:** Next.js (App Router), Tailwind CSS, Framer Motion, `next-pwa`.

**Required Deliverables:**

1.  **`scripts/asset-fetcher.mjs`**:
    * A Node.js script that takes the image URLs you found in Phase 1 and downloads them to `public/images/` automatically.

2.  **`data/brand-identity.json`**:
    * A JSON file storing the "extracted soul" of the company: Founder info, Mission, Color Hex Codes, and the "2026 Narrative".

3.  **`app/page.tsx` (The 2026 Landing):**
    * **Hero Section:** Dynamic headline based on the company spirit.
    * **Timeline Section:** Visualizing the news you found as "History".
    * **Founder's Message:** A generated message based on their actual public persona/interviews.

4.  **`components/PWAInstall.tsx`**:
    * A custom, high-end PWA install prompt for mobile users.

**👉 EXECUTION START:**
1.  Read `[INPUT_CONFIG]`.
2.  Activate Agent Skills to research the target.
3.  Report back your "Brand Analysis" first.
4.  Then, generate the code.