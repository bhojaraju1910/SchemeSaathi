# SchemeSaathi (ಸ್ಕೀಮ್‌ಸಾಥಿ / स्कीमसाथी / స్కీమ్‌సాథీ)

> **A Privacy-First Social Protection Discovery Engine for Indian Families**

SchemeSaathi helps Indian households discover Central, Karnataka, and Andhra Pradesh government social-protection schemes they may be potentially eligible for. Designed for academic review and public welfare impact, it provides plain-language explanations of *why* each scheme was matched in **English**, **Kannada (ಕನ್ನಡ)**, **Hindi (हिन्दी)**, and **Telugu (తెలుగు)**, without collecting sensitive identifying information such as Aadhaar numbers, PAN, bank accounts, or phone numbers.

---

## 1. Key Features

- **Algorithmic Eligibility Engine**: Evaluates user profile rules using deterministic relational logic (`gte`, `lte`, `eq`, `in`, `includesAny`).
- **High vs. Medium Relevance Tiers**:
  - **High Match**: All required criteria are affirmatively satisfied.
  - **Medium Match**: No required criteria failed, but unconfirmed or missing fields require user self-verification.
  - **Exclusion**: Any failed mandatory rule immediately excludes the scheme.
- **Privacy By Design**: No Aadhaar, PAN, phone, or bank details collected. Income is provided as a broad bracket.
- **Full Four-Language Localization**: UI, navigation, scheme metadata, eligibility criteria, and speech playback in English, Kannada, Hindi, and Telugu with immediate language switching.
- **AI Welfare Guide**: Interactive chat assistant anchored cleanly at the bottom-right corner that answers scheme, eligibility, and required-document questions in the user's preferred language and links matching schemes directly.
- **Official Portal Outlinks**: Direct links to designated portals (such as [myScheme.gov.in](https://www.myscheme.gov.in/), Karnataka Seva Sindhu, and Andhra Pradesh Grama/Ward Sachivalayam).
- **Personal Welfare Dashboard & Comparison**: Bookmarked shortlist, side-by-side scheme comparison (up to 3 schemes), document readiness checklist, and portal click/application tracking.
- **Regional & Central Coverage**: Pre-seeded with verified Central Government, Karnataka State, and Andhra Pradesh State social-protection schemes across education, healthcare, housing, employment, women & child welfare, senior citizens, and agriculture.

---

## 2. Tech Stack

- **Frontend**: React 19, Vite 8, React Router 7, Tailwind CSS 4, `i18next` & `react-i18next`, custom inline SVG icons
- **Backend**: Node.js & Express.js REST API, JSON Web Tokens (JWT), `bcryptjs` password hashing, `helmet`, `cors`, `morgan`, `express-rate-limit`
- **Database**: MongoDB / Mongoose ODM (with controlled local/demo development fallback when an external database is unconfigured)
- **AI Integration**: Server-side AI assistant route (`/api/chat`) backed by `@google/genai` with deterministic catalog retrieval fallback
- **Testing**: Node.js native test runner (`tsx --test`) for eligibility rules, chat validation, security/rate-limiting, and mirror/fallback logic
- **Fonts**: `Bricolage Grotesque`, `Noto Sans`, `Noto Sans Kannada`, `Noto Sans Devanagari`, `Noto Sans Telugu`, and `Instrument Serif`

---

## 3. Architecture Diagram

```
+-----------------------------------------------------------------------------------+
|                                 CLIENT (React SPA)                                |
|  Navbar | Language Selector (en/kn/hi/te) | Scheme Cards | AI Guide Chat Window   |
|  Pages: Landing | Profile | Recommendations | Directory | Dashboard | Admin Portal|
+------------------------------------------+----------------------------------------+
                                           | HTTP / REST (JWT Bearer)
                                           v
+-----------------------------------------------------------------------------------+
|                                SERVER (Express.js)                                |
|  - Rate Limiter & Helmet Security Middleware                                      |
|  - JWT Authentication & RBAC (Role: User / Admin)                                 |
|  - API Endpoints (/api/auth, /api/profile, /api/schemes, /api/chat, /api/admin)   |
+---------------------+-------------------------------------+-----------------------+
                      |                                     |
                      v                                     v
+-------------------------------------+   +-----------------------------------------+
|     ELIGIBILITY ENGINE SERVICE      |   |       PERSISTENCE LAYER (Mongoose)      |
|  - evaluateRule(rule, profile)      |   |  - User & Profile Models                |
|  - matchSchemes(profile, schemes)   |   |  - Scheme & EligibilityCriteria Models  |
|  - Exclusion & High/Medium Sorting  |   |  - SavedScheme, Application, Feedback   |
|  - Reasons & Missing Generators     |   |  - MongoDB Atlas (or Local Instance)    |
+-------------------------------------+   +-----------------------------------------+
```

---

## 4. Getting Started Locally

### Prerequisites
- Node.js (v20 or v22 LTS recommended)
- npm (v9+)
- A MongoDB Atlas or local MongoDB connection URI (in non-production local development, omitting `MONGODB_URI` starts the app in local in-memory mode)

### Installation
Clone or navigate to the repository root:
```bash
# 1. Install dependencies
npm install

# 2. Configure environment variables locally (never commit .env files)
cp .env.example .env
```

### Environment Variables (`.env`)
Provide your own local secrets and connection strings in `.env` (`.env*` files are excluded via `.gitignore`):
```env
PORT=3000
NODE_ENV=development
MONGODB_URI="<your-mongodb-connection-uri>"
JWT_SECRET="<your-strong-random-jwt-secret>"
CLIENT_URL="http://localhost:3000"
GEMINI_API_KEY="<your-gemini-api-key-optional>"
```

---

## 5. Running the Application

### Seed Initial Catalog Data
```bash
npm run seed
```
Seeds the Central, Karnataka, and Andhra Pradesh scheme catalog with eligibility criteria rules and starter review accounts.

### Start the Full-Stack Server
```bash
npm run dev
```
Starts Express.js and the Vite middleware unified on **`http://localhost:3000`**.

### Run Unit Tests
```bash
npm test
```
Executes the test suite covering eligibility operators (`gte`, `lte`, `eq`, `in`, `includesAny`), chat payload validation, rate-limit key generation, auth/admin RBAC rules, and catalog/mirror parity.

---

## 6. Review Walkthrough

> *Note: Account credentials, API keys, and connection strings are omitted from repository documentation for security. Use the one-click review buttons on the `/login` page when demonstrating locally.*

1. **Demo Citizen Login**: On `/login`, select the **"Login as Demo User"** review button to inspect a pre-configured senior citizen profile without registering a personal email.
2. **Inspect Recommendations**: Open **My Matches** (`/recommendations`) to view ranked **High Match** and **Medium Match** results with rule-by-rule explanations and self-confirmation prompts.
3. **Open Details & Document Checklist**: Click **View Details** on any scheme card to check benefits, required documents (with local readiness progress), plain-language rules, voice readout, and official portal links.
4. **Switch Language (`EN` / `ಕನ್ನಡ` / `हिन्दी` / `తెలుగు`)**: Open the language selector in the top header to switch across all four supported Indian languages cleanly.
5. **Test the AI Welfare Assistant**: Open the bottom-right AI chat window and ask about senior citizen, student, farmer, or women welfare schemes in any supported language.
6. **Feedback & Admin Portal**: Submit community scheme tips or feedback via `/feedback`, and review scheme/criteria/feedback/user management workflows using the Administrator review workflow in `/admin`.

---

## 7. Security & Privacy Practices

- Passwords are salted and hashed server-side using `bcryptjs` before database storage; password hashes are never returned in API responses.
- Credentials, `MONGODB_URI`, `JWT_SECRET`, and `GEMINI_API_KEY` are kept exclusively in server environment variables and excluded from source control.
- Login and registration enforce strict string input validation to prevent NoSQL operator injection, alongside `helmet`, `cors`, and `express-rate-limit`.

---

## 8. Limitations & Future Work

- **Bhashini API Integration**: Connect Government of India's [Bhashini](https://bhashini.gov.in/) translation API for expanded support across additional Indian languages.
- **Voice-Assisted Search**: Add multilingual speech-to-text input for low-literacy accessibility.
- **Opt-In Scheme Alerts**: Notify families when newly gazetted state or central schemes match their saved profile criteria.
- **Native Speaker Localization Audits**: Periodically review automated or community translations with regional linguistic experts.

---

## 9. Ethics & Compliance Disclaimer

SchemeSaathi does not process government applications, approve claims, or act as an agent of any ministry. All matched results and AI responses are **strictly informational guidance** based on user-provided demographic estimates. Users must confirm eligibility requirements and submit official applications directly on authorized government websites.
