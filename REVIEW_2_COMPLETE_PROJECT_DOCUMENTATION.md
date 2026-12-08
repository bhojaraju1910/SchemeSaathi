# SchemeSaathi — Complete Project & Review 2 Technical Documentation

> **Purpose of This Document:** Comprehensive, non-confidential technical reference explaining **everything** about the **SchemeSaathi** web application—what it solves, its full architecture, frontend and backend mechanics, database design, deterministic eligibility engine, AI chatbot integration, SDG alignment, complete implementation walkthrough, and testing—specifically structured so you can directly generate your **Review 2 Writeup / Answer Script**, **Presentation (PPT)**, and **Viva Explanations**.
>
> **Confidentiality Guarantee:** All secrets, API keys, database connection strings, deployment URLs, account credentials, and private hosting identifiers have been intentionally omitted or replaced with `<placeholder>` markers so this file is safe to store in a public GitHub repository and share with AI writing tools.

---

## PART A — REVIEW 2 STRUCTURED WRITEUP OUTLINE

*(Mapped directly to every required section in your Review 2 rubric: Title, Problem Statement, Objectives, Methods [Frontend, Backend, AI Tool Usage], Architecture & Flow Diagrams, SDG Mapping, Complete Implementation Walkthrough, Conclusion, and Future Enhancements.)*

---

### 1. Title

**SchemeSaathi: A Privacy-First, Multilingual AI-Assisted Welfare Scheme Discovery & Eligibility Platform for Indian Families**  
*(Localized brand titles: **ಸ್ಕೀಮ್‌ಸಾಥಿ** [Kannada] · **स्कीमसाथी** [Hindi] · **స్కీమ్‌సాథీ** [Telugu])*

---

### 2. Problem Statement

Millions of eligible Indian citizens—particularly senior citizens, low-income households, students, women heads of households, small farmers, and persons with disabilities—miss out on Central and State government social-protection benefits due to four systemic barriers:

1. **Fragmented Welfare Portals:** Central schemes and State-specific welfare programs (such as Karnataka and Andhra Pradesh initiatives) live across separate government websites with inconsistent layouts and terminology.
2. **Opaque Eligibility Rules:** Official notifications are often published as dense legal or bureaucratic documents, leaving citizens unsure *why* they qualify or fail to qualify for a program.
3. **Language Barriers:** Many digital portals default to English or formal administrative phrasing, limiting accessibility for citizens more comfortable in regional Indian languages (**Kannada**, **Hindi**, and **Telugu**).
4. **Privacy & Data-Collection Friction:** Existing third-party aggregators frequently force citizens to enter sensitive personal identifiers (Aadhaar numbers, PAN cards, bank account numbers, or mobile numbers) before showing whether a scheme is even relevant.

---

### 3. Objectives

1. **Zero-Sensitive-PII Discovery:** Enable households to discover potentially relevant Central, Karnataka, and Andhra Pradesh welfare schemes using only broad, non-identifying household attributes (age, state, income bracket, beneficiary group, occupation, and family size)—never requesting Aadhaar, PAN, bank, or phone numbers.
2. **Explainable Deterministic Eligibility Matching:** Implement a transparent rule engine (`gte`, `lte`, `eq`, `in`, `includesAny`) that classifies schemes into **High Match** (all rules met), **Medium Match** (requires user verification of missing/unconfirmed rules), or **Excluded**, while surfacing plain-language **reasons passed** and **items to confirm**.
3. **Full Four-Language Localization & Accessibility:** Deliver complete UI, scheme metadata, eligibility criteria, AI guidance, text-size scaling (`100%` / `112%` / `125%`), and browser voice readout across **English (`en`)**, **Kannada (`kn`)**, **Hindi (`hi`)**, and **Telugu (`te`)**.
4. **Catalog-Grounded Multilingual AI Assistant:** Integrate a floating conversational AI Welfare Guide powered by a server-side LLM (`@google/genai`) with structured JSON outputs and catalog-grounded retrieval so users can ask natural-language eligibility or document questions and jump directly to matching scheme pages.
5. **End-to-End Family Readiness & Administrative Governance:** Provide bookmarked shortlists, side-by-side scheme comparison (up to 3 schemes), interactive document checklists, portal click/application tracking, a Personal Welfare Dashboard, community feedback submission, and a Role-Based Access Control (RBAC) Admin Portal backed by **MongoDB**.

---

### 4. Methods Used

#### 4.1 Frontend Methods & Architecture (`React + TypeScript + Vite + Tailwind CSS`)

| Method / Technology | Implementation File(s) | How It Works |
| :--- | :--- | :--- |
| **Component SPA Framework** | `React 19`, `react-dom`, `TypeScript`, `src/App.tsx` | Modular functional components with route-level code splitting via `React.lazy()` and `<Suspense>` (`RouteLoader`) to keep initial bundle size fast. |
| **Client-Side Routing & Guards** | `react-router-dom v7`, `src/components/ProtectedRoute.tsx` | Manages public routes (`/`, `/schemes`, `/schemes/:id`, `/compare`, `/faq`, `/feedback`), authenticated user routes (`/profile`, `/recommendations`, `/saved`, `/dashboard`), and `adminOnly` routes (`/admin/*`). Unauthenticated or non-admin users are cleanly redirected. |
| **Editorial Design System** | `Tailwind CSS v4`, `src/index.css`, `index.html` | Custom CSS variable design tokens (`--navy: #14213D`, `--cream: #F4EDE0`, `--paper: #FBF7EF`, `--accent: #FF6B3D`) with script-aware typography (`Bricolage Grotesque`, `Instrument Serif`, `Noto Sans`, `Noto Sans Kannada`, `Noto Sans Devanagari`, `Noto Sans Telugu`). High-contrast accessibility (`outline: 2px solid var(--accent)` on `:focus-visible`, tabular numerals `.tabular-nums`, reduced-motion support). |
| **4-Language Runtime (`i18next`)** | `i18next`, `react-i18next`, `src/i18n/{en,kn,hi,te}.json`, `src/i18n/index.ts` | Switches entire UI reactively without page reload, persists selection in `localStorage` (`schemesaathi_lang`) and user profile (`PUT /api/profile`), and synchronizes `<html lang="en\|kn\|hi\|te">` so regional line-heights (`1.72` for Indic scripts) and script underline rules adjust automatically. |
| **Redesigned Language Selector UI** | `src/components/LanguageSelector.tsx`, `src/components/Navbar.tsx` | Uses a compact **Globe Dropdown Trigger** (`aria-haspopup="listbox"`, `Escape` & click-outside dismissal) in the sticky top bar showing native language names, script monogram tiles (`EN`, `ಕ`, `हि`, `తె`), English subtitles, and active checkmarks, paired with a touch-friendly **2x2 Language Grid** inside the mobile drawer (`390px` safe, zero horizontal overflow). |
| **Authentication State & Axios Interceptors** | `src/context/AuthContext.tsx`, `src/api/axios.ts` | Attaches `Authorization: Bearer <JWT>` automatically via Axios request interceptor, detects non-JSON HTML proxy responses via response interceptor, and supports demo/review fallback sessions when offline without compromising real account registration integrity. |
| **Session Caching & Offline Mirror Parity** | `src/utils/clientCache.ts`, `src/services/schemeMirrorService.ts`, `src/services/authMirrorService.ts` | Caches `/api/schemes/quick-catalog` and `/api/schemes` pages in `sessionStorage` (5-minute TTL) using `withTimeout(..., 4000)`. Pure TypeScript mirror functions replicate server filtering and eligibility rule parity if an API timeout occurs during browsing. |
| **Accessibility & Readiness Tools** | `src/utils/schemeTools.ts`, `src/context/CompareContext.tsx` | Pure tested helpers manage: root font scaling (`100%`/`112%`/`125%` via `ss_textsize`), up to 3-scheme side-by-side comparison (`ss_compare`), per-scheme document checklist persistence (`ss_checklist_<id>`), aggregate `Documents Ready` (`"x of y"`), Profile Strength (`0–5`), deterministic `Next best step` guidance, and native browser Web Speech API (`speechSynthesis`) voice readout on Scheme Details. |

#### 4.2 Backend Methods & Architecture (`Node.js + Express + MongoDB/Mongoose`)

| Method / Technology | Implementation File(s) | How It Works |
| :--- | :--- | :--- |
| **Unified Dev/Prod Express Factory** | `server.ts`, `api/index.ts`, `server/src/app.ts` | `createApp()` builds one Express application shared by both local/Cloud server (`server.ts` mounting Vite middlewares in dev or serving `dist/` static files in prod) and serverless hosting (`api/index.ts` + `vercel.json`). Guarantees JSON `404` responses for unknown `/api/*` routes. |
| **MongoDB Atlas + Resilience Layer** | `server/src/config/db.ts`, `server/src/models/index.ts`, `server/src/models/Suggestion.ts` | Connects via Mongoose (`maxPoolSize: 10`, `serverSelectionTimeoutMS: 5000`) with serverless global connection caching (`globalThis.__ssMongooseCache`) and a 15-second failure cooldown (`FAILURE_COOLDOWN_MS`). Auto-bootstraps seed schemes, criteria rules, and starter demo/admin records on first connection when collections are empty (`bootstrapMongoIfEmpty()`). Non-blocking middleware keeps read-only public catalog (`GET /api/schemes*`), health, AI chat, and demo sessions responsive (`200 OK`) if an external DB is temporarily unreachable, while rejecting non-demo production registration/writes honestly with `503`. |
| **Batch Query Caching (`schemeCache.ts`)** | `server/src/services/schemeCache.ts` | Eliminates N+1 database queries by loading all active `schemes` and matching `eligibilitycriterias` in **2 batch queries** (`find` + `$in`), joining them in memory with a 5-second burst cache (`CACHE_TTL_MS = 5000`) and single-flight deduplication (`inflightLoad`). Any admin write calls `invalidateSchemeCache()`. |
| **Deterministic Eligibility Engine** | `server/src/services/eligibilityEngine.ts` | Pure functional engine evaluating structured `Rule` objects (`field`, `op`, `value`, `required`, `label`) against a citizen profile across 5 operators (`gte`, `lte`, `eq`, `in`, `includesAny`). Separates **Excluded** (failed required rule), **High Match** (all rules passed), and **Medium Match** (missing/`unknown` fields requiring portal verification), sorted High-first. |
| **Authentication & RBAC** | `server/src/routes/auth.ts`, `server/src/middleware/auth.ts`, `server/src/middleware/requireRole.ts`, `server/src/utils/jwt.ts` | Hashes passwords with `bcryptjs` (`genSalt(10)`), issues 7-day `HS256` JWTs (`{ id, role }`), verifies tokens on protected routes while re-checking live user existence in MongoDB, and enforces `'admin'` role checks via `requireRole('admin')`. |
| **Input Validation & Security Hardening** | `helmet`, `cors`, `express-rate-limit`, `server/src/utils/rateLimitKey.ts`, `server/src/utils/suggestionValidation.ts` | Sets security HTTP headers (`helmet`), restricts origins (`cors`), throttles auth (`100 / 15 min`), AI chat (`30 / 15 min`), and feedback (`5 / 1 hr`) using proxy-safe IPv4/IPv6 key extraction (`app.set('trust proxy', 1)`), blocks NoSQL operator objects (`typeof === 'string'` checks), escapes search `$regex` metacharacters (`escapeRegex`), strips `<`/`>`/control characters, validates `http(s)://` URLs, and blocks spam via hidden honeypot fields (`honeypot`, `website`). |

#### 4.3 AI Tool & Integration Usage (`@google/genai` + Grounded Retrieval Pipeline)

SchemeSaathi integrates a **server-side, catalog-grounded AI Welfare Guide**—never exposing API keys to the frontend and never inventing fake schemes:

1. **Server-Side SDK Proxy (`/api/chat`):**
   - Frontend (`src/components/AiChatbot.tsx`) posts `{ message, language, history }` to `POST /api/chat` (automatically attaching the optional `Bearer` JWT if signed in).
   - Backend (`server/src/routes/chat.ts`) validates and sanitizes input via `validateChatPayload()` (max 800 characters per message, last 8 conversation turns, control-character stripping) and enforces IP rate limiting (`30 requests / 15 minutes`).
2. **Hybrid Retrieval-Augmented Context Builder (`buildCompactSchemeContext` in `server/src/utils/chatValidation.ts`):**
   - Loads active schemes (from MongoDB via `SchemeModel.findActiveForMatching()`, gracefully falling back to `loadSeedFallbackSchemes()` if MongoDB is temporarily offline).
   - Tokenizes user prompt + recent chat history across **4 scripts** using Unicode ranges: Latin (`a-z0-9`), Devanagari (`\u0900-\u097F`), Telugu (`\u0C00-\u0C7F`), and Kannada (`\u0C80-\u0CFF`).
   - Scores every scheme in the catalog against domain synonym maps (`CATEGORY_SYNONYMS` for agriculture, education, healthcare, housing, employment, women & child, senior citizens), localized scheme titles (`kn`/`hi`/`te`), verification status, and the signed-in user's non-PII `Profile` (`state`, `category`).
   - Passes the **Top 18 most relevant detailed schemes** plus a **compact single-line index of all active schemes** (`slug | title | category | level (state)`) into the prompt so the LLM has complete catalog awareness within a tight token budget.
3. **Structured JSON Generation & Dual-Model Failover (`server/src/services/aiChatService.ts`):**
   - Calls Google GenAI (`@google/genai`) with `responseMimeType: 'application/json'` and a strict `responseSchema` enforcing:
     - `reply` (plain-language guidance in the selected UI language: English, Kannada, Hindi, or Telugu)
     - `matchedSlugs` (up to 4 exact scheme slugs)
     - `followUps` (2–3 clickable next-step follow-up questions in the user's language)
   - Uses **`gemini-3.1-flash-lite`** as the primary low-latency model and automatically falls back to **`gemini-4-hydrogen`** (`ThinkingLevel.LOW`) if transient `429 RESOURCE_EXHAUSTED` or `503 UNAVAILABLE` responses occur.
4. **Post-Generation Anti-Hallucination Guard (`normalizeMatchedSlugs`):**
   - Every returned slug in `matchedSlugs` is checked against a `Set` of genuine active catalog slugs (`validSlugs`) before being hydrated into clickable scheme cards in the chat UI. Non-existent or hallucinated slugs are automatically discarded.
5. **Optional Non-PII Personalization:**
   - If a user is signed in, `POST /api/chat` reads non-sensitive demographics (`age`, `state`, `incomeRange`, `category`, `occupation`, `familySize`) from `profiles` to tailor guidance—while never transmitting email, name, or password data to the AI model.

---

### 5. Architecture & Flow Diagrams

#### 5.1 Overall Full-Stack & AI System Architecture

```mermaid
flowchart TB
    subgraph Client["CLIENT — React 19 SPA (Vite + Tailwind CSS v4)"]
        UI["Pages: Landing, Schemes, Details, Compare, FAQ, Feedback"]
        AuthUI["Protected Pages: Profile, Matches, Saved, Dashboard, Admin"]
        Lang["i18next (en / kn / hi / te) + Globe LanguageSelector"]
        BotUI["Floating AiChatbot Window (Bottom-Right)"]
        ClientCache["sessionStorage Cache (5-min TTL) + localStorage Checklists"]
        Axios["Axios REST Client (/api/* + Bearer JWT Interceptor)"]
    end

    subgraph Server["BACKEND — Node.js & Express.js REST API"]
        Sec["Helmet + CORS + Morgan + Rate Limiters (Auth / Chat / Feedback)"]
        AuthMW["JWT Auth & RBAC Middleware (auth + requireRole('admin'))"]
        Routes["Express Routers: /auth, /profile, /schemes, /saved, /applications, /feedback, /admin, /chat"]
        Engine["Eligibility Engine (gte, lte, eq, in, includesAny)"]
        Cache["In-Memory SchemeCache (5s TTL, Batch $in Deduplication)"]
        ChatSvc["AI Chat Service (Unicode Scoring + Dual-Model JSON Schema)"]
    end

    subgraph External["DATA & AI SERVICES"]
        Mongo[("MongoDB Atlas via Mongoose ODM\n(7 Collections)")]
        SeedFallback["Resilient Seed / Memory Fallback\n(Public Catalog & Demo Review)"]
        Gemini["@google/genai LLM API\n(Server-Side GEMINI_API_KEY)"]
    end

    UI --> Axios
    AuthUI --> Axios
    BotUI --> Axios
    Lang --> UI
    ClientCache -.-> UI
    Axios -->|HTTPS JSON| Sec --> AuthMW --> Routes

    Routes --> Engine
    Routes --> Cache
    Routes --> ChatSvc
    Cache --> Mongo
    Routes --> Mongo
    Routes -.->|Dev / Read-only / Demo Resilience| SeedFallback
    ChatSvc -->|Structured JSON Prompt| Gemini
```

#### 5.2 End-to-End Request & Eligibility Matching Sequence Flow

```mermaid
sequenceDiagram
    autonumber
    actor Citizen as User (Browser)
    participant SPA as React SPA (Axios + Context)
    participant API as Express REST API (/api/*)
    participant Engine as Eligibility Engine / AI Service
    participant DB as MongoDB Atlas (Mongoose)

    Note over Citizen,DB: Workflow 1 — Household Profile & Eligibility Recommendations
    Citizen->>SPA: Update household details on /profile (Age, State, Income, Category)
    SPA->>API: PUT /api/profile (Authorization: Bearer JWT)
    API->>API: auth middleware verifies JWT + validates age/income/categories
    API->>DB: Profile.findOneAndUpdate({ userId }, ..., { upsert: true })
    DB-->>API: Saved Profile document
    API-->>SPA: 200 OK Profile JSON

    Citizen->>SPA: Open /recommendations (My Matches)
    SPA->>API: POST /api/match (Bearer JWT)
    API->>DB: Profile.findOne({ userId }) + SchemeCache batch find ($in Criteria)
    DB-->>API: User Profile + Active Schemes & Rules
    API->>Engine: matchSchemes(profile, schemesWithRules)
    Engine-->>API: Ranked High/Medium MatchResult[] + reasons[] + missing[]
    API-->>SPA: 200 OK MatchResults
    SPA-->>Citizen: Render cards with Match Badge, rule explanations, and official links

    Note over Citizen,DB: Workflow 2 — AI Welfare Guide Query
    Citizen->>SPA: Ask question in English / ಕನ್ನಡ / हिन्दी / తెలుగు
    SPA->>API: POST /api/chat { message, language, history }
    API->>API: sanitizeChatText() + rateLimit (30/15m) + fetch active catalog & optional profile
    API->>Engine: buildCompactSchemeContext() -> @google/genai (JSON Schema)
    Engine-->>API: { reply, matchedSlugs (verified), followUps }
    API-->>SPA: 200 OK { reply, suggestedSchemes, followUps }
    SPA-->>Citizen: Render localized guidance + clickable scheme cards + follow-up chips
```

#### 5.3 Eligibility Rule Decision Flow

```mermaid
flowchart TD
    Start["Input: Citizen Profile + Active Scheme Rules[]"] --> Loop{"Evaluate each rule\n(gte / lte / eq / in / includesAny)"}
    Loop -->|Profile field missing or empty| Unknown["Result = 'unknown'\nAppend label to missing[]"]
    Loop -->|Condition satisfied| Pass["Result = true\nAppend label to reasons[]"]
    Loop -->|Condition failed| ReqCheck{"Is rule.required === true?"}
    ReqCheck -->|Yes| Exclude["Exclude Scheme Immediately"]
    ReqCheck -->|No optional rule| Continue["Ignore failure (no exclusion)"]
    Unknown --> More{"More rules?"}
    Pass --> More
    Continue --> More
    More -->|Yes| Loop
    More -->|No| EmptyRules{"rules.length === 0 OR\nany 'unknown' rule?"}
    EmptyRules -->|Yes| Medium["Classify as 'Medium Match'\n('Please confirm on official portal')"]
    EmptyRules -->|No (all rules true)| High["Classify as 'High Match'"]
    High --> Sort["Sort High before Medium\n(Tiebreak by reasons.length desc)"]
    Medium --> Sort
```

---

### 6. SDG Mapped (UN Sustainable Development Goals)

SchemeSaathi explicitly maps to and renders commitment to three United Nations Sustainable Development Goals (displayed in the Landing page and Footer):

| UN SDG | Official Goal Title | How SchemeSaathi Directly Contributes |
| :--- | :--- | :--- |
| **SDG 1** | **No Poverty** | Bridges the awareness gap between vulnerable households and financial safety-net schemes (old-age pensions, maternity cash transfers, free domestic electricity subsidies, housing assistance, and farmer income support), directly improving benefit uptake among low-income families. |
| **SDG 10** | **Reduced Inequalities** | Removes linguistic, digital, and socioeconomic barriers by supporting **four regional/national languages** (`English`, `ಕನ್ನಡ`, `हिन्दी`, `తెలుగు`), adjustable typography (`A-` / `A` / `A+`), browser voice readout, and targeted filtering for seniors, women, students, farmers, and persons with disabilities—without requiring sensitive IDs upfront. |
| **SDG 16** | **Peace, Justice and Strong Institutions** | Promotes **transparent, accountable public-service discovery** through explainable rule-by-rule eligibility reasons, explicit verification badges (`Verified` vs. `Verify on Official Site`), zero hidden data harvesting, and direct outlinks strictly to authorized `.gov.in` portals (`myScheme.gov.in`, `Seva Sindhu`, `Grama/Ward Sachivalayam`, `NSP`, `NHA`). |

---

### 7. Complete Implementation Details (How Everything Works)

#### 7.1 Complete Tech Stack Summary

| Layer | Technologies Used |
| :--- | :--- |
| **Frontend** | React 19 (`^19.0.1`), Vite 8 (`^8.3.0`), React Router DOM 7 (`^7.18.5`), TypeScript (`^7.0.2`), Tailwind CSS v4 (`^4.3.3`), Axios (`^1.21.1`), `i18next` (`^27.1.1`) & `react-i18next` (`^18.0.1`), `motion` (`^12.23.24`), custom inline SVG icons (`src/components/Icons.tsx`) |
| **Backend** | Node.js (ESM), Express.js (`^4.21.2`), `tsx` (`^4.21.0`), `dotenv`, `helmet` (`^8.3.0`), `cors`, `morgan`, `express-rate-limit` (`^8.7.4`), `jsonwebtoken` (`^9.0.3`), `bcryptjs` (`^3.0.3`) |
| **Database** | MongoDB Atlas + Mongoose ODM (`^9.12.1`) across 7 collections (`users`, `profiles`, `schemes`, `eligibilitycriterias`, `savedschemes`, `applications`, `suggestions`) |
| **AI Integration** | `@google/genai` (`^3.6.1`) via server-side `/api/chat` proxy (`gemini-3.1-flash-lite` primary + `gemini-4-hydrogen` fallback) |
| **Testing** | Node.js built-in test runner (`node:test` + `node:assert/strict` executed via `tsx --test`) — **44/44 unit & integration subtests passing** |

#### 7.2 Complete Frontend Pages & Functional Behavior (`17 Pages` in `src/pages/`)

1. **Landing Page (`Landing.tsx`, `/`):**
   - Dark editorial Navy + Warm Coral Glow hero with underlined highlight word (`AccentWord`), quick CTA ("Check in 1 minute"), and live "Potential matches" preview card.
   - Interactive **Quick Check Eligibility Preview**: Citizens adjust Age, State (`Karnataka`, `Andhra Pradesh`, `All`, etc.), Income Bracket, and Categories on the homepage; `runQuickCheck()` evaluates cached catalog rules instantly in the browser and previews the top 3 matches with progress rings.
   - Category Explorer (7 welfare categories), State/Central quick entry links, 3-step explanation (`01`–`03`), Flagship Schemes showcase, and SDG footer section.
2. **All Schemes Directory (`Schemes.tsx`, `/schemes`):**
   - Full-text search (`q`), category sidebar filter, government level (`Central` / `State`), and state filter (`Karnataka`, `Andhra Pradesh`, `Maharashtra`, `Tamil Nadu`, `Delhi`, `Uttar Pradesh`, `Kerala`, `All`), with server-side pagination (`12` per page).
   - Syncs filter parameters into URL search params (`?q=...&category=...&state=...&level=...&page=...`) and caches paginated responses in `sessionStorage` (`ss_cache_schemes_*`, 5-min TTL) with seamless client fallback (`queryHardcodedSchemes`) if offline.
3. **Scheme Details (`SchemeDetails.tsx`, `/schemes/:id`):**
   - Displays localized title, summary, benefits, government level, state, verification badge, and official apply/source `.gov.in` links (logging outbound clicks via `POST /api/applications/click` for signed-in users).
   - **Document Readiness Checklist**: Interactive checkboxes persisted per scheme in `localStorage` (`ss_checklist_<schemeId>`), showing readiness percentage.
   - **Voice Playback**: Uses browser `window.speechSynthesis` to read scheme title, summary, and benefits aloud in `en-IN`, `kn-IN`, `hi-IN`, or `te-IN`.
   - **Compare & Bookmark**: Add/remove from 3-scheme comparison tray or save to user's MongoDB shortlist (`POST /api/saved`).
4. **Side-by-Side Comparison (`Compare.tsx` + `CompareTray.tsx`, `/compare`):**
   - Persists up to 3 schemes in `localStorage` (`ss_compare`), renders a floating comparison tray across pages, and presents a structured side-by-side comparison matrix (level, state, category, benefits, required documents, official links).
5. **User Authentication (`Login.tsx`, `/login` & `Register.tsx`, `/register`):**
   - Registration (`POST /api/auth/register`) creates a user in `users` and initializes a default `profiles` document; login (`POST /api/auth/login`) returns a 7-day JWT stored in `localStorage` (`schemesaathi_token`).
   - Includes password visibility toggle and one-click Demo User / Admin Demo review controls on `/login`.
6. **Family Profile (`Profile.tsx`, `/profile` [Protected]):**
   - Updates age, annual income tier (`low`, `lower_middle`, `middle`, `high`), state, beneficiary categories (`senior_citizen`, `student`, `woman`, `farmer`, `disabled`, `child`, `general`), occupation, family size, and preferred language (`PUT /api/profile`), displaying live **Profile Strength** (`0–5` fields complete).
7. **Personalized Matches (`Recommendations.tsx`, `/recommendations` [Protected]):**
   - Calls `POST /api/match` to evaluate the saved profile against all active schemes and criteria rules, presenting ranked **High Match** and **Medium Match** cards with green checkmarks for satisfied rules and clear warnings for unconfirmed items.
8. **Saved Schemes & Tracker (`Saved.tsx`, `/saved` [Protected]):**
   - Lists user-bookmarked schemes (`GET /api/saved`), tracks each scheme's self-reported application status (`clicked`, `applied`, `not_applied` via `POST /api/applications/status`), and allows unbookmarking (`DELETE /api/saved/:schemeId`).
9. **Personal Welfare Dashboard (`Dashboard.tsx`, `/dashboard` [Protected]):**
   - Displays personalized household metrics (`Potential Matches`, `Saved Schemes`, `Documents Ready "x of y"`, `Portal Links Clicked`), **Next Best Step** guidance (`computeNextBestStep`), and top 3 matches without exposing raw internal database totals.
10. **Help & FAQ (`Faq.tsx`, `/faq`):**
    - Multilingual local FAQ assistant with keyword matching (`matchFaq` in `src/data/faqs.ts`) covering privacy, verification rules, official portals, and supported languages.
11. **Community Feedback (`Suggest.tsx`, `/feedback` & `/suggest`):**
    - Rate-limited form supporting missing scheme tips, feature ideas, and general feedback with client/server sanitization and spam honeypot protection.
12. **Administrator Workspace (`AdminSchemes.tsx`, `AdminSchemeForm.tsx`, `AdminSuggestions.tsx`, `AdminUsers.tsx`, `/admin*` [Admin Protected]):**
    - Full scheme + eligibility rule CRUD with a dynamic **Rule Builder** (`field`, `op`, `value`, `required`, `label`) and multilingual translation fields (`kn`, `hi`, `te`).
    - Feedback triage workflow (`new`, `planned`, `done`, `rejected`).
    - Registered user directory with non-admin cascade deletion (`users` + `profiles` + `savedschemes` + `applications`).

#### 7.3 MongoDB Database Collections & Schema Relationships (`7 Collections`)

| Collection | Primary Key | Foreign Keys / References | Indexes & Constraints | Purpose |
| :--- | :--- | :--- | :--- | :--- |
| **`users`** | `_id: ObjectId` | — | Unique index on `email` | Stores citizen/admin accounts, `bcrypt` `passwordHash`, `role` (`user`/`admin`), and `preferredLanguage` (`en`/`kn`/`hi`/`te`). |
| **`profiles`** | `_id: ObjectId` | `userId -> users._id` (1:1) | Unique index on `userId` | Stores non-PII household demographics (`age`, `incomeRange`, `state`, `category[]`, `occupation`, `familySize`). |
| **`schemes`** | `_id: ObjectId` | — | Unique index on `slug`; Compound `{ isActive, category, level, state }`; Text index `{ title, shortDescription }` | Stores Central, Karnataka, and Andhra Pradesh welfare schemes, `benefits[]`, `documentsRequired[]`, `.gov.in` links, verification status, and embedded `translations` (`kn`, `hi`, `te`). |
| **`eligibilitycriterias`** | `_id: ObjectId` | `schemeId -> schemes._id` (1:1) | Unique index on `schemeId` | Stores embedded `rules[]` array (`field`, `op`, `value`, `required`, `label`) evaluated by `eligibilityEngine.ts`. |
| **`savedschemes`** | `_id: ObjectId` | `userId -> users._id`, `schemeId -> schemes._id` (M:N) | Unique compound `{ userId: 1, schemeId: 1 }` | Prevents duplicate bookmarks per user and links saved lists via single batch `$in` lookup. |
| **`applications`** | `_id: ObjectId` | `userId -> users._id`, `schemeId -> schemes._id` (M:N) | Non-unique compound `{ userId: 1, schemeId: 1 }` | Logs outbound official portal clicks and user-updated statuses (`clicked`, `applied`, `not_applied`). |
| **`suggestions`** | `_id: ObjectId` | Optional `userId -> users._id` | Compound `{ status: 1, createdAt: -1 }` | Stores sanitized community feedback (`type`: `scheme` / `feature` / `other`) and admin review `status`. |

#### 7.4 Complete REST API Surface (`/api/*`)

- **System:** `GET /api/health` (storage mode & uptime status)
- **Auth (`100 req / 15m` limit):** `POST /api/auth/register`, `POST /api/auth/login`, `GET /api/auth/me`
- **Profile (JWT):** `GET /api/profile`, `PUT /api/profile`
- **Schemes & Matching:** `GET /api/schemes` (paginated search/filter), `GET /api/schemes/meta`, `GET /api/schemes/quick-catalog`, `GET /api/schemes/:id`, `POST /api/schemes/match` (JWT), `POST /api/match` (JWT)
- **User Actions & Dashboard (JWT):** `POST /api/saved`, `GET /api/saved`, `DELETE /api/saved/:schemeId`, `POST /api/applications/click`, `POST /api/applications/status`, `GET /api/dashboard/stats`
- **AI Assistant (`30 req / 15m` limit):** `POST /api/chat` (Catalog-grounded multilingual AI guidance + matched scheme cards + follow-up suggestions)
- **Feedback (`5 req / 1h` limit):** `POST /api/feedback` (and `/api/suggestions` alias)
- **Admin Portal (JWT + `admin` RBAC):**
  - `GET /api/admin/schemes`, `POST /api/admin/schemes`, `PUT /api/admin/schemes/:id`, `DELETE /api/admin/schemes/:id`
  - `PUT /api/admin/criteria/:schemeId`
  - `GET /api/admin/feedback`, `PATCH /api/admin/feedback/:id`, `DELETE /api/admin/feedback/:id` (plus `/suggestions` aliases)
  - `GET /api/admin/users`, `DELETE /api/admin/users/:id`

#### 7.5 Security & Confidentiality Controls Implemented

1. **Password Security:** `bcryptjs` with 10 salt rounds; `passwordHash` excluded from `UserModel.findAll()` projections and sanitized from all JSON API DTOs.
2. **Environment Variable Isolation:** Sensitive values (`MONGODB_URI`, `JWT_SECRET`, `GEMINI_API_KEY`) live strictly in server-side `.env` / hosting secret managers (never in `VITE_*` client variables or version control).
3. **NoSQL Injection & XSS Mitigation:** Auth endpoints enforce strict `typeof === 'string'` type checks (rejecting `{ "$gt": "" }` operator objects with `400`), search regexes escape metacharacters (`escapeRegex`), and feedback payloads strip `<`/`>`/control chars and validate `http://`/`https://` URLs.
4. **Abuse & CSRF/Origin Protection:** `helmet` security headers, origin-allowlisted `cors`, proxy-aware `express-rate-limit` (`trust proxy = 1`), and anti-bot honeypot rejection.

#### 7.6 Automated Verification & Testing Suite (`npm test`)

Running `npm test` executes `44` automated subtests across `5` test suites using Node's native test runner (`tsx --test`):

1. `server/tests/eligibilityEngine.test.ts` — Verifies all 5 operators (`gte`, `lte`, `eq`, `in`, `includesAny`), optional vs. required rules, High/Medium classification, sorting, empty-rule safety, and FAQ matching.
2. `server/tests/features.test.ts` — Verifies suggestion validation, honeypot spam rejection, URL/email checks, and character sanitization.
3. `server/tests/rateLimitKey.test.ts` — Verifies multi-hop proxy `X-Forwarded-For` / `Forwarded` IP parsing and IPv6 subnet normalization with Express `rateLimit`.
4. `server/tests/authAndAdminUsers.test.ts` — Verifies registration, duplicate prevention, NoSQL operator payload blocking, JWT RBAC (`403` for standard users on `/admin/users`), and admin user management protections.
5. `server/tests/chatValidation.test.ts`, `src/services/schemeMirrorService.test.ts`, `src/services/authMirrorService.test.ts`, `src/utils/schemeTools.test.ts` — Verify multilingual AI context retrieval (including Kannada, Hindi, and Telugu script tokenization), slug verification, client mirror/fallback filtering parity, checklist aggregation, and dashboard step recommendations.

---

### 8. Conclusion

**SchemeSaathi** demonstrates how modern full-stack web engineering (MERN with TypeScript), deterministic rule transparency, multilingual inclusivity, and responsible AI integration can work together to solve a real civic challenge in India. Instead of forcing families to surrender sensitive identity numbers or guess eligibility from scattered PDFs, SchemeSaathi provides explainable rule-level matches (`High` vs. `Medium`), interactive document readiness checklists, verified `.gov.in` outlinks, and a catalog-grounded AI assistant across **English**, **Kannada**, **Hindi**, and **Telugu**—backed by strict security controls, MongoDB persistence, and 44 passing automated tests.

---

### 9. Future Enhancements

1. **Bhashini API Integration:** Connect the Government of India's [Bhashini](https://bhashini.gov.in/) translation and voice API to expand support from 4 languages to all 22 scheduled Indian languages.
2. **Multilingual Voice-to-Text Input:** Add browser or server speech recognition inside the search bar and AI Welfare Guide so low-literacy or elderly citizens can ask questions by speaking in their regional dialect.
3. **Automated Gazette & Portal Monitoring:** Periodically check verified `.gov.in` portals for circular updates, deadlines, and benefit revisions, alerting administrators inside the `/admin` portal.
4. **Opt-In Notification Alerts (WhatsApp / Email):** Send opt-in alerts when new Central or State schemes matching a user's saved household profile are introduced.
5. **Distributed Cache & Integration CI:** Upgrade per-instance 5-second caching (`schemeCache.ts`) to Redis for multi-region serverless invalidation, add MongoDB Memory Server tests to CI, and migrate string IDs (`userId`, `schemeId`) to native `Schema.Types.ObjectId` references with replica-set transactions.
