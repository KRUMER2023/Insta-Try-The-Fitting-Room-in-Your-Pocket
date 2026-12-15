<div align="center">

  <img src="instatry/public/Logo.png" alt="InstaTry Logo" width="110" />

  # InstaTry — The Fitting Room in Your Pocket

  ### *AI-Powered Virtual Try-On, Structured Outfit Analysis & Continuous Fashion Assistant*

  <p align="center">
    <strong>A full-stack, real-time AI fashion platform built with Next.js 16, Convex, Clerk, and Google Gemini multimodal models—combining virtual garment compositing, structured outfit scoring, and a stateful personal stylist with bounded long-term memory.</strong>
  </p>

  <p align="center">
    <img src="https://img.shields.io/badge/Next.js-16.3.4-000000?style=for-the-badge&logo=nextdotjs&logoColor=white" alt="Next.js 16.3.4" />
    <img src="https://img.shields.io/badge/React-19.2.8-20232A?style=for-the-badge&logo=react&logoColor=61DAFB" alt="React 19.2.8" />
    <img src="https://img.shields.io/badge/Convex-1.45.0-EE342F?style=for-the-badge&logo=convex&logoColor=white" alt="Convex" />
    <img src="https://img.shields.io/badge/Clerk-Auth-6C47FF?style=for-the-badge&logo=clerk&logoColor=white" alt="Clerk Auth" />
    <img src="https://img.shields.io/badge/Google_Gemini-Multimodal_AI-4285F4?style=for-the-badge&logo=googlegemini&logoColor=white" alt="Google Gemini" />
    <img src="https://img.shields.io/badge/Tailwind_CSS-v4-06B6D4?style=for-the-badge&logo=tailwindcss&logoColor=white" alt="Tailwind CSS v4" />
    <img src="https://img.shields.io/badge/Firebase-Hosting-FFCA28?style=for-the-badge&logo=firebase&logoColor=black" alt="Firebase Hosting" />
  </p>

  <p align="center">
    <a href="https://instatry-app.web.app/" target="_blank" rel="noopener noreferrer">
      <img src="https://img.shields.io/badge/Live_Website-InstaTry_App-E5194B?style=for-the-badge&logo=firebase&logoColor=white" alt="Live Website - InstaTry" />
    </a>
  </p>

  <p align="center">
    <img src="instatry/public/Landing_Page_Hero_Section_Flex_image.jpeg" alt="InstaTry Fashion Showcase" width="760" />
  </p>

  <p><sub><i>Fig 1.0: InstaTry dark-luxury visual showcase and AI styling workspace.</i></sub></p>

</div>

---

## 🧭 Table of Contents

- [🌐 Live Demo](#-live-demo)
- [💡 The Problem & The Solution](#-the-problem--the-solution)
- [📢 Current Project Status](#-current-project-status)
- [✨ Key Features](#-key-features)
- [🧩 Architecture & Design Decisions](#-architecture--design-decisions)
- [🛠️ Technical Challenges & Creative Solutions](#️-technical-challenges--creative-solutions)
- [📁 Project Directory Structure](#-project-directory-structure)
- [🔄 Application Workflow & AI Pipeline](#-application-workflow--ai-pipeline)
- [🚀 Quickstart & Installation](#-quickstart--installation)
- [📄 License](#-license)
- [🔮 Roadmap](#-roadmap)

---

## 🌐 Live Demo

<div align="center">

  <a href="https://instatry-app.web.app/" target="_blank" rel="noopener noreferrer">
    <img src="https://img.shields.io/badge/🚀_Launch_Live_App-InstaTry_—_AI_Fashion_Experience-E5194B?style=for-the-badge&logo=googlechrome&logoColor=white" alt="Launch InstaTry Live App" />
  </a>

  <p>
    <strong>Live URL:</strong> <a href="https://instatry-app.web.app/" target="_blank" rel="noopener noreferrer">https://instatry-app.web.app/</a>
  </p>

  <p><sub><i>Hosted on Firebase Hosting (static Next.js export) backed by Convex serverless functions &amp; Clerk authentication.</i></sub></p>

</div>

**How to try it live:**
1. Open **[InstaTry - AI-Powered Fashion Experience](https://instatry-app.web.app/)** and explore the landing showcase.
2. Click **Sign In** or **Get Started** to authenticate via Clerk.
3. Navigate to **AI Assistant (`/instatry/assistant`)** to test **Chat**, **Analyze** (upload an outfit photo for a 0–100 score card), and **Recommend** (curated look cards). *(Note: Virtual Try-On is paused due to free-tier image model constraints.)*

---

## 💡 The Problem & The Solution

### The Problem

Online shopping and daily outfit planning suffer from two persistent friction points:
1. **Visual Uncertainty:** Shoppers rarely know how a garment will look on *their* actual proportions before purchasing, leading to guesswork and returns.
2. **Stateless Fashion Advice:** Generic AI chats forget your wardrobe, preferred silhouettes, and past styling decisions the moment you close a browser tab—or blow up their context window if you dump raw history into every prompt.

```text
[ User Wants Outfit Advice ]
        │
        ├──▶ [ Generic Try-On Tool ] ──▶ Isolated image output, no styling context
        │
        └──▶ [ Generic AI Chatbot ]  ──▶ Forgets preferences across sessions
                                         or hits token limits on long threads
```

### The InstaTry Experience

InstaTry unifies visual garment compositing and stateful fashion consulting inside a reactive full-stack workspace backed by **Convex** and **Google Gemini**:

```text
[ User Signs In (Clerk) ]
        │
        ├──▶ [ /instatry/assistant ] ──▶ One continuous thread with 3 live modes:
        │                                 • Chat Mode (conversational styling)
        │                                 • Analyze Mode (0–100 JSON score card)
        │                                 • Recommend Mode (1–3 structured look cards)
        │                                 + 30-message chunked long-term memory
        │
        └──▶ [ /instatry/try-on ]    ──▶ 9:16 multimodal garment compositing pipeline
                                          (currently paused due to model tier limits)
```

---

## 📢 Current Project Status

> **Important Notice (Active Site Banner):**
> A permanent site-wide notice banner (`SiteBanner.jsx`) is displayed across all routes:
> - **Virtual Try-On (`/instatry/try-on`)** is currently unavailable due to AI model constraints (free-tier deprecation of `gemini-2.5-flash-image` in Google AI Studio).
> - **Dashboard (`/instatry/dashboard`)** has been removed from navigation and redirects to `/instatry/assistant`.
> - **AI Fashion Assistant (`/instatry/assistant`)**—including **Chat**, **Outfit Analyzer**, and **Recommendations**—remains **active and usable**.
> - Active feature development has concluded, and the deployed site will transition toward **view-only mode** over time.

---

## ✨ Key Features

| Feature | Status | Description |
| :--- | :--- | :--- |
| **Unified AI Fashion Assistant (`/instatry/assistant`)** | Active | Single continuous-conversation workspace with a collapsible sidebar (`AssistantSidebar`), Markdown rendering, single-image attachments, and a live 3-mode switcher (`AssistantModeSelector`). |
| **Chat Mode** | Active | Conversational styling, color pairing, and occasion advice powered by `gemini-3.1-flash-lite` (with optional outfit image attachments and persistent memory). |
| **Analyze Mode (`analyzeOutfitForAssistant`)** | Active | Structured visual fashion-analysis engine returning an interactive `AnalyzerResult` card inline: 0–100 score ring, primary/secondary style badge, color swatches, detected items, strengths, improvements, occasions, and styling suggestions. |
| **Recommend Mode (`recommendOutfitForAssistant`)** | Active | Generates 1–3 structured outfit recommendations from text, a reference image, or both, rendered as interactive `RecommendationResult` cards with piece-by-piece breakdowns and occasion tags. |
| **Bounded Long-Term Style Memory** | Active | Every 30 messages, a background Convex job (`generateSummaryAction`) compresses that chunk into a `<150`-word fashion profile so context stays fast and bounded forever. |
| **Atomic Quota & Concurrency Protection** | Active | Server-side daily limits (`free`, `paid`, `admin` unlimited) enforced via atomic reservations (`reserveUsage`) with automatic rollback (`rollbackReservation`) on AI failure. |
| **Role-Based Admin Portal (`/admin`)** | Active | Server-side admin role sync via `ADMIN_EMAILS` and a protected overview dashboard showing registered user counts, plan breakdowns, try-on metrics, and outfit analysis totals. |
| **AI Virtual Try-On (`/instatry/try-on`)** | Paused (Model Constraint) | Full 9:16 portrait compositing pipeline (`gemini-2.5-flash-image`) implemented in `tryonActions.js`; currently disabled on the free tier due to model availability constraints. |
| **Collections & History Scaffolds** | Partial / Scaffold | Database tables (`collections`, `collectionItems`) and queries (`getUserTryOns`) are defined in Convex; frontend views at `/instatry/collections` and `/instatry/history` are minimal shells. |

---

## 🧩 Architecture & Design Decisions

InstaTry is engineered as a **100% serverless, reactive client–server architecture** with zero traditional backend servers to manage. Static frontend assets are served from **Firebase Hosting**, identity is handled by **Clerk**, real-time state, file storage, and `"use node"` AI orchestration run on **Convex**, and multimodal intelligence is powered by **Google Gemini**.

<div align="center">
  
```mermaid
flowchart LR
    U["User Browser<br/>Next.js 16 + React 19"] -->|Auth & JWT| C["Clerk Auth<br/>proxy.ts"]
    U <-->|Reactive useQuery / Mutations / Actions| V["Convex Backend<br/>12-Table Indexed Schema"]
    V <-->|Upload & Result Blobs| S["Convex File Storage<br/>_storage"]
    V -->|GEMINI_CHAT_API_KEY| G1["Gemini 3.1 Flash-Lite<br/>Chat / Analyze / Recommend / Summarize"]
    V -.->|GEMINI_IMAGE_API_KEY| G2["Gemini 2.5 Flash Image<br/>Virtual Try-On (Paused)"]
```

  <p><sub><i>Fig 2.0: InstaTry end-to-end serverless system architecture.</i></sub></p>
</div>

### 1. Overall Serverless Topology & Request Flow

```mermaid
flowchart LR
    B["Browser (Next.js 16 Static Bundle)<br/>Served via Firebase Hosting (out/)"] -->|Auth & Session JWT| CL["Clerk Auth<br/>proxy.ts + JWT Issuer"]
    B <-->|Reactive useQuery / Mutations / Actions| CX["Convex Serverless Backend<br/>12-Table Indexed DB + _storage"]
    CL -->|JWT Verification| CX
    CX -->|GEMINI_CHAT_API_KEY| G1["Gemini 3.1 Flash-Lite<br/>Chat / Analyze / Recommend / Summarize"]
    CX -.->|GEMINI_IMAGE_API_KEY| G2["Gemini 2.5 Flash Image<br/>Virtual Try-On (Paused)"]
    GH["GitHub Actions CI/CD<br/>.github/workflows/"] -->|next build + prepare-export.mjs| FH["Firebase Hosting<br/>instatry-app.web.app"]
```

### 2. Unified AI Fashion Assistant Architecture (Chat / Analyze / Recommend)

Instead of fragmenting styling features across separate pages, [`FashionAssistant.jsx`](instatry/features/assistant/FashionAssistant.jsx) consolidates **three distinct AI pipelines** into a single continuous conversation thread (`conversations` + `messages` tables):

| Mode | Convex Action | Gemini Output Mode | Inline UI Rendering |
| :--- | :--- | :--- | :--- |
| **Chat** | `assistantActions.sendMessage` | Conversational Markdown + multimodal image input | Standard chat bubble with Markdown formatting |
| **Analyze** | `analyzerActions.analyzeOutfitForAssistant` | Strict `application/json` schema + `sanitizeAnalysisResult` | Interactive `AnalyzerResult` card (linked via `messages.analysisId`) |
| **Recommend** | `recommendationActions.recommendOutfitForAssistant` | Strict `application/json` array (1–3 looks) + `sanitizeRecommendationResult` | Interactive `RecommendationResult` cards (linked via `messages.recommendationId`) |

### 3. Bounded Chat History & 30-Message Long-Term Memory

To keep every user's single continuous conversation fast without losing long-term style preferences, `convex/assistant.js` and `convex/assistantActions.js` implement a **two-tier bounded memory window**:

```text
[ New Message Saved ] ──▶ messageCount % 30 === 0 ?
                               │
                               ├── Yes ──▶ ctx.scheduler.runAfter(0, generateSummaryAction)
                               │            Compresses ONLY that 30-msg chunk (e.g. 1–30, 31–60)
                               │            into a <150-word bulleted profile in `conversationSummaries`
                               │            (runs asynchronously, zero user quota cost)
                               │
                               └── Every Turn ──▶ getConversationContext()
                                                   Feeds Gemini:
                                                   • Up to 3 most recent summaries
                                                   • Up to 30 most recent raw messages
```

### 4. Clerk + Convex Identity, Storage & Quota Integration

- **JWT & Role Sync:** [`ConvexClientProvider.jsx`](instatry/components/providers/ConvexClientProvider.jsx) bridges Clerk sessions with Convex (`ConvexProviderWithClerk`), verified by [`convex/auth.config.ts`](instatry/convex/auth.config.ts). On sign-in, `users.getOrCreateCurrentUser` syncs the user record and checks `ADMIN_EMAILS` server-side to grant `role: "admin"`.
- **Direct-to-Convex Media Storage (`_storage`):** Images uploaded in Chat, Analyze, or Recommend modes go directly to Convex File Storage via short-lived upload URLs (`generateUploadUrl`), keeping binary payloads off Next.js.
- **Workload-Isolated AI Registry (`convex/aiConfig.js`):** Model IDs, prompts, `generationConfig`, context limits, and plan quotas (`free`, `paid`, `admin.unlimited`) are centralized in `AI_CONFIG`, with separate API key resolution (`resolveApiKey`) for image vs. chat workloads.

### 5. Serverless Static Export & Firebase Hosting CI/CD

- **Build Pipeline:** `npm run build` executes `next build && node prepare-export.mjs`, assembling a self-contained static bundle in `instatry/out/` with SPA fallback routing configured in [`instatry/firebase.json`](instatry/firebase.json).
- **Automated Deploys:** Pushing to `main` triggers [`.github/workflows/firebase-hosting-merge.yml`](.github/workflows/firebase-hosting-merge.yml), which builds the static bundle with repository secrets and deploys live to `https://instatry-app.web.app/`. Pull requests trigger preview channels via [`.github/workflows/firebase-hosting-pull-request.yml`](.github/workflows/firebase-hosting-pull-request.yml).

---

## 🛠️ Technical Challenges & Creative Solutions

#### 1. Atomic AI Quota Reservation & Rollback (`convex/usage.js`)

- **The Problem:** Checking a user's daily quota before an external AI call and incrementing the counter afterward is vulnerable to race conditions (double-clicks, parallel tabs) and unfairly penalizes users if the Gemini API fails mid-flight.
- **The Solution:** Every AI action calls `reserveUsage` inside a serializable Convex mutation *before* contacting Gemini. It computes UTC-aligned period windows (`hour`, `day`, `month`), validates plan limits from `AI_CONFIG.plans`, increments the counter immediately, and issues a `usageReservations` token. On success, `consumeReservation` finalizes it; on any error, `rollbackReservation` idempotently restores the credit.

#### 2. Bounded Continuous Memory via 30-Message Independent Summaries (`convex/assistant.js`, `convex/assistantActions.js`)

- **The Problem:** Sending an entire multi-session chat history to Gemini increases latency and token cost linearly, while recursive "summarize-the-summary" approaches gradually distort user preferences.
- **The Solution:** Whenever a conversation reaches a multiple of 30 messages (`newMessageCount % 30 === 0`), `ctx.scheduler.runAfter(0, ...)` triggers `generateSummaryAction` asynchronously without consuming user quota. Each summary compresses *only* its own 30-message chunk (`1–30`, `31–60`, etc.) into a `<150`-word bulleted fashion profile. On every new turn, `getConversationContext` feeds Gemini at most the **3 most recent summaries** plus up to **30 unsummarized recent messages**.

#### 3. Idempotent Request Locking & Orphan Blob Cleanup (`assistantRequests`)

- **The Problem:** Network retries or rapid submissions in a single continuous chat thread can create duplicate assistant responses or leave orphaned uploaded images in Convex Storage when a request fails.
- **The Solution:** Each assistant submission generates a client `requestId` (`crypto.randomUUID()`). `claimRequest` enforces a single-active-generation lock per user, returns cached responses if retried after completion, and deletes uncommitted `_storage` blobs if generation fails mid-flight.

#### 4. Bias-Controlled Structured JSON Validation (`convex/aiConfig.js`, `convex/analyzerActions.js`, `convex/recommendationActions.js`)

- **The Problem:** LLMs can occasionally return malformed JSON, wrap output in Markdown fences, or let subjective appearance bias leak into fashion scores.
- **The Solution:** Both the Outfit Analyzer and Recommendation Engine run Gemini in `application/json` mode with explicit system rules prohibiting appearance, body, or socioeconomic judgment, followed by defensive server-side sanitizers (`sanitizeAnalysisResult`, `sanitizeRecommendationResult`) before writing to Convex.

---

## 📁 Project Directory Structure

```text
Insta-Try-The-Fitting-Room-in-Your-Pocket/
├── 📁 .github/workflows/                 # Firebase Hosting CI/CD workflows
├── 📄 README.md                          # Project documentation
└── 📁 instatry/                          # Main Next.js + Convex application
    ├── ⚙️ firebase.json                  # Firebase Hosting config (serves out/)
    ├── ⚙️ next.config.mjs                # Next.js config (React Compiler & image domains)
    ├── 📜 prepare-export.mjs             # Post-build static export assembler
    ├── 🔒 proxy.ts                       # Clerk authentication middleware
    ├── 📋 package.json                   # Dependencies & npm scripts
    ├── 📁 app/                           # Next.js App Router pages
    │   ├── 📄 layout.jsx                 # Root layout, fonts, ConvexClientProvider & SiteBanner
    │   ├── 📄 page.jsx                   # Public landing page
    │   ├── 🎨 globals.css                # Tailwind v4 theme & glassmorphic utilities
    │   ├── 📁 sign-in/ & sign-up/        # Clerk authentication routes
    │   ├── 📁 instatry/                  # Authenticated app routes
    │   │   ├── 📄 assistant/page.jsx     # Unified AI Fashion Assistant (Chat/Analyze/Recommend)
    │   │   ├── 📄 try-on/page.jsx        # Virtual Try-On route
    │   │   ├── 📄 dashboard/page.jsx     # Redirects to /instatry/assistant
    │   │   ├── 📄 collections/page.jsx   # Collections shell
    │   │   └── 📄 history/page.jsx       # Try-On history shell
    │   └── 📁 admin/                     # Admin portal (page.jsx + analytics/usage/users scaffolds)
    ├── 📁 components/                    # Shared layout, providers & UI primitives
    │   ├── 📁 layout/                    # SiteBanner, AppShell, Header, AppHeader, BottomNav, Footer
    │   ├── 📁 providers/                 # ConvexClientProvider (Clerk + Convex sync)
    │   ├── 📁 common/                    # GlassCard, SectionHeading
    │   └── 📁 ui/                        # Button, Badge, Notification
    ├── 📁 features/                      # Domain feature modules
    │   ├── 📁 assistant/                 # FashionAssistant, Sidebar, Composer, ModeSelector, Cards
    │   ├── 📁 analyzer/                  # AnalyzerResult & structured outfit display components
    │   ├── 📁 tryon/                     # Try-On UI, upload workflow & navigation data
    │   ├── 📁 homepage/                  # Landing page sections & data
    │   ├── 📁 collections/               # Collections feature shell
    │   ├── 📁 dashboard/                 # Legacy dashboard shell
    │   └── 📁 admin/                     # Admin feature module
    ├── 📁 convex/                        # Convex backend (schema, queries, mutations, Node actions)
    │   ├── 📄 schema.js                  # 12-table indexed database schema
    │   ├── ⚙️ aiConfig.js                # Centralized models, prompts, quotas & resolveApiKey
    │   ├── 🔒 auth.config.ts             # Clerk JWT issuer configuration
    │   ├── 📄 users.js                   # User sync & ADMIN_EMAILS role assignment
    │   ├── 📄 usage.js                   # Atomic quota reservation & rollback engine
    │   ├── 📄 assistant.js / assistantActions.js
    │   ├── 📄 outfitAnalyses.js / analyzerActions.js
    │   ├── 📄 recommendations.js / recommendationActions.js
    │   ├── 📄 tryOns.js / tryonActions.js
    │   └── 📄 admin.js                   # Admin-gated stats & user queries
    └── 📁 public/                        # Static assets (Logo.png, hero images, SVGs)
```

---

## 🔄 Application Workflow & AI Pipeline

1. **Explore & Authenticate:** Visitors land on `/` and see the permanent status banner (`SiteBanner`) across all pages. Signing in via Clerk (`/sign-in` or `/sign-up`) redirects to `/instatry/assistant` and syncs the user record in Convex (`users`).
2. **Use the Unified AI Fashion Assistant (`/instatry/assistant`):**
   - **Chat Mode:** Sends conversation history (up to 3 summaries + 30 recent messages) and an optional image to `assistantActions.sendMessage`.
   - **Analyze Mode:** Uploads an outfit photo to Convex Storage (`_storage`) and runs `analyzerActions.analyzeOutfitForAssistant`, rendering an inline `AnalyzerResult` score card.
   - **Recommend Mode:** Sends a prompt and/or reference image to `recommendationActions.recommendOutfitForAssistant`, rendering inline `RecommendationResult` look cards.
3. **Admin Overview (`/admin`):** Users whose verified Clerk email is in `ADMIN_EMAILS` receive `role: "admin"` with unlimited AI quota and access to platform metrics.

---

## 🚀 Quickstart & Installation

### Prerequisites

- **Node.js** 18+ and **npm**
- A [Clerk](https://clerk.com/) account (for authentication & JWT issuer domain)
- A [Convex](https://www.convex.dev/) project
- A Google Gemini API key with access to `gemini-3.1-flash-lite` (and `gemini-2.5-flash-image` if enabling Try-On)

### 1. Clone the Repository

```bash
git clone https://github.com/KRUMER2023/Insta-Try-The-Fitting-Room-in-Your-Pocket.git
cd Insta-Try-The-Fitting-Room-in-Your-Pocket/instatry
```

### 2. Environment Configuration

Create `instatry/.env.local` for Next.js and set the corresponding server-side variables in your Convex deployment:

```env
# Convex & Clerk
NEXT_PUBLIC_CONVEX_URL=your_convex_deployment_url
NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY=your_clerk_publishable_key
CLERK_SECRET_KEY=your_clerk_secret_key
CLERK_JWT_ISSUER_DOMAIN=your_clerk_jwt_issuer_domain

# Gemini API Keys (resolved in convex/aiConfig.js)
GEMINI_CHAT_API_KEY=your_gemini_chat_api_key
GEMINI_IMAGE_API_KEY=your_gemini_image_api_key

# Optional comma-separated admin email allowlist
ADMIN_EMAILS=you@example.com
```

### 3. Install Dependencies

```bash
npm install
```

### 4. Run Convex & Next.js Development Servers

In a first terminal (inside `instatry/`):

```bash
npx convex dev
```

In a second terminal (inside `instatry/`):

```bash
npm run dev
```

### 5. Access the Application

- **Local App:** `http://localhost:3000`
- **AI Fashion Assistant:** `http://localhost:3000/instatry/assistant`
- **Static Export Build (Firebase Hosting):**
  ```bash
  npm run build
  ```
  Runs `next build` followed by `node prepare-export.mjs` to output the `out/` bundle.

---

## 📄 License

This repository does not currently include a `LICENSE` file (`"private": true` in `instatry/package.json`). All rights remain with the repository author unless a license is added.

---

