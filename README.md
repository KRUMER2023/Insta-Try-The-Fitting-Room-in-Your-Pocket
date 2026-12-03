# InstaTry : The Fitting Room in Your Pocket

**My AI-Powered Virtual Try-On, Outfit Analyzer & Personal Fashion Assistant Platform**

InstaTry is a full-stack, AI-driven fashion web application that I designed and developed to bring the fitting room and personal stylist experience directly to a user's screen. Built with Next.js 16, Clerk, Convex, and Google Gemini multimodal AI, it lets users virtually try on garments on their own photo in seconds, get structured fashion critiques inside an interactive chat workspace, and receive tailored outfit recommendations backed by persistent long-term style memory.

---

## Why InstaTry?

Online shopping and daily outfit planning share a frustrating gap: you rarely know how a garment will actually look on *you* before buying it, and generic fashion advice forgets your wardrobe and preferences the moment you close a tab. I built InstaTry to solve both problems in one cohesive workspace. Instead of forcing users to bounce between disconnected tools, I combined photorealistic 9:16 virtual try-on generation with a unified, stateful AI Fashion Assistant that remembers a user's style profile across sessions while keeping AI context fast and bounded.

---

## Key Features

- **AI Virtual Try-On (`/instatry/try-on`)**: Upload a personal photo and a garment image to generate a photorealistic 9:16 portrait composite using Google's `gemini-2.5-flash-image` model. My prompt pipeline instructs the model to preserve the user's face, pose, body proportions, and background while warping and blending only the target garment.
- **Unified AI Fashion Assistant (`/instatry/assistant`)**: Rather than splitting chat, outfit analysis, and recommendations across separate disjointed pages, I consolidated all three into a single continuous-conversation workspace featuring a collapsible sidebar (`AssistantSidebar`), Markdown rendering, single-image attachments, and a live 3-mode switcher (`AssistantModeSelector`):
  - **Chat Mode**: Conversational styling, color pairing, and occasion advice powered by `gemini-3.1-flash-lite` (with optional outfit photo attachments).
  - **Analyze Mode**: Runs my structured visual fashion-analysis engine (`analyzeOutfitForAssistant`) on an uploaded outfit image (plus optional user direction) and embeds an interactive `AnalyzerResult` dashboard card directly in the chat feed—complete with a weighted 0–100 score ring, primary/secondary style badge, dominant color swatches, detected clothing items, strengths, improvements, suitable occasions, and styling suggestions.
  - **Recommend Mode**: Generates 1–3 structured outfit recommendations (`recommendOutfitForAssistant`) from a text prompt, a reference image, or both, rendering rich `RecommendationResult` cards inline with piece-by-piece breakdowns, styling tips, and occasion tags.
- **One Continuous Conversation with Bounded Long-Term Memory**: Every user has a single persistent fashion conversation created lazily on their first message. Every 30 messages, a background Convex job compresses that block into an independent, non-cumulative fashion-profile summary so the assistant retains likes, dislikes, owned items, and past decisions without blowing up the prompt window.
- **Atomic AI Quota & Concurrency Protection**: Daily usage limits (`free` vs. `paid` tiers, with unlimited access for admins) are enforced server-side via atomic reservations (`reserveUsage`) that roll back automatically if an AI call fails—ensuring users never lose credits to network or API errors.
- **Role-Based Admin Portal (`/admin`)**: Includes automatic server-side admin role synchronization via `ADMIN_EMAILS` and a protected overview dashboard displaying live registered user counts, plan breakdowns, try-on success/failure metrics, and outfit analysis totals.
- **Dark-Luxury Landing Showcase (`/`)**: A custom-designed landing experience with obsidian and crimson glassmorphic styling, interactive comparison sections, workflow walkthroughs, and style galleries.

---

## Tech Stack & Architecture

I engineered InstaTry around a reactive client-server split where Clerk handles identity, Convex acts as the real-time database, file storage, and serverless Node runtime, and Google Gemini handles multimodal generation and reasoning:

- **Frontend Framework**: Next.js `16.3.4` (App Router), React `19.2.8` with React Compiler (`babel-plugin-react-compiler`)
- **Styling & UI**: Tailwind CSS v4 (`@tailwindcss/postcss`), custom crimson/obsidian glassmorphic design system (`#08080A`, `#E5194B`, `#D90429`), `Inter`, `Space Grotesk`, and `Geist` typography
- **Authentication**: Clerk (`@clerk/nextjs`) with middleware route handling (`proxy.ts`) and JWT verification in Convex (`convex/auth.config.ts`)
- **Backend, Database & Storage**: Convex (`convex`) with a 12-table indexed schema (`convex/schema.js`), reactive `useQuery` subscriptions, Convex File Storage for uploaded/generated images, and `"use node"` serverless actions
- **AI Models (`@google/generative-ai`)**:
  - `gemini-2.5-flash-image` for Virtual Try-On image composition (isolated to `GEMINI_IMAGE_API_KEY`)
  - `gemini-3.1-flash-lite` for AI Fashion Assistant chat, structured JSON Outfit Analysis, Recommendations, and background summarization (isolated to `GEMINI_CHAT_API_KEY`)
- **Static Export & Hosting**: Custom `prepare-export.mjs` bundler and `firebase.json` configured for Firebase Hosting (`out/`)

---

## Installation & Setup

### Prerequisites
- Node.js 18+ and npm
- A [Clerk](https://clerk.com/) account (for authentication & JWT issuer domain)
- A [Convex](https://www.convex.dev/) project
- Google Gemini API key(s) with access to `gemini-2.5-flash-image` and `gemini-3.1-flash-lite`

### Setup Instructions

1. **Clone the repository:**
   ```bash
   git clone https://github.com/yourusername/Insta-Try-The-Fitting-Room-in-Your-Pocket.git
   cd Insta-Try-The-Fitting-Room-in-Your-Pocket/instatry
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Configure environment variables:**
   Create `.env.local` inside `instatry/` (and configure corresponding server variables in your Convex dashboard):
   ```env
   # Convex & Clerk
   NEXT_PUBLIC_CONVEX_URL=your_convex_deployment_url
   NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY=your_clerk_publishable_key
   CLERK_SECRET_KEY=your_clerk_secret_key
   CLERK_JWT_ISSUER_DOMAIN=your_clerk_jwt_issuer_domain

   # Gemini API Keys (separated by workload in convex/aiConfig.js)
   GEMINI_IMAGE_API_KEY=your_gemini_image_api_key
   GEMINI_CHAT_API_KEY=your_gemini_chat_api_key

   # Optional comma-separated admin email allowlist
   ADMIN_EMAILS=you@example.com
   ```

4. **Start Convex & Next.js development servers:**
   In one terminal (inside `instatry/`):
   ```bash
   npx convex dev
   ```
   In a second terminal (inside `instatry/`):
   ```bash
   npm run dev
   ```

5. **Build static export bundle (for Firebase Hosting):**
   ```bash
   npm run build
   ```
   This runs `next build` followed by `node prepare-export.mjs` to assemble the `out/` bundle.

---

## How to Use

1. **Explore & Sign In:** Open `http://localhost:3000` to browse the landing page, then click **Sign In** or **Try Now** to authenticate via Clerk. Your user profile is automatically synced to Convex on login.
2. **Virtually Try On Outfits:** Navigate to `/instatry/try-on`, upload a clear front-facing photo of yourself and a garment image, and click **Generate**. Watch the live reactive result stage update once `gemini-2.5-flash-image` finishes compositing your 9:16 preview.
3. **Chat with the AI Fashion Assistant:** Open `/instatry/assistant` to start your continuous style thread.
   - Use **Chat** mode for everyday styling questions (with or without an image).
   - Switch to **Analyze** mode, attach an outfit photo, optionally add a focus prompt (e.g., *"Is this suitable for a business meeting?"*), and receive an embedded score card.
   - Switch to **Recommend** mode with a prompt and/or reference image to receive structured look cards you can follow up on in the same conversation.
4. **Admin Overview (Admins Only):** If your verified Clerk email is listed in `ADMIN_EMAILS`, visit `/admin` to view platform-wide user, try-on, and analysis metrics with unlimited AI quota enabled.

---

## Under the Hood (For Developers)

What makes InstaTry's architecture special is how I solved **AI cost control, concurrency, and long-term memory** entirely within Convex without needing an external vector database or Redis cache:

1. **Atomic Quota Reservation & Rollback (`convex/usage.js`)**:
   Instead of checking usage and incrementing after an AI call (which breaks under double-clicks or parallel tabs), every AI action first calls `reserveUsage` inside a serializable Convex mutation. It computes UTC-aligned period windows (`hour`, `day`, `month`), validates plan limits from `convex/aiConfig.js` (`free`: 5 try-ons, 5 analyses, 10 recommendations, 20 chats/day; `paid`: 50/50/100/200/day; `admin`: bypassed), increments the counter, and issues a `usageReservations` token. If Gemini succeeds, `consumeReservation` finalizes it; if anything fails, `rollbackReservation` idempotently restores the user's credit.

2. **Bounded Continuous Memory via 30-Message Independent Summaries (`convex/assistant.js`, `convex/assistantActions.js`)**:
   Sending a user's entire chat history to Gemini scales poorly. Instead, I implemented a two-tier memory window:
   - Every time a conversation hits a multiple of 30 messages (`newMessageCount % 30 === 0`), `ctx.scheduler.runAfter(0, ...)` triggers `generateSummaryAction` asynchronously without consuming user quota.
   - Each summary compresses *only* its own 30-message chunk (`1–30`, `31–60`, etc.) into a `<150`-word fashion profile—non-cumulative by design so summaries never bloat.
   - On every new turn, `getConversationContext` feeds Gemini at most the **3 most recent summaries** plus up to **30 unsummarized recent messages**, keeping context tightly bounded forever.

3. **Idempotent Request Locking & Orphan Cleanup (`assistantRequests`)**:
   Every assistant submission generates a client `requestId` (`crypto.randomUUID()`). `claimRequest` enforces a single-active-generation lock per user to prevent race conditions in the conversation timeline, returns cached responses if retried after completion, and deletes uncommitted Convex Storage blobs if a request fails mid-flight.

4. **Strict Bias-Controlled Structured JSON Validation (`convex/aiConfig.js`, `convex/analyzerActions.js`, `convex/recommendationActions.js`)**:
   Both the Outfit Analyzer and Recommendation Engine run Gemini in `application/json` mode with exhaustive system prompts prohibiting appearance/body/wealth bias, followed by defensive server-side sanitizers (`sanitizeAnalysisResult`, `sanitizeRecommendationResult`) before persisting to Convex.

---

## File Structure

All application source code lives inside `instatry/`, organized by route, feature module, shared UI, and Convex backend:

```text
Insta-Try-The-Fitting-Room-in-Your-Pocket/
└── instatry/
    ├── proxy.ts                      # Clerk authentication middleware
    ├── next.config.mjs               # Next.js config (React Compiler & image domains)
    ├── prepare-export.mjs            # Post-build static export assembler for out/
    ├── firebase.json                 # Firebase Hosting configuration
    ├── package.json                  # Dependencies & scripts
    ├── app/                          # Next.js App Router pages
    │   ├── layout.jsx                # Root layout, fonts & ConvexClientProvider
    │   ├── page.jsx                  # Public landing page entry
    │   ├── globals.css               # Tailwind v4 theme & glassmorphic utilities
    │   ├── sign-in/[[...sign-in]]/   # Clerk Sign-In route
    │   ├── sign-up/[[...sign-up]]/   # Clerk Sign-Up route
    │   ├── instatry/                 # Main authenticated app routes
    │   │   ├── try-on/page.jsx       # Virtual Try-On page
    │   │   ├── assistant/page.jsx    # Unified AI Fashion Assistant page
    │   │   ├── dashboard/page.jsx    # User Dashboard route
    │   │   ├── collections/page.jsx  # Saved Collections route
    │   │   └── history/page.jsx      # Try-On History route
    │   └── admin/                    # Admin portal routes
    │       ├── page.jsx              # Live Admin Overview dashboard
    │       ├── analytics/page.jsx    # Analytics sub-route (scaffold)
    │       ├── usage/page.jsx        # Usage metrics sub-route (scaffold)
    │       └── users/page.jsx        # User management sub-route (scaffold)
    ├── features/                     # Modular domain features
    │   ├── homepage/                 # Landing page sections & data
    │   ├── tryon/                    # Virtual Try-On UI & upload workflow
    │   ├── assistant/                # Chat workspace, sidebar, composer & recommendation cards
    │   ├── analyzer/                 # Structured Outfit Analysis cards & prompts
    │   ├── dashboard/                # Dashboard feature shell
    │   ├── collections/              # Collections feature shell
    │   └── admin/                    # Admin feature module
    ├── components/                   # Shared layout, providers & UI primitives
    │   ├── layout/                   # AppShell, AppHeader, Header, Footer, BottomNav, TopLeftLogo
    │   ├── providers/                # ConvexClientProvider (Clerk + Convex sync)
    │   ├── common/                   # GlassCard, SectionHeading
    │   └── ui/                       # Button, Badge, AuthNotification
    ├── convex/                       # Convex database schema, queries, mutations & Node actions
    │   ├── schema.js                 # 12-table database schema
    │   ├── aiConfig.js               # Centralized AI models, prompts, plan limits & key resolver
    │   ├── auth.config.ts            # Clerk JWT provider configuration
    │   ├── users.js                  # Identity helpers & automatic admin role sync
    │   ├── usage.js                  # Atomic quota reservation & rollback engine
    │   ├── tryOns.js / tryonActions.js           # Virtual Try-On storage & Gemini image action
    │   ├── outfitAnalyses.js / analyzerActions.js# Outfit Analyzer DB & Gemini JSON action
    │   ├── recommendations.js / recommendationActions.js # Recommendations DB & action
    │   ├── assistant.js / assistantActions.js    # Continuous chat, locking & 30-msg summaries
    │   └── admin.js                  # Admin-gated platform stats & user queries
    └── public/                       # Static assets (Logo.png, hero images, SVGs)
```

---

## TODO's :

While the core AI engines (Virtual Try-On, Unified AI Fashion Assistant with Chat/Analyze/Recommend modes, Bounded Memory, Atomic Quotas, and Admin Overview) are fully operational, I am actively building out the remaining user management views on top of the existing Convex schema:

- **Full Dashboard Hub (`/instatry/dashboard`)**: Surface recent try-on previews, latest outfit score summaries, and live daily credit meters.
- **Collections & Favorites UI (`/instatry/collections`)**: Connect interactive wardrobe boards to the `collections` and `collectionItems` tables already defined in `convex/schema.js`.
- **Try-On History Gallery (`/instatry/history`)**: Render a filterable visual gallery of past virtual try-ons using `api.tryOns.getUserTryOns`.
- **Extended Admin Sub-Pages (`/admin/analytics`, `/admin/usage`, `/admin/users`)**: Expand the admin portal with per-feature usage charts and user directory controls backed by `api.admin.getUsersList`.

---

# Next Build Will Expand **Wardrobe Collections**, **Visual History Galleries**, and **Full Admin Analytics** — Stay Connected
