# SchemeSaathi — Comprehensive Technical & DBMS Documentation

> **Document Purpose:** Primary technical reference extracted directly from the existing **SchemeSaathi** codebase for a Database Management Systems (DBMS) academic report, presentation, and viva preparation.  
> **Verification Baseline:** Generated exclusively from static inspection of the repository source files, runtime collection inspection (`mongoose` model metadata), automated test execution (`npm test`: 38/38 subtests passed against the in-memory datastore), and read-only HTTP checks (`GET /api/health`) on `2026-11-28`.

---

## 1. Project Overview

### 1.1 Project Name and Purpose
- **Project Name:** **SchemeSaathi** (`schemesaathi` in `package.json`; localized as ಸ್ಕೀಮ್‌ಸಾಥಿ / स्कीमसाथी)
- **Purpose:** A privacy-first Indian government social-protection and welfare scheme discovery web application that helps households identify potentially relevant Central and Karnataka State schemes using transparent, deterministic eligibility rules, with plain-language explanations in **English (`en`)**, **Kannada (`kn`)**, and **Hindi (`hi`)**.

### 1.2 Problem Statement and Objectives
- **Problem Statement:** Citizens—particularly low-income households, senior citizens, students, farmers, women, and persons with disabilities—struggle to navigate fragmented Central and State welfare portals, opaque eligibility rules, and language barriers, while many third-party aggregators demand sensitive identifiers (Aadhaar numbers, PAN, bank details, or phone numbers).
- **Objectives:**
  1. Centralize Central and State welfare scheme metadata and structured eligibility rules in a persistent MongoDB database.
  2. Evaluate user household attributes (age, broad income bracket, state, applicable categories, occupation, family size) using a deterministic, explainable rule engine (`High` vs. `Medium` match tiers with matched reasons and items requiring official confirmation).
  3. Support full tri-lingual localization (`en`, `kn`, `hi`) across UI and scheme content.
  4. Provide user personalization (saved shortlist, official-portal click/application tracking, personal welfare dashboard) without collecting Aadhaar, PAN, bank, or phone numbers.
  5. Provide an authenticated Role-Based Access Control (RBAC) Admin Portal for managing schemes, eligibility rules, community suggestions, and registered user accounts.

### 1.3 Main Website Functionalities
Based on `src/App.tsx` and `src/pages/*`:
- **Public Discovery (`/`, `/schemes`, `/schemes/:id`, `/compare`, `/faq`, `/suggest`):**
  - **Landing (`/`):** Hero search, quick-check preview powered by `/api/schemes/quick-catalog`, category/level exploration.
  - **All Schemes Directory (`/schemes`):** Server-side paginated catalog (`12` per page) with text search (`q`), category, level (`central`/`state`), and state filters.
  - **Scheme Details (`/schemes/:id`):** Full benefits, required documents checklist (with client-side `localStorage` readiness progress), plain-language eligibility criteria, tri-lingual toggle, and official portal links.
  - **Compare (`/compare`):** Side-by-side comparison of up to 3 schemes (`CompareContext`).
  - **FAQ (`/faq`):** Keyword-scored local FAQ matching (`matchFaq` in `src/data/faqs.ts`).
  - **Community Suggestions (`/suggest`):** Rate-limited public form to suggest missing schemes, features, or feedback (`POST /api/suggestions`).
- **Authenticated Citizen Features (`/login`, `/register`, `/profile`, `/recommendations`, `/saved`, `/dashboard`):**
  - Account registration and JWT sign-in (`/register`, `/login`), including one-click Demo User (`demo@schemesaathi.test`) and Admin Demo (`admin@schemesaathi.test`) buttons.
  - Household profile management (`/profile`) with live match preview.
  - Personalized eligibility recommendations (`/recommendations`) and personal metrics dashboard (`/dashboard`).
  - Bookmarked scheme shortlist and official portal application status tracking (`/saved`: `clicked`, `applied`, `not_applied`).
- **Administrator Workspace (`/admin`, `/admin/new`, `/admin/edit/:id`, `/admin/suggestions`, `/admin/users`):**
  - Full scheme and criteria rule CRUD (`/admin`, `/admin/new`, `/admin/edit/:id`).
  - Suggestion triage and status updates (`new`, `planned`, `done`, `rejected`) (`/admin/suggestions`).
  - Registered user account directory and non-admin account deletion (`/admin/users`).

### 1.4 Technology Stack

| Layer | Technology / Library | Version (`package.json`) | Role in System |
| :--- | :--- | :--- | :--- |
| **Frontend UI** | React + React DOM | `^19.0.1` | Component-based Single Page Application (SPA) |
| **Language** | TypeScript | `^7.0.2` (dev) | Static typing across frontend, backend, and tests |
| **Build Tool** | Vite (`@vitejs/plugin-react`) | `^8.3.0` / `^6.1.1` | Frontend bundling, dev middleware, production static build (`dist/`) |
| **Routing (Client)** | `react-router-dom` | `^7.18.5` | Client-side routing + `<ProtectedRoute>` guards |
| **Styling** | Tailwind CSS + `@tailwindcss/vite` | `^4.3.3` | Utility-first styling |
| **HTTP Client** | `axios` | `^1.21.1` | REST client (`baseURL: '/api'`) with JWT Bearer interceptor |
| **Localization** | `i18next` + `react-i18next` | `^27.1.1` / `^18.0.1` | Tri-lingual UI (`en`, `kn`, `hi`) |
| **UI Icons / Motion** | `lucide-react`, `motion` | `^0.546.0`, `^12.23.24` | UI iconography and transitions |
| **Backend Runtime** | Node.js (ESM `"type": "module"`) | `v22.23.5` (verified in container) | Server runtime (`tsx server.ts` in dev, `node server.ts` in prod) |
| **Web Framework** | Express.js | `^4.21.2` | REST API routing, middleware pipeline, SPA serving |
| **Database & ODM** | MongoDB + Mongoose | `mongoose ^9.12.1` | Document database persistence, schemas, indexes, queries |
| **Authentication** | `jsonwebtoken` + `bcryptjs` | `^9.0.3` / `^3.0.3` | Stateless JWT signing/verification & password hashing |
| **API Security** | `helmet`, `cors`, `express-rate-limit` | `^8.3.0`, `^2.8.6`, `^8.7.4` | Security headers, origin allowlist, IP rate limiting |
| **Logging & Env** | `morgan`, `dotenv` | `^1.12.1`, `^17.2.3` | HTTP request logging and `.env` loading |
| **Serverless Host** | Vercel Serverless Functions (`api/index.ts`) | N/A | Wraps Express `createApp()` for `/api/*` on Vercel |
| **Testing** | Node.js `node:test` via `tsx --test` | `tsx ^4.21.0` | Unit and API integration tests (38 tests) |
| **Unused Dependency** | `@google/genai` | `^2.4.0` | Installed in `package.json`; **not imported or called anywhere in code** |

### 1.5 Overall System Architecture & Communication Flow

The application uses a **three-tier MERN-style architecture** (`React SPA -> Express REST API -> MongoDB Atlas via Mongoose`), with two deployment adapters sharing the exact same Express application factory (`createApp()` in `server/src/app.ts`):

1. **Unified Node Server (`server.ts`):**
   - Calls `ensureDBReady()` at startup.
   - In development (`NODE_ENV !== 'production'`), mounts Vite's `createServer({ server: { middlewareMode: true } })` onto Express so frontend and `/api/*` share port `3000`.
   - In production (`NODE_ENV === 'production'`), serves static assets from `dist/` and falls back non-`/api/*` GET routes to `dist/index.html`.
2. **Vercel Serverless Entrypoint (`api/index.ts` + `vercel.json`):**
   - `vercel.json` rewrites `/api/(.*)` to `/api/index`, and non-API paths to `/index.html`.
   - `api/index.ts` exports a handler forwarding `(req, res)` into `createApp()`.
   - An `/api` middleware (`server/src/app.ts`) awaits `ensureDBReady()` before every `/api/*` request so serverless cold starts establish and cache the Mongoose connection.
3. **Client-to-Database Communication:**
   - React components call Axios (`src/api/axios.ts`, `baseURL: '/api'`), which attaches `Authorization: Bearer <token>` from `localStorage` (`schemesaathi_token`) when logged in.
   - Express middleware validates headers, rate limits, CORS, DB readiness, JWT tokens (`auth`), and admin roles (`requireRole('admin')`).
   - Route handlers delegate to **Model Adapters** (`UserModel`, `ProfileModel`, `SchemeModel`, `CriteriaModel`, `SavedSchemeModel`, `ApplicationModel` in `server/src/models/index.ts`, and `SuggestionModel` in `server/src/models/Suggestion.ts`), which execute Mongoose queries against MongoDB (or use an in-memory `Map` store **strictly** in non-production when no MongoDB URI is configured).
   - **Client-side caches & fallbacks:** `src/pages/Schemes.tsx` caches paginated responses in `sessionStorage` (`ss_cache_schemes_*`, 5-minute TTL) and, if the API fails or exceeds a `4000ms` timeout, dynamically loads an emergency local copy (`src/data/schemes.ts`). `AuthContext.tsx` does **not** fall back to local storage for login/registration—if the backend/DB is unreachable, it surfaces an explicit error.

---

## 2. Complete MongoDB Database Details

### 2.1 Database Name, Hosting Type, and Connection Configuration
- **Database Name:** Not hardcoded in `server/src/config/db.ts`. `mongoose.connect(uri, ...)` uses the database name embedded in the connection string path (e.g., `mongodb+srv://...mongodb.net/<dbName>?...`). If no `<dbName>` path is included in the URI, Mongoose defaults to MongoDB's **`test`** database. *(Exact live Atlas database name could not be inspected directly from sandbox code because secrets are injected outside the repository; see Section 15).*
- **Hosting Type:** **MongoDB Atlas** (`mongodb+srv://...`) in deployed environments (verified via live `GET https://scheme-saathi-henna-chi.vercel.app/api/health` returning `{"storageMode":"mongodb","schemeCount":60,"verifiedCount":0}` on `2026-11-28`).
  - **Development-Only Memory Fallback:** When `NODE_ENV !== 'production'` and no MongoDB URI environment variable is set, `connectDB()` switches `storageMode` to `'memory'` (`Map` structures in `server/src/models/index.ts` and `Suggestion.ts`). In `NODE_ENV === 'production'`, a missing or unreachable URI throws `DatabaseUnavailableError` (`HTTP 503`).
- **Connection Implementation (`server/src/config/db.ts` & `server/src/app.ts`):**
  - `getMongoUriFromEnv()` checks environment variables in order: `MONGODB_URI`, `MONGO_URI`, `MONGODB_URL`, `MONGO_URL`, and `DATABASE_URL` (only if matching `^mongodb(\+srv)?:\/\/`), trimming whitespace and stripping accidental surrounding quotes.
  - Serverless connection caching stores `{ conn, promise, storageMode, loggedMemoryMode }` on `globalThis.__ssMongooseCache` to reuse connections across warm serverless invocations.
  - Connection options passed to `mongoose.connect(uri, options)`:
    - `serverSelectionTimeoutMS: 5000` (5-second timeout)
    - `maxPoolSize: 10` (up to 10 pooled connections per server instance)
  - Auto-bootstrap (`bootstrapMongoIfEmpty()` in `server/src/app.ts`): When MongoDB connects and **both** `SchemeMongoModel.estimatedDocumentCount() === 0` **and** `UserMongoModel.estimatedDocumentCount() === 0`, it automatically executes `upsertSeedData()` to insert the 60 canonical schemes (`server/src/seed/schemes.json`), their criteria rules, and the 2 starter accounts (`admin@schemesaathi.test`, `demo@schemesaathi.test`).

### 2.2 Collections Summary
Mongoose registers **7 models**, creating **7 MongoDB collections** (verified programmatically via `Model.collection.name`):

| # | Collection Name (MongoDB) | Mongoose Model | Source File | Purpose |
| :--- | :--- | :--- | :--- | :--- |
| 1 | `users` | `User` (`UserMongoModel`) | `server/src/models/index.ts` | Stores registered citizen and administrator accounts, hashed passwords, RBAC roles, and language preference. |
| 2 | `profiles` | `Profile` (`ProfileMongoModel`) | `server/src/models/index.ts` | Stores non-sensitive household demographics used by the eligibility matching engine (1:1 with user). |
| 3 | `schemes` | `Scheme` (`SchemeMongoModel`) | `server/src/models/index.ts` | Stores Central and State welfare scheme catalog entries, benefits, required documents, official URLs, verification status, and tri-lingual translations. |
| 4 | `eligibilitycriterias` | `EligibilityCriteria` (`CriteriaMongoModel`) | `server/src/models/index.ts` | Stores the structured rule arrays (`field`, `op`, `value`, `required`, `label`) linked to each scheme (1:1 with scheme). |
| 5 | `savedschemes` | `SavedScheme` (`SavedSchemeMongoModel`) | `server/src/models/index.ts` | Stores user-bookmarked schemes (M:N join collection between `users` and `schemes`). |
| 6 | `applications` | `Application` (`ApplicationMongoModel`) | `server/src/models/index.ts` | Logs official portal link clicks and self-reported application statuses (`clicked`, `applied`, `not_applied`). |
| 7 | `suggestions` | `Suggestion` (`Suggestion`) | `server/src/models/Suggestion.ts` | Stores community-submitted scheme suggestions, feature requests, and feedback with admin triage status. |

### 2.3 How the Application Stores and Retrieves Data
- **Write Path:** Express routes validate payloads, then invoke Model Adapters (`create`, `findOneAndUpdate`, `updateOne`, `findByIdAndUpdate`, `findByIdAndDelete`, `deleteById`). Admin mutations on schemes/criteria call `invalidateSchemeCache()` (`server/src/services/schemeCache.ts`).
- **Read Path:**
  - Public directory (`GET /api/schemes`) runs `SchemeMongoModel.find(query, CARD_PROJECTION)` with pagination (`skip`/`limit`) and `countDocuments(query)` in parallel.
  - Matching (`POST /api/match`, `GET /api/dashboard/stats`, `GET /api/schemes/quick-catalog`, `GET /api/schemes/meta`) uses `schemeCache.ts`, which loads all active schemes and criteria in **2 batch queries** (`SchemeMongoModel.find` + `CriteriaMongoModel.find({ schemeId: { $in: schemeIds } })`) and caches the joined result in memory for **5 seconds** (`CACHE_TTL_MS = 5000`).
  - Saved schemes (`GET /api/saved`) avoids N+1 queries by fetching `SavedSchemeMongoModel.find({ userId })` followed by a single `SchemeMongoModel.find({ $or: [{ _id: { $in: objectIds } }, { slug: { $in: slugs } }] })` batch query.

---

## 3. Complete Collection Schemas

> **Important Note on Identifiers & References:** Every collection uses MongoDB's default `_id: ObjectId` primary key. All cross-collection references (`userId`, `schemeId`) are declared in Mongoose as `type: String` (not `Schema.Types.ObjectId` with `ref:`), and model adapters normalize `_id` to `String(doc._id)` before returning JSON.

### 3.1 Collection 1: `users`
- **Mongoose Model:** `User` (`UserSchema`, `server/src/models/index.ts`)
- **Purpose:** Stores user authentication credentials, RBAC roles, and preferred display language.

| Field Name | Data Type | Description | Required / Optional | Default Value | Validation Rules (Schema & Route) | Key / Reference |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| `_id` | `ObjectId` | Auto-generated MongoDB primary identifier | Required (Auto) | Auto `ObjectId` | Validated via `mongoose.isValidObjectId` on lookup/delete | **Primary Key (PK)** |
| `name` | `String` | Full name of user | Required (Schema) | None | Schema: `trim: true`. Route (`POST /register`): `typeof === 'string'`, `trim().length >= 2` | — |
| `email` | `String` | Normalized user email address | Required (Schema) | None | Schema: `unique: true`, `lowercase: true`, `trim: true`. Route: `/^\S+@\S+\.\S+$/`, `typeof === 'string'` | **Unique Index** |
| `passwordHash` | `String` | Bcrypt hash of user password (never plaintext) | Required (Schema) | None | Route (`POST /register`): raw password `typeof === 'string'`, `length >= 6`, hashed with `bcryptjs` (10 salt rounds) | — |
| `role` | `String` | Authorization role | Optional | `'user'` | Enum: `['user', 'admin']`; route forces `'user'` on registration | — |
| `preferredLanguage` | `String` | Preferred UI/assistance language | Optional | `'en'` | Enum: `['en', 'kn', 'hi']` | — |
| `createdAt` | `Date` | Account creation timestamp | Optional | `Date.now` | Valid `Date` | — |

**Sample JSON Document (`users`):**
```json
{
  "_id": "6b067670cc302ed9872d97f9",
  "name": "Ramesh Kumar",
  "email": "demo@schemesaathi.test",
  "passwordHash": "$2b$10$exampleBcryptHashValueForDocumentationOnly...",
  "role": "user",
  "preferredLanguage": "en",
  "createdAt": "2026-11-25T05:47:28.000Z"
}
```

### 3.2 Collection 2: `profiles`
- **Mongoose Model:** `Profile` (`ProfileSchema`, `server/src/models/index.ts`)
- **Purpose:** Stores household demographic attributes for rule-based scheme matching (zero Aadhaar/bank/phone fields).

| Field Name | Data Type | Description | Required / Optional | Default Value | Validation Rules (Schema & Route) | Key / Reference |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| `_id` | `ObjectId` | Auto-generated primary identifier | Required (Auto) | Auto `ObjectId` | MongoDB ObjectId | **Primary Key (PK)** |
| `userId` | `String` | Stringified `_id` of owning `users` document | Required (Schema) | None | Schema: `unique: true`; populated from `req.user.id` | **Unique FK -> `users._id`** |
| `age` | `Number` or `null` | Applicant age in years | Optional | `null` | Route (`PUT /api/profile`): numeric, `0 <= age <= 125` (or `null`) | — |
| `incomeRange` | `String` | Annual household income tier | Optional | `'low'` | Enum: `['low', 'lower_middle', 'middle', 'high']` | — |
| `state` | `String` | State/UT of residence | Optional | `'Karnataka'` | Route trims string; defaults to `'Karnataka'` if omitted | — |
| `category` | `Array<String>` | Embedded string array of applicable beneficiary groups | Optional | `[]` | Route filters array to allowed values: `['senior_citizen', 'student', 'woman', 'farmer', 'disabled', 'child', 'general']` | Embedded Array |
| `occupation` | `String` | Self-described livelihood/occupation | Optional | `''` | Trimmed string | — |
| `familySize` | `Number` | Number of household members | Optional | `undefined` | Route (`PUT /api/profile`): `0 < familySize <= 50` (invalid numbers ignored) | — |
| `updatedAt` | `Date` | Last profile update timestamp | Optional | `Date.now` | Set to `new Date()` on update | — |

**Sample JSON Document (`profiles`):**
```json
{
  "_id": "6b067670cc302ed9872d9801",
  "userId": "6b067670cc302ed9872d97f9",
  "age": 62,
  "incomeRange": "low",
  "state": "Karnataka",
  "category": ["senior_citizen"],
  "occupation": "",
  "familySize": 3,
  "updatedAt": "2026-11-25T05:47:28.120Z"
}
```

### 3.3 Collection 3: `schemes`
- **Mongoose Model:** `Scheme` (`SchemeSchema`, `server/src/models/index.ts`)
- **Purpose:** Stores Central and State welfare scheme catalog records, official links, verification metadata, and localized text.

| Field Name | Data Type | Description | Required / Optional | Default Value | Validation Rules (Schema & Route) | Key / Reference |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| `_id` | `ObjectId` | Auto-generated primary identifier | Required (Auto) | Auto `ObjectId` | MongoDB ObjectId | **Primary Key (PK)** |
| `slug` | `String` | URL-friendly unique scheme identifier (e.g. `kar-001-...`) | Required (Schema) | Route/Adapter auto-generates via `toSlug(title)` if omitted | `unique: true`, `lowercase: true`, `trim: true` | **Unique Index** |
| `title` | `String` | Scheme display title | Required (Schema) | None | Schema: `trim: true`. Route (`POST /admin/schemes`): non-empty | Text Index |
| `shortDescription` | `String` | Plain-language summary | Required (Schema) | None | Schema: `trim: true`. Route (`POST /admin/schemes`): non-empty | Text Index |
| `category` | `String` | Domain category | Required (Schema) | Adapter defaults to `'employment'` if passed empty directly | Enum: `['education', 'healthcare', 'housing', 'employment', 'women_child', 'senior_citizens', 'agriculture']` | Compound Index |
| `level` | `String` | Government tier | Required (Schema) | Adapter defaults to `'central'` | Enum: `['central', 'state']` | Compound Index |
| `state` | `String` | Target state or `'All'` for Central | Optional | `'All'` | String | Compound Index |
| `benefits` | `Array<String>` | List of key scheme benefits | Optional | `[]` | Array of strings (admin route coerces single value to array) | Embedded Array |
| `documentsRequired` | `Array<String>` | Checklist of documents needed to apply | Optional | `[]` | Array of strings | Embedded Array |
| `applyUrl` | `String` | Official portal application URL | Optional | `'https://www.myscheme.gov.in/'` | String | — |
| `sourceUrl` | `String` | Official reference/source URL | Optional | `'https://www.myscheme.gov.in/'` | String | — |
| `isActive` | `Boolean` | Soft-visibility flag for public catalog & matching | Optional | `true` | Boolean | Compound Index |
| `verified` | `Boolean` | Whether an admin has verified official details | Optional | `false` | Boolean | — |
| `lastVerified` | `Date` or `null` | Timestamp of last verification | Optional | `null` | Set automatically to `Date` when `verified` becomes `true`, else `null` | — |
| `isSample` | `Boolean` | Marks demonstration/sample schemes | Optional | `false` | Boolean | — |
| `translations` | `Mixed` (Embedded Object) | Localized `kn` and `hi` overrides (`{ kn?: { title, shortDescription, benefits }, hi?: { ... } }`) | Optional | `{}` | Untyped `Schema.Types.Mixed` object | Embedded Document |
| `createdAt` | `Date` | Record creation timestamp | Optional | `Date.now` | Valid `Date` | — |

**Sample JSON Document (`schemes`):**
```json
{
  "_id": "6b06766fcc302ed9872d9781",
  "slug": "kar-002-gruha-jyothi-scheme",
  "title": "Gruha Jyothi Scheme (ಗೃಹಜ್ಯೋತಿ ಯೋಜನೆ)",
  "shortDescription": "Free domestic electricity up to 200 units per month for residential households in Karnataka.",
  "category": "housing",
  "level": "state",
  "state": "Karnataka",
  "benefits": [
    "Up to 200 units of free electricity per month based on 12-month average consumption plus 10% buffer"
  ],
  "documentsRequired": [
    "Aadhaar card of the applicant",
    "Electricity consumer Account ID / RR Number"
  ],
  "applyUrl": "https://sevasindhu.karnataka.gov.in/",
  "sourceUrl": "https://sevasindhu.karnataka.gov.in/",
  "isActive": true,
  "verified": false,
  "lastVerified": null,
  "isSample": false,
  "translations": {
    "kn": {
      "title": "ಗೃಹಜ್ಯೋತಿ ಯೋಜನೆ (Gruha Jyothi Scheme)",
      "shortDescription": "ಕರ್ನಾಟಕದ ಗೃಹ ಬಳಕೆದಾರರಿಗೆ ತಿಂಗಳಿಗೆ 200 ಯೂನಿಟ್‌ವರೆಗೆ ಉಚಿತ ವಿದ್ಯುತ್.",
      "benefits": ["ತಿಂಗಳಿಗೆ 200 ಯೂನಿಟ್‌ವರೆಗೆ ಉಚಿತ ವಿದ್ಯುತ್"]
    },
    "hi": {
      "title": "गृह ज्योति योजना (Gruha Jyothi Scheme)",
      "shortDescription": "कर्नाटक के घरेलू उपभोक्ताओं के लिए प्रति माह 200 यूनिट तक मुफ्त बिजली।",
      "benefits": ["प्रति माह 200 यूनिट तक मुफ्त बिजली"]
    }
  },
  "createdAt": "2026-11-25T05:47:26.552Z"
}
```

### 3.4 Collection 4: `eligibilitycriterias`
- **Mongoose Model:** `EligibilityCriteria` (`EligibilityCriteriaSchema`, `server/src/models/index.ts`)
- **Purpose:** Stores the array of evaluation rules used by `eligibilityEngine.ts` to compute `High`/`Medium`/excluded matches for each scheme.

| Field Name | Data Type | Description | Required / Optional | Default Value | Validation Rules (Schema & Route) | Key / Reference |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| `_id` | `ObjectId` | Auto-generated primary identifier | Required (Auto) | Auto `ObjectId` | MongoDB ObjectId | **Primary Key (PK)** |
| `schemeId` | `String` | Stringified `_id` of the associated `schemes` document | Required (Schema) | None | Schema: `unique: true`. Route (`PUT /admin/criteria/:schemeId`) verifies scheme exists | **Unique FK -> `schemes._id`** |
| `rules` | `Array<Mixed>` (Embedded Rule Objects) | Array of rule objects `{ field, op, value, required?, label }` | Optional | `[]` | Route requires `Array.isArray(rules)`; `op` supported by engine: `'gte'`, `'lte'`, `'eq'`, `'in'`, `'includesAny'` | Embedded Array of Subdocuments |

*Embedded `rules[]` Subdocument Structure (`ICriteriaRule` in `server/src/models/index.ts` & `Rule` in `eligibilityEngine.ts`):*
- `field` (`String`): Target profile field (`'age'`, `'incomeRange'`, `'state'`, `'category'`, `'occupation'`, or custom e.g. `'officialConfirmation'`).
- `op` (`String`): Relational operator (`'gte'`, `'lte'`, `'eq'`, `'in'`, `'includesAny'`).
- `value` (`Mixed`): Scalar (`Number`/`String`) or `Array` depending on `op`.
- `required` (`Boolean`, optional, defaults to `true` in engine): If `false`, rule failure does not exclude the scheme; if `missing`/`unknown`, triggers `Medium` match.
- `label` (`String`): Human-readable explanation string surfaced in `reasons` or `missing`.

**Sample JSON Document (`eligibilitycriterias`):**
```json
{
  "_id": "6b06766fcc302ed9872d97c4",
  "schemeId": "6b06766fcc302ed9872d9781",
  "rules": [
    {
      "field": "state",
      "op": "in",
      "value": ["Karnataka", "All"],
      "required": true,
      "label": "Resident of Karnataka"
    },
    {
      "field": "officialConfirmation",
      "op": "eq",
      "value": "confirmed",
      "required": false,
      "label": "Confirm specific household, ration card, or income conditions on official portal"
    }
  ]
}
```

### 3.5 Collection 5: `savedschemes`
- **Mongoose Model:** `SavedScheme` (`SavedSchemeSchema`, `server/src/models/index.ts`)
- **Purpose:** Persists user-bookmarked schemes (M:N association between `users` and `schemes`).

| Field Name | Data Type | Description | Required / Optional | Default Value | Validation Rules (Schema & Route) | Key / Reference |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| `_id` | `ObjectId` | Auto-generated primary identifier | Required (Auto) | Auto `ObjectId` | MongoDB ObjectId | **Primary Key (PK)** |
| `userId` | `String` | Stringified `_id` of user who saved the scheme | Required (Schema) | None | Derived from authenticated `req.user.id` | **FK -> `users._id`**, Compound Unique Index |
| `schemeId` | `String` | Resolved `_id` of saved `schemes` document | Required (Schema) | None | Route (`POST /api/saved`) resolves scheme via `SchemeModel.findById(schemeId)` before saving `scheme._id` | **FK -> `schemes._id`**, Compound Unique Index |
| `savedAt` | `Date` | Timestamp when bookmarked | Optional | `Date.now` | Valid `Date` | — |

**Sample JSON Document (`savedschemes`):**
```json
{
  "_id": "6b067670cc302ed9872d9809",
  "userId": "6b067670cc302ed9872d97f9",
  "schemeId": "6b06766fcc302ed9872d9781",
  "savedAt": "2026-11-25T05:47:28.350Z"
}
```

### 3.6 Collection 6: `applications`
- **Mongoose Model:** `Application` (`ApplicationSchema`, `server/src/models/index.ts`)
- **Purpose:** Tracks outbound clicks to official government portals and self-reported user application statuses.

| Field Name | Data Type | Description | Required / Optional | Default Value | Validation Rules (Schema & Route) | Key / Reference |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| `_id` | `ObjectId` | Auto-generated primary identifier | Required (Auto) | Auto `ObjectId` | MongoDB ObjectId | **Primary Key (PK)** |
| `userId` | `String` | Stringified `_id` of authenticated user | Required (Schema) | None | Populated from `req.user.id` | **FK -> `users._id`**, Compound Index |
| `schemeId` | `String` | Scheme `_id` (or string identifier sent by client) | Required (Schema) | None | Required in request body; **not verified against `schemes` collection on write** | **FK -> `schemes._id`** (logical), Compound Index |
| `linkClickedAt` | `Date` | Timestamp when official portal link was clicked or record created | Optional | `Date.now` | Set to `new Date()` on insert | — |
| `status` | `String` | User-reported portal interaction status | Optional | `'clicked'` | Schema enum: `['clicked', 'applied', 'not_applied']` | — |

**Sample JSON Document (`applications`):**
```json
{
  "_id": "6b067670cc302ed9872d9822",
  "userId": "6b067670cc302ed9872d97f9",
  "schemeId": "6b06766fcc302ed9872d9781",
  "linkClickedAt": "2026-11-25T06:10:15.000Z",
  "status": "applied"
}
```

### 3.7 Collection 7: `suggestions`
- **Mongoose Model:** `Suggestion` (`SuggestionSchema`, `server/src/models/Suggestion.ts`)
- **Purpose:** Stores community submissions (missing scheme tips, feature ideas, general feedback) and administrator review statuses.

| Field Name | Data Type | Description | Required / Optional | Default Value | Validation Rules (Schema & Route) | Key / Reference |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| `_id` | `ObjectId` | Auto-generated primary identifier | Required (Auto) | Auto `ObjectId` | MongoDB ObjectId | **Primary Key (PK)** |
| `type` | `String` | Submission category | Required (Schema) | None | Enum: `['scheme', 'feature', 'other']` | — |
| `title` | `String` | Short title (`feature` / `other`) | Optional (Required when `type === 'feature'`) | `''` | `trim: true`, `maxlength: 100`, `<`/`>` and control chars stripped | — |
| `details` | `String` | Detailed description/message | Optional (Required when `type` is `'feature'` or `'other'`) | `''` | `trim: true`, `maxlength: 1000`, `<`/`>` stripped | — |
| `schemeName` | `String` | Suggested scheme name | Optional (Required when `type === 'scheme'`) | `''` | `trim: true`, `maxlength: 100`, `<`/`>` stripped | — |
| `schemeState` | `String` | Applicable state/level | Optional | `''` | `trim: true`, `maxlength: 80`, `<`/`>` stripped | — |
| `schemeLink` | `String` | Official reference URL | Optional | `''` | `trim: true`, `maxlength: 500`, must use `http://` or `https://` if non-empty | — |
| `targetGroup` | `String` | Intended beneficiaries | Optional | `''` | `trim: true`, `maxlength: 200`, `<`/`>` stripped | — |
| `name` | `String` | Optional submitter name | Optional | `''` | `trim: true`, `maxlength: 100`, `<`/`>` stripped | — |
| `email` | `String` | Optional submitter contact email | Optional | `''` | `trim: true`, `lowercase: true`, `maxlength: 150`; regex `/^[^\s@]+@[^\s@]+\.[^\s@]+$/` if non-empty | — |
| `userId` | `String` | Optional ID of logged-in submitter | Optional | `undefined` | Extracted from optional Bearer JWT or `req.body.userId` (truncated to 100 chars) | Optional logical **FK -> `users._id`** |
| `status` | `String` | Admin review workflow state | Optional | `'new'` | Enum: `['new', 'planned', 'done', 'rejected']` (forced `'new'` on creation) | Compound Index |
| `createdAt` | `Date` | Submission timestamp | Optional | `Date.now` | Valid `Date` | Compound Index |

**Sample JSON Document (`suggestions`):**
```json
{
  "_id": "6b067670cc302ed9872d9850",
  "type": "scheme",
  "title": "",
  "details": "Beneficial for rural artisans in Mysuru district.",
  "schemeName": "PM Vishwakarma Artisan Toolkit Support",
  "schemeState": "Central / All India",
  "schemeLink": "https://pmvishwakarma.gov.in/",
  "targetGroup": "Traditional artisans and craftspeople",
  "name": "Ananya Rao",
  "email": "ananya@example.com",
  "userId": "6b067670cc302ed9872d97f9",
  "status": "new",
  "createdAt": "2026-11-25T07:12:00.000Z"
}
```

---

## 4. Database Relationships and ER Diagram

### 4.1 Identified Relationships
1. **`users` (1) <-> (0..1) `profiles`**
   - Linked via `profiles.userId` -> `users._id`. Enforced one-to-one in MongoDB via a `unique: true` index on `profiles.userId`. Created automatically during registration (`POST /api/auth/register`), upserted on `PUT /api/profile`, and deleted when an admin deletes a user (`UserModel.deleteById`).
2. **`schemes` (1) <-> (0..1) `eligibilitycriterias`**
   - Linked via `eligibilitycriterias.schemeId` -> `schemes._id`. Enforced one-to-one via a `unique: true` index on `eligibilitycriterias.schemeId`. Deleted alongside the scheme in `SchemeModel.findByIdAndDelete` and `DELETE /api/admin/schemes/:id`.
3. **`users` (M) <-> (N) `schemes` via `savedschemes`**
   - `users` (1) -> (0..N) `savedschemes` via `savedschemes.userId`; `schemes` (1) -> (0..N) `savedschemes` via `savedschemes.schemeId`.
   - Enforced at most once per user-scheme pair via unique compound index `{ userId: 1, schemeId: 1 }`.
4. **`users` (M) <-> (N) `schemes` via `applications`**
   - `users` (1) -> (0..N) `applications` via `applications.userId`; `schemes` (1) -> (0..N) `applications` via `applications.schemeId`.
   - The index `{ userId: 1, schemeId: 1 }` is **non-unique** because `POST /api/applications/click` appends interaction records (`ApplicationModel.create`), whereas `POST /api/applications/status` upserts by `(userId, schemeId)`.
5. **`users` (0..1) -> (0..N) `suggestions`**
   - Optional relationship via `suggestions.userId` when submitted by an authenticated user or provided in the request payload. Anonymous submissions omit `userId`.

### 4.2 Referencing vs. Embedding Design
- **Normalized References (Stored as `String` IDs):** User accounts, profiles, schemes, rules, bookmarks, application logs, and suggestions are separated into distinct collections so public scheme queries do not load user PII or large rule arrays unless needed, and user bookmarks/applications scale independently. Because `userId` and `schemeId` are declared as `String` without Mongoose `ref` or MongoDB `$lookup` foreign-key enforcement, **referential integrity is enforced at the application layer** (not at the database engine level). No `ObjectId`-typed foreign key fields exist in the schemas—references store the 24-character hex string representation of `_id`.
- **Embedded Documents & Arrays:**
  - `schemes.benefits` and `schemes.documentsRequired` (arrays of strings).
  - `schemes.translations` (embedded `Mixed` subdocument keyed by `kn` and `hi`).
  - `eligibilitycriterias.rules` (embedded array of rule objects `{ field, op, value, required, label }`).
  - `profiles.category` (embedded array of category strings).

### 4.3 Complete Indexes & Unique Constraints

| Collection | Index Definition | Type / Options | Purpose |
| :--- | :--- | :--- | :--- |
| `users` | `{ _id: 1 }` | Default Unique PK | Primary key lookup (`findById`) |
| `users` | `{ email: 1 }` | `unique: true` (from schema field) | Fast login/duplicate lookup; prevents duplicate emails |
| `profiles` | `{ _id: 1 }` | Default Unique PK | Primary key |
| `profiles` | `{ userId: 1 }` | `unique: true` (from schema field) | Enforces 1:1 profile per user; fast lookup on `/api/profile` & `/api/match` |
| `schemes` | `{ _id: 1 }` | Default Unique PK | Primary key lookup |
| `schemes` | `{ slug: 1 }` | `unique: true` (explicit + schema field) | Human-readable URL lookup & idempotent seed upserts |
| `schemes` | `{ isActive: 1, category: 1, level: 1, state: 1 }` | Compound B-Tree | Accelerates directory filters and active scheme matching |
| `schemes` | `{ title: "text", shortDescription: "text" }` | Text Index | Defined in schema for text search (Note: code currently uses `$regex` queries rather than `$text`) |
| `eligibilitycriterias` | `{ _id: 1 }` | Default Unique PK | Primary key |
| `eligibilitycriterias` | `{ schemeId: 1 }` | `unique: true` (from schema field) | Enforces 1:1 criteria document per scheme |
| `savedschemes` | `{ _id: 1 }` | Default Unique PK | Primary key |
| `savedschemes` | `{ userId: 1, schemeId: 1 }` | `unique: true` Compound | Prevents duplicate bookmarks; speeds up per-user saved queries |
| `applications` | `{ _id: 1 }` | Default Unique PK | Primary key |
| `applications` | `{ userId: 1, schemeId: 1 }` | Non-unique Compound | Speeds up interaction/status lookups per user & scheme |
| `suggestions` | `{ _id: 1 }` | Default Unique PK | Primary key |
| `suggestions` | `{ status: 1, createdAt: -1 }` | Compound | Optimizes paginated admin triage sorted newest-first |

### 4.4 ER Diagram (Mermaid)

```mermaid
erDiagram
    USERS {
        ObjectId _id PK
        string name
        string email UK
        string passwordHash
        string role
        string preferredLanguage
        date createdAt
    }

    PROFILES {
        ObjectId _id PK
        string userId UK, FK
        number age
        string incomeRange
        string state
        string_array category
        string occupation
        number familySize
        date updatedAt
    }

    SCHEMES {
        ObjectId _id PK
        string slug UK
        string title
        string shortDescription
        string category
        string level
        string state
        string_array benefits
        string_array documentsRequired
        string applyUrl
        string sourceUrl
        boolean isActive
        boolean verified
        date lastVerified
        boolean isSample
        object translations
        date createdAt
    }

    ELIGIBILITYCRITERIAS {
        ObjectId _id PK
        string schemeId UK, FK
        object_array rules
    }

    SAVEDSCHEMES {
        ObjectId _id PK
        string userId FK
        string schemeId FK
        date savedAt
    }

    APPLICATIONS {
        ObjectId _id PK
        string userId FK
        string schemeId FK
        date linkClickedAt
        string status
    }

    SUGGESTIONS {
        ObjectId _id PK
        string type
        string title
        string details
        string schemeName
        string schemeState
        string schemeLink
        string targetGroup
        string name
        string email
        string userId FK
        string status
        date createdAt
    }

    USERS ||--o| PROFILES : "owns (profiles.userId)"
    SCHEMES ||--o| ELIGIBILITYCRITERIAS : "governed by (eligibilitycriterias.schemeId)"
    USERS ||--o{ SAVEDSCHEMES : "bookmarks (savedschemes.userId)"
    SCHEMES ||--o{ SAVEDSCHEMES : "bookmarked in (savedschemes.schemeId)"
    USERS ||--o{ APPLICATIONS : "logs (applications.userId)"
    SCHEMES ||--o{ APPLICATIONS : "targeted by (applications.schemeId)"
    USERS |o--o{ SUGGESTIONS : "optionally submits (suggestions.userId)"
```

---

## 5. Database Operations (CRUD)

> **Aggregation Note:** There are **zero** MongoDB Aggregation Pipeline (`Model.aggregate([...])`) operations implemented in this project. All cross-collection lookups (`savedschemes` + `schemes`, `schemes` + `eligibilitycriterias`) are performed using indexed `find()` queries (including `$in` batching) joined in Node.js via `Map`.

### 5.1 CREATE Operations

| Collection | Purpose | Mongoose Method / Query | Code Location | Sample Input -> Output |
| :--- | :--- | :--- | :--- | :--- |
| `users` | Register new citizen account | `UserMongoModel.create({ name, email, passwordHash, role: 'user', preferredLanguage, createdAt })` | `server/src/models/index.ts` (`UserModel.create`) <- `routes/auth.ts` | Input: `{ name: "Asha", email: "asha@example.com", ... }` -> Output: User doc with `_id` |
| `schemes` | Admin creates a new welfare scheme | `SchemeMongoModel.create({ slug, title, shortDescription, category, level, state, benefits, documentsRequired, applyUrl, sourceUrl, isActive, verified, lastVerified, isSample, translations, createdAt })` | `server/src/models/index.ts` (`SchemeModel.create`) <- `routes/admin.ts` | Input: `{ title: "New Aid", category: "education", ... }` -> Output: Created scheme doc |
| `applications` | Record official portal link click | `ApplicationMongoModel.create({ userId, schemeId, linkClickedAt, status })` | `server/src/models/index.ts` (`ApplicationModel.create`) <- `routes/userActions.ts` | Input: `{ userId, schemeId, status: "clicked" }` -> Output: Application doc |
| `suggestions` | Save public community suggestion | `Suggestion.create({ ...data, status: 'new', createdAt })` | `server/src/models/Suggestion.ts` (`SuggestionModel.create`) <- `routes/suggestions.ts` | Input: `{ type: "feature", title: "Dark mode", details: "..." }` -> Output: Suggestion doc (`_id` returned internally; HTTP returns generic confirmation) |

### 5.2 READ Operations

| Collection | Purpose | Mongoose Method / Query | Code Location | Explanation |
| :--- | :--- | :--- | :--- | :--- |
| `users` | Login & duplicate check | `UserMongoModel.findOne({ email }).lean()` / `UserMongoModel.findById(id).lean()` | `UserModel.findOne`, `UserModel.findById` (`models/index.ts`) | Fetches user doc including `passwordHash` for `bcrypt.compare` or JWT validation |
| `users` | Admin user directory & count | `UserMongoModel.find({}, { passwordHash: 0 }).sort({ createdAt: -1 }).lean()`, `UserMongoModel.countDocuments()` | `UserModel.findAll`, `UserModel.countDocuments` (`models/index.ts`) | Uses projection `{ passwordHash: 0 }` so password hashes never leave DB |
| `profiles` | Fetch user matching profile | `ProfileMongoModel.findOne({ userId }).lean()` | `ProfileModel.findOne` (`models/index.ts`) | Loads demographic profile for `/api/profile`, `/api/match`, `/api/dashboard/stats` |
| `schemes` | Paginated public search & filter | `SchemeMongoModel.find(query, CARD_PROJECTION).sort({ level: -1, createdAt: 1, title: 1 }).skip((page - 1) * limit).limit(limit).lean()` + `SchemeMongoModel.countDocuments(query)` | `SchemeModel.findPaginated` (`models/index.ts`) <- `routes/schemes.ts` | Filters by `isActive: { $ne: false }`, `category`, `level`, `$or` on `state` + `'All'`, and escaped case-insensitive regex across `title`, `shortDescription`, `category`, `translations.{kn,hi}.title` |
| `schemes` | Admin full list & active matching | `SchemeMongoModel.find(query, CARD_PROJECTION).sort({ level: -1, createdAt: -1 }).lean()`; `SchemeMongoModel.find({ isActive: { $ne: false } }, CARD_PROJECTION).lean()` | `SchemeModel.find`, `SchemeModel.findActiveForMatching` | `includeInactive: true` exposes deactivated schemes in `/admin` |
| `schemes` | Batch fetch for Saved Schemes | `SchemeMongoModel.find({ $or: [{ _id: { $in: objectIds } }, { slug: { $in: slugs } }] }, CARD_PROJECTION).lean()` | `SchemeModel.findByIds` (`models/index.ts`) | Single `$in` query eliminates N+1 lookups on `GET /api/saved` |
| `schemes` | Single scheme lookup (ID or slug) | `SchemeMongoModel.findOne({ $or: [{ _id: id }, { slug: id.toLowerCase() }] }).lean()` | `SchemeModel.findById` (`models/index.ts`) | Supports both MongoDB `ObjectId` and `slug` URLs |
| `schemes` | Health & verification counts | `SchemeMongoModel.countDocuments(query)`, `SchemeMongoModel.countDocuments({ isActive: { $ne: false }, verified: true })`, `SchemeMongoModel.estimatedDocumentCount()` | `SchemeModel.countDocuments`, `countVerified`, `app.ts` | Used by `GET /api/health` and auto-seed check |
| `eligibilitycriterias` | Fetch criteria rules (single, all, batch) | `CriteriaMongoModel.findOne({ schemeId }).lean()`, `CriteriaMongoModel.find().lean()`, `CriteriaMongoModel.find({ schemeId: { $in: unique } }).lean()` | `CriteriaModel.*` (`models/index.ts`) | Single query per scheme or batch `$in` for `schemeCache.ts` |
| `savedschemes` | List/check/count bookmarks | `SavedSchemeMongoModel.find({ userId }).sort({ savedAt: -1 }).lean()`, `findOne({ userId, schemeId })`, `countDocuments({ userId })` | `SavedSchemeModel.*` (`models/index.ts`) | Powers `/saved` and dashboard counts |
| `applications` | Count user portal interactions | `ApplicationMongoModel.countDocuments({ userId })` | `ApplicationModel.countDocuments` | Powers `applicationLinks` metric on `/api/dashboard/stats` |
| `suggestions` | Admin paginated suggestion list | `Suggestion.find(filter).sort({ createdAt: -1 }).skip((page - 1) * limit).limit(limit).lean()` + `Suggestion.countDocuments(filter)` | `SuggestionModel.findPaginated` (`models/Suggestion.ts`) | Filters optionally by `type` and `status` |

### 5.3 UPDATE & UPSERT Operations

| Collection | Purpose | Mongoose Method / Query | Code Location | Explanation |
| :--- | :--- | :--- | :--- | :--- |
| `users` | Update language preference | `UserMongoModel.updateOne({ _id }, { $set: { preferredLanguage } })` | `UserModel.updateOne` <- `routes/profile.ts` | Syncs user language when saved on `/profile` |
| `profiles` | Create or update household profile | `ProfileMongoModel.findOneAndUpdate({ userId }, { $set: { ...update, userId, updatedAt } }, { upsert: true, new: true }).lean()` | `ProfileModel.findOneAndUpdate` <- `routes/auth.ts`, `routes/profile.ts` | Idempotently creates or updates 1:1 profile |
| `schemes` | Admin edit scheme | `SchemeMongoModel.findOneAndUpdate(query, { $set: data }, { new: true }).lean()` | `SchemeModel.findByIdAndUpdate` <- `routes/admin.ts` | Matches by `_id` or `slug` and returns updated doc |
| `eligibilitycriterias` | Create or replace scheme rules | `CriteriaMongoModel.findOneAndUpdate({ schemeId }, { $set: { schemeId, rules } }, { upsert: true, new: true }).lean()` | `CriteriaModel.findOneAndUpdate` <- `routes/admin.ts` | Upserts 1:1 criteria rule array |
| `savedschemes` | Idempotent bookmark creation | `SavedSchemeMongoModel.findOneAndUpdate({ userId, schemeId }, { $setOnInsert: { userId, schemeId, savedAt } }, { upsert: true, new: true }).lean()` | `SavedSchemeModel.create` <- `routes/userActions.ts` | Prevents race-condition duplicate errors |
| `applications` | Update or insert application status | `ApplicationMongoModel.findOneAndUpdate({ userId, schemeId }, { $set: { status }, $setOnInsert: { linkClickedAt, userId, schemeId } }, { upsert: true, new: true }).lean()` | `ApplicationModel.findOneAndUpdate` <- `routes/userActions.ts` | Updates status (`clicked`/`applied`/`not_applied`) |
| `suggestions` | Admin updates triage status | `Suggestion.findByIdAndUpdate(id, { status }, { new: true }).lean()` | `SuggestionModel.updateStatus` <- `routes/admin.ts` | Sets `status` to `new`/`planned`/`done`/`rejected` |
| `schemes`, `eligibilitycriterias`, `users`, `profiles`, `savedschemes` | Idempotent CLI/bootstrap seeding | `SchemeMongoModel.bulkWrite(updateOne ... upsert: true)`, `CriteriaMongoModel.bulkWrite(...)`, `UserMongoModel.updateOne({ email }, { $setOnInsert }, { upsert: true })`, `ProfileMongoModel.updateOne(...)`, `SavedSchemeMongoModel.updateOne(...)` | `upsertSeedData` (`server/src/models/index.ts`) | Upserts 60 schemes & rules by `slug`/`schemeId` while preserving existing user data via `$setOnInsert` |

### 5.4 DELETE Operations

| Collection | Purpose | Mongoose Method / Query | Code Location | Explanation |
| :--- | :--- | :--- | :--- | :--- |
| `users` (+ cascade) | Admin deletes non-admin user | `UserMongoModel.findByIdAndDelete(id)` followed by `Promise.all([ProfileMongoModel.deleteOne({ userId: uid }), SavedSchemeMongoModel.deleteMany({ userId: uid }), ApplicationMongoModel.deleteMany({ userId: uid })])` | `UserModel.deleteById` <- `DELETE /api/admin/users/:id` | Cascades deletion to `profiles`, `savedschemes`, `applications` (`suggestions` not deleted) |
| `schemes` (+ `eligibilitycriterias`) | Admin deletes scheme and rules | `SchemeMongoModel.findByIdAndDelete(existing._id)` + `CriteriaMongoModel.deleteOne({ schemeId: existing._id })` | `SchemeModel.findByIdAndDelete` + `routes/admin.ts` | Removes scheme and its criteria doc (`savedschemes`/`applications` not deleted) |
| `savedschemes` | User removes bookmark | `SavedSchemeMongoModel.deleteOne({ userId, schemeId })` | `SavedSchemeModel.deleteOne` <- `DELETE /api/saved/:schemeId` | Deletes user's saved entry |
| `suggestions` | Admin deletes suggestion | `Suggestion.findByIdAndDelete(id)` | `SuggestionModel.deleteById` <- `DELETE /api/admin/suggestions/:id` | Permanently removes suggestion document |

---

## 6. Complete API Documentation

All endpoints are served under `/api/*` using JSON (`Content-Type: application/json`). Authenticated routes require `Authorization: Bearer <JWT>`. Rate limiters apply to `/api/auth/*` (`100` req / `15 min` per IP) and `POST /api/suggestions` (`5` req / `1 hr` per IP).

### 6.1 Master API Endpoints Table

| # | Method & Path | Purpose | Auth / Role | Params / Query | Collections Accessed | DB Operations | Success / Error Codes |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| 1 | `GET /api/health` | Check storage mode & counts | Public | None | `schemes` | `countDocuments`, `countVerified` | `200` / `500`, `503` |
| 2 | `POST /api/auth/register` | Register citizen account & default profile | Public (Rate limited) | Body: `name`, `email`, `password`, `preferredLanguage?` | `users`, `profiles` | `findOne`, `create` (`users`), `findOneAndUpdate` upsert (`profiles`) | `201` / `400`, `429`, `500`, `503` |
| 3 | `POST /api/auth/login` | Authenticate user & issue 7d JWT | Public (Rate limited) | Body: `email`, `password` | `users` | `findOne` | `200` / `400`, `401`, `429`, `500`, `503` |
| 4 | `GET /api/auth/me` | Fetch current logged-in user | JWT (`user`/`admin`) | None | `users` | `findById` | `200` / `401`, `404`, `500`, `503` |
| 5 | `GET /api/profile` | Fetch current user's demographic profile | JWT (`user`/`admin`) | None | `profiles` | `findOne` (returns default skeleton if missing) | `200` / `401`, `500`, `503` |
| 6 | `PUT /api/profile` | Upsert profile & optional language sync | JWT (`user`/`admin`) | Body: `age?`, `incomeRange?`, `state?`, `category?`, `occupation?`, `familySize?`, `preferredLanguage?` | `profiles`, `users` | `findOneAndUpdate` upsert (`profiles`), `updateOne` (`users`) | `200` / `400`, `401`, `500`, `503` |
| 7 | `GET /api/schemes` | Paginated public scheme search/filter | Public | Query: `q?`, `category?`, `state?`, `level?`, `page=1`, `limit=12` (max 50) | `schemes` | `find` + `countDocuments` | `200` / `500`, `503` |
| 8 | `GET /api/schemes/meta` | Cached category & level statistics | Public | None | `schemes`, `eligibilitycriterias` (via 5s cache) | `find` (`schemes` + `eligibilitycriterias`) | `200` / `500`, `503` |
| 9 | `GET /api/schemes/quick-catalog` | All active schemes + rules for live client preview | Public | None | `schemes`, `eligibilitycriterias` (via 5s cache) | `find` (`schemes` + `eligibilitycriterias`) | `200` / `500`, `503` |
| 10 | `GET /api/schemes/:id` | Single scheme details + criteria summary | Public | Param: `id` (ObjectId or `slug`) | `schemes`, `eligibilitycriterias` | `findOne` (`schemes`), `findOne` (`eligibilitycriterias`) | `200` / `404`, `500`, `503` |
| 11 | `POST /api/schemes/match` | Match user profile against active schemes | JWT (`user`/`admin`) | Optional Body overrides profile fields | `profiles`, `schemes`, `eligibilitycriterias` | `findOne` (`profiles`), cached `find` (`schemes`, `criteria`) | `200` / `401`, `500`, `503` |
| 12 | `POST /api/match` | Identical match endpoint mounted on `/api` (`userActions.ts`) | JWT (`user`/`admin`) | Optional Body overrides profile fields | `profiles`, `schemes`, `eligibilitycriterias` | `findOne` (`profiles`), cached `find` (`schemes`, `criteria`) | `200` / `401`, `500`, `503` |
| 13 | `POST /api/saved` | Bookmark a scheme | JWT (`user`/`admin`) | Body: `{ schemeId }` | `schemes`, `savedschemes` | `findById` (`schemes`), `findOne` + `findOneAndUpdate` upsert (`savedschemes`) | `201` (new), `200` (existing) / `400`, `401`, `404`, `500`, `503` |
| 14 | `GET /api/saved` | List user's saved schemes (enriched) | JWT (`user`/`admin`) | None | `savedschemes`, `schemes` | `find` (`savedschemes`), batch `$in` `find` (`schemes`) | `200` / `401`, `500`, `503` |
| 15 | `DELETE /api/saved/:schemeId` | Remove bookmark | JWT (`user`/`admin`) | Param: `schemeId` | `savedschemes` | `deleteOne` | `200` / `401`, `500`, `503` |
| 16 | `POST /api/applications/click` | Log official portal link click | JWT (`user`/`admin`) | Body: `{ schemeId, status='clicked' }` | `applications` | `create` | `200` / `400`, `401`, `500`, `503` |
| 17 | `POST /api/applications/status` | Upsert application status | JWT (`user`/`admin`) | Body: `{ schemeId, status }` | `applications` | `findOneAndUpdate` upsert | `200` / `400`, `401`, `500`, `503` |
| 18 | `GET /api/dashboard/stats` | Personal dashboard KPIs + top 3 matches | JWT (`user`/`admin`) | None | `savedschemes`, `applications`, `profiles`, `schemes`, `eligibilitycriterias` | `countDocuments` x2, `findOne`, cached `find` | `200` / `401`, `500`, `503` |
| 19 | `POST /api/suggestions` | Submit community suggestion (anti-spam honeypot) | Public (Optional JWT; Rate limited 5/hr) | Body: `type`, `title?`, `details?`, `schemeName?`, `schemeState?`, `schemeLink?`, `targetGroup?`, `name?`, `email?`, `userId?`, `honeypot?`, `website?` | `suggestions` | `create` | `201` / `400`, `429`, `500`, `503` |
| 20 | `GET /api/admin/schemes` | List all schemes (incl. inactive) + rules | JWT + `admin` role | None | `schemes`, `eligibilitycriterias` | `find` (`schemes`), `find` (`eligibilitycriterias`) | `200` / `401`, `403`, `500`, `503` |
| 21 | `POST /api/admin/schemes` | Create scheme (+ optional rules) | JWT + `admin` role | Body: `title`, `shortDescription`, `category`, `slug?`, `level?`, `state?`, `benefits?`, `documentsRequired?`, `applyUrl?`, `sourceUrl?`, `rules?`, `isActive?`, `verified?`, `lastVerified?`, `isSample?`, `translations?` | `schemes`, `eligibilitycriterias` | `create` (`schemes`), optional `findOneAndUpdate` upsert (`criteria`) | `201` / `400`, `401`, `403`, `500`, `503` |
| 22 | `PUT /api/admin/schemes/:id` | Update scheme (+ optional rules) | JWT + `admin` role | Param: `id` (ObjectId or `slug`); Body: partial scheme fields + `rules?` | `schemes`, `eligibilitycriterias` | `findById`, `findByIdAndUpdate`, optional `findOneAndUpdate` upsert (`criteria`) | `200` / `401`, `403`, `404`, `500`, `503` |
| 23 | `DELETE /api/admin/schemes/:id` | Delete scheme & its criteria rules | JWT + `admin` role | Param: `id` (ObjectId or `slug`) | `schemes`, `eligibilitycriterias` | `findById`, `findByIdAndDelete`, `deleteOne` (`criteria`) | `200` / `401`, `403`, `404`, `500`, `503` |
| 24 | `PUT /api/admin/criteria/:schemeId` | Replace criteria rules for a scheme | JWT + `admin` role | Param: `schemeId`; Body: `{ rules: [...] }` | `schemes`, `eligibilitycriterias` | `findById` (`schemes`), `findOneAndUpdate` upsert (`criteria`) | `200` / `400`, `401`, `403`, `404`, `500`, `503` |
| 25 | `GET /api/admin/suggestions` | List suggestions (paginated, filtered) | JWT + `admin` role | Query: `type?`, `status?`, `page=1`, `limit=20` | `suggestions` | `find` + `countDocuments` | `200` / `401`, `403`, `500`, `503` |
| 26 | `PATCH /api/admin/suggestions/:id` | Update suggestion triage status | JWT + `admin` role | Param: `id`; Body: `{ status }` | `suggestions` | `findByIdAndUpdate` | `200` / `400`, `401`, `403`, `404`, `500`, `503` |
| 27 | `DELETE /api/admin/suggestions/:id` | Delete suggestion | JWT + `admin` role | Param: `id` | `suggestions` | `findByIdAndDelete` | `200` / `401`, `403`, `404`, `500`, `503` |
| 28 | `GET /api/admin/users` | List registered users (`passwordHash` excluded) | JWT + `admin` role | None | `users` | `find({}, { passwordHash: 0 })` | `200` / `401`, `403`, `500`, `503` |
| 29 | `DELETE /api/admin/users/:id` | Delete non-admin user & user data | JWT + `admin` role | Param: `id` | `users`, `profiles`, `savedschemes`, `applications` | `findById`, `findByIdAndDelete`, `deleteOne`/`deleteMany` | `200` / `400`, `401`, `403`, `404`, `500`, `503` |

### 6.2 Sample Request & Response Payloads (Representative Endpoints)

- **`POST /api/auth/register`**
  ```json
  // Request
  { "name": "Kiran Shetty", "email": "kiran@example.com", "password": "Password@123", "preferredLanguage": "kn" }
  // Response (201 Created)
  {
    "token": "<jwt_token_redacted>",
    "user": { "id": "6b06d386b0d15fb2a4eb1220", "name": "Kiran Shetty", "email": "kiran@example.com", "role": "user", "preferredLanguage": "kn" }
  }
  ```
- **`POST /api/match`** (Headers: `Authorization: Bearer <token>`)
  ```json
  // Request (empty uses saved DB profile, or pass overrides)
  { "age": 62, "incomeRange": "low", "state": "Karnataka", "category": ["senior_citizen"] }
  // Response (200 OK)
  [
    {
      "scheme": { "_id": "6b06766fcc302ed9872d9785", "slug": "kar-006-sandhya-suraksha-yojana", "title": "Sandhya Suraksha Yojana (ಸಂಧ್ಯಾ ಸುರಕ್ಷಾ ಯೋಜನೆ)" },
      "match": "Medium",
      "reasons": ["Resident of Karnataka", "Senior Citizen (Age 60+)", "Low-income household"],
      "missing": ["Confirm specific household, ration card, or income conditions on official portal"]
    }
  ]
  ```
- **`GET /api/admin/users`** (Headers: `Authorization: Bearer <admin_token>`)
  ```json
  // Response (200 OK, Cache-Control: no-store)
  {
    "users": [
      { "_id": "6b06766fcc302ed9872d97f8", "name": "Administrator", "email": "admin@schemesaathi.test", "role": "admin", "preferredLanguage": "en", "createdAt": "2026-11-25T05:47:27.000Z" }
    ],
    "total": 1
  }
  ```

---

## 7. API Keys and Environment Variables

### 7.1 Environment Variables Inventory (Audited from Codebase)

| Variable Name | Service / Role | Where Used | Public vs. Secret | Status in Workspace / Deployment |
| :--- | :--- | :--- | :--- | :--- |
| `MONGODB_URI` | MongoDB Atlas connection string | `server/src/config/db.ts` (`getMongoUriFromEnv`) | **Secret** (Server-only) | Configured in Vercel & AI Studio Secrets (placeholder `""` in `.env.example`; not present in agent shell `env`). |
| `MONGO_URI`, `MONGODB_URL`, `MONGO_URL`, `DATABASE_URL` | Fallback aliases for MongoDB connection string | `server/src/config/db.ts` | **Secret** (Server-only) | Optional aliases; `DATABASE_URL` accepted only if starting with `mongodb://` or `mongodb+srv://`. |
| `JWT_SECRET` | HMAC-SHA256 signing key for auth JWTs | `server/src/utils/jwt.ts` (`getJwtSecret`) | **Secret** (Server-only) | Placeholder in `.env.example`; falls back to `crypto.randomBytes(32)` per process if unset. **Unverified in Vercel/Cloud secrets.** |
| `PORT` | HTTP listening port | `server.ts` | Non-secret config | Defaults to `3000` (AI Studio dev runs on `3000`; shell env shows `PORT=8080`). |
| `NODE_ENV` | Runtime mode (`development` \| `production`) | `server.ts`, `config/db.ts`, `models/index.ts`, `models/Suggestion.ts` | Non-secret config | `development` in AI Studio dev; `production` in `npm run start` / Vercel. |
| `CLIENT_URL` | Allowed CORS frontend origin | `server/src/app.ts` | Non-secret config | Placeholder in `.env.example`; configured in server env for external Vercel origin. |
| `APP_URL` | Injected host URL allowed by CORS | `server/src/app.ts` | Non-secret config | Configured in container env (`https://ais-dev-...run.app`). |
| `VERCEL_URL` | Injected Vercel deployment hostname allowed by CORS | `server/src/app.ts` | Non-secret config | Automatically set by Vercel at runtime (`https://${VERCEL_URL}`). |
| `DISABLE_HMR` | Disables Vite HMR & file watching in AI Studio | `vite.config.ts` | Non-secret config | Set by AI Studio environment. |
| `GEMINI_API_KEY` | Google Gemini API key placeholder | `.env.example` only (not read in any `.ts`/`.tsx` file) | **Secret** | **Unused in codebase.** `@google/genai` is in `package.json`, `metadata.json` declares capability, but no AI API calls exist. |

- **Client-side (`VITE_*`) variables:** None (`import.meta.env` is not used in `src/`).

### 7.2 Key Security Distinctions
1. **API Key:** A static credential identifying an application to an external third-party API (e.g., `GEMINI_API_KEY` if used). It authorizes the *application*, not individual end-users.
2. **MongoDB Connection URI (`MONGODB_URI`):** A database DSN (`mongodb+srv://<username>:<password>@<cluster>/<db>?...`) containing network host, database name, and DB authentication credentials used exclusively by the backend Mongoose driver.
3. **JWT Secret (`JWT_SECRET`):** A private server-side cryptographic key used to sign and verify the HMAC-SHA256 signature of JSON Web Tokens. Anyone possessing it can forge valid user or admin tokens.
4. **Authentication Token (JWT):** A short-lived, per-session signed credential issued to a specific logged-in user (`{ id, role, iat, exp }`) and sent by the browser in `Authorization: Bearer <token>` on protected API requests.

---

## 8. API Testing and Postman

### 8.1 Postman Setup Procedure
1. Create a Postman Environment (e.g., `SchemeSaathi - Local` or `SchemeSaathi - Prod`) with variables:
   - `baseUrl`: `http://localhost:3000/api` (or `https://scheme-saathi-henna-chi.vercel.app/api`)
   - `userToken`, `adminToken`, `schemeId`, `userId`, `suggestionId`
2. In Login requests, add a **Post-response Test Script** to capture tokens automatically:
   ```javascript
   pm.test("Status is 200", () => pm.response.to.have.status(200));
   const data = pm.response.json();
   if (data.token) pm.environment.set("userToken", data.token);
   ```
3. Set `Authorization` -> `Bearer Token` -> `{{userToken}}` (or `{{adminToken}}` for `/admin/*`) and `Content-Type: application/json` for body requests.

### 8.2 Postman Test Cases Matrix

> **Verification Distinction:**
> - **Executed Automated Suite (`npm test`):** `38/38` subtests passed on `2026-11-28` against the Express app using the in-memory datastore (`server/tests/authAndAdminUsers.test.ts`, `eligibilityEngine.test.ts`, `features.test.ts`, `rateLimitKey.test.ts`).
> - **Executed Live HTTP Check:** `GET https://scheme-saathi-henna-chi.vercel.app/api/health` returned `200` (`storageMode: "mongodb"`, `schemeCount: 60`) on `2026-11-28`; `GET http://localhost:3000/api/health` returned `503` at that moment in the sandbox.
> - **Expected (Not Executed in Postman GUI):** All table rows below define reproducible Postman test expectations derived from the route code.

| Test ID | Endpoint & Method | Scenario | Headers | Sample JSON Input | Expected Status & Response | Expected DB Change |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| **TC-01** | `GET {{baseUrl}}/health` | Positive: Verify DB connectivity | None | None | `200` `{"storageMode":"mongodb","schemeCount":60,...}` | None (Read-only) |
| **TC-02** | `POST {{baseUrl}}/auth/register` | Positive: Register new user | `Content-Type: application/json` | `{"name":"Meera Nair","email":"meera@example.com","password":"Password@123","preferredLanguage":"en"}` | `201` `{token, user:{role:"user",...}}` | Inserts 1 doc in `users`, upserts 1 doc in `profiles` |
| **TC-03** | `POST {{baseUrl}}/auth/register` | Negative: Duplicate email | `Content-Type: application/json` | Same email as TC-02 | `400` `{"message":"An account with this email already exists."}` | None |
| **TC-04** | `POST {{baseUrl}}/auth/register` | Negative: Short password / missing name | `Content-Type: application/json` | `{"name":"A","email":"bad","password":"123"}` | `400` Validation error message | None |
| **TC-05** | `POST {{baseUrl}}/auth/login` | Negative: NoSQL operator injection payload | `Content-Type: application/json` | `{"email":{"$gt":""},"password":{"$ne":""}}` | `400` `{"message":"Email and password are required."}` *(Verified in `npm test`)* | None |
| **TC-06** | `POST {{baseUrl}}/auth/login` | Positive: Valid login | `Content-Type: application/json` | `{"email":"meera@example.com","password":"Password@123"}` | `200` `{token, user}` | None |
| **TC-07** | `POST {{baseUrl}}/auth/login` | Negative: Wrong password | `Content-Type: application/json` | `{"email":"meera@example.com","password":"Wrong"}` | `401` `{"message":"Invalid email or password."}` | None |
| **TC-08** | `GET {{baseUrl}}/profile` | Negative: Missing or invalid JWT | `Authorization: Bearer badtoken` | None | `401` `{"message":"Invalid or expired token..."}` | None |
| **TC-09** | `PUT {{baseUrl}}/profile` | Positive: Update profile + language | `Bearer {{userToken}}` | `{"age":25,"incomeRange":"low","state":"Karnataka","category":["student"],"familySize":4,"preferredLanguage":"kn"}` | `200` Updated profile doc | Upserts `profiles`; updates `users.preferredLanguage` |
| **TC-10** | `PUT {{baseUrl}}/profile` | Negative: Invalid age (`>125`) | `Bearer {{userToken}}` | `{"age":200}` | `400` `{"message":"Age must be a valid number between 0 and 125."}` | None |
| **TC-11** | `GET {{baseUrl}}/schemes?q=Gruha&page=1&limit=12` | Positive: Search & paginate | None | None | `200` `{schemes:[...], total, page:1, totalPages, limit:12}` | None |
| **TC-12** | `GET {{baseUrl}}/schemes/64f000000000000000000000` | Negative: Non-existent ID / invalid ID | None | None | `404` `{"message":"Scheme not found"}` | None |
| **TC-13** | `POST {{baseUrl}}/saved` | Positive: Bookmark scheme | `Bearer {{userToken}}` | `{"schemeId":"{{schemeId}}"}` | `201` `{message, saved}` (`200` if already saved) | Upserts `savedschemes` |
| **TC-14** | `DELETE {{baseUrl}}/saved/{{schemeId}}` | Positive: Remove bookmark | `Bearer {{userToken}}` | None | `200` `{"message":"Scheme removed from saved list"}` | Deletes from `savedschemes` |
| **TC-15** | `POST {{baseUrl}}/suggestions` | Negative: Honeypot spam field populated | `Content-Type: application/json` | `{"type":"feature","title":"Test","details":"Test","website":"http://spam.test"}` | `400` `{"message":"Submission rejected."}` *(Verified in `npm test`)* | None |
| **TC-16** | `GET {{baseUrl}}/admin/users` | Negative: Standard user RBAC check | `Bearer {{userToken}}` | None | `403` `{"message":"Access denied. Requires 'admin' privilege."}` *(Verified in `npm test`)* | None |
| **TC-17** | `POST {{baseUrl}}/admin/schemes` | Positive: Admin creates scheme + rules | `Bearer {{adminToken}}` | `{"title":"Test Scheme","shortDescription":"Desc","category":"education","level":"state","state":"Karnataka","rules":[{"field":"age","op":"gte","value":18,"required":true,"label":"18+"}]}` | `201` `{message, scheme}` | Inserts into `schemes` & upserts `eligibilitycriterias` |
| **TC-18** | `PUT {{baseUrl}}/admin/schemes/{{schemeId}}` | Positive: Admin verifies scheme | `Bearer {{adminToken}}` | `{"verified":true}` | `200` Updated scheme with `lastVerified` timestamp | Updates `schemes` |
| **TC-19** | `DELETE {{baseUrl}}/admin/users/{{userId}}` | Positive: Admin deletes user + cascade | `Bearer {{adminToken}}` | None | `200` `{"message":"User account deleted successfully"}` | Deletes user (`users`), profile (`profiles`), bookmarks (`savedschemes`), logs (`applications`) |
| **TC-20** | `DELETE {{baseUrl}}/admin/users/{{adminId}}` | Negative: Self-delete / admin-delete protection | `Bearer {{adminToken}}` | None | `400` (self) / `403` (other admin) *(Verified in `npm test`)* | None |
| **TC-21** | `GET {{baseUrl}}/health` | Negative: DB unavailable in production | None | None (when `MONGODB_URI` missing or unreachable) | `503` `{"message":"Database service unavailable..."}` *(Verified via `node server.ts` & local curl)* | None |

---

## 9. Database Testing (MongoDB Shell & Compass)

Connect via MongoDB Shell (`mongosh "<your-atlas-connection-string>"`) or **MongoDB Compass** using your Atlas connection URI:

1. **Connection & Collection Verification (`mongosh`):**
   ```javascript
   db.runCommand({ ping: 1 })
   show collections
   // Expect: applications, eligibilitycriterias, profiles, savedschemes, schemes, suggestions, users
   db.schemes.countDocuments({ isActive: { $ne: false } })
   db.users.countDocuments()
   ```
2. **CRUD Operations Verification:**
   ```javascript
   // CREATE
   const res = db.suggestions.insertOne({
     type: "feature", title: "DBMS Test", details: "Testing CRUD",
     status: "new", createdAt: new Date()
   });
   // READ
   db.suggestions.find({ _id: res.insertedId }).pretty();
   // UPDATE
   db.suggestions.updateOne({ _id: res.insertedId }, { $set: { status: "planned" } });
   // DELETE
   db.suggestions.deleteOne({ _id: res.insertedId });
   ```
3. **Data Validation & Unique Constraint Tests:**
   - Attempt inserting a duplicate `email` into `users` or duplicate `slug` into `schemes` -> MongoDB throws `E11000 duplicate key error`.
   - Note: Native MongoDB collections do not enforce Mongoose `enum` or `required` validations unless `$jsonSchema` validators are attached in Atlas—those rules are enforced by Mongoose when writes pass through the Node.js backend.
4. **Index & Query Plan Verification:**
   ```javascript
   db.schemes.getIndexes()
   db.savedschemes.getIndexes()
   db.schemes.find({ isActive: { $ne: false }, category: "women_child", level: "state", state: "Karnataka" }).explain("executionStats")
   ```
   *(In MongoDB Compass, open any collection -> **Indexes** tab to inspect unique/compound/text indexes, and **Explain Plan** tab to confirm `IXSCAN` instead of `COLLSCAN`.)*
5. **Relationship / Reference Integrity Check (`$lookup` in `mongosh`):**
   ```javascript
   // Verify every EligibilityCriteria maps to a valid Scheme (converting string schemeId to ObjectId)
   db.eligibilitycriterias.aggregate([
     { $addFields: { schemeObjId: { $toObjectId: "$schemeId" } } },
     { $lookup: { from: "schemes", localField: "schemeObjId", foreignField: "_id", as: "schemeDoc" } },
     { $match: { schemeDoc: { $size: 0 } } }
   ])
   // Expected: 0 orphaned documents
   ```

---

## 10. Database Security

### 10.1 Implemented Security Controls
- **Database Authentication & Secrets Boundary:** MongoDB Atlas uses URI-embedded authentication (`SCRAM-SHA-256` over TLS via `mongodb+srv://`), stored strictly in server environment variables (`MONGODB_URI`, etc.) and ignored from Git (`.env*` in `.gitignore`).
- **API Authentication & RBAC:**
  - Stateless JWTs (`HS256`, 7-day expiry) verified by `auth` middleware (`server/src/middleware/auth.ts`), which also re-checks that the user still exists in `users` (`UserModel.findById`).
  - Admin routes enforce `requireRole('admin')` (`HTTP 403` on non-admin access) and block deleting self (`400`) or other admins (`403`).
- **Password Protection:** Passwords are salted and hashed with `bcryptjs` (`genSalt(10)` + `hash`) before insertion (`routes/auth.ts`). `UserModel.findAll()` uses explicit projection `{ passwordHash: 0 }`.
- **Input Validation & NoSQL Injection Mitigation:**
  - `POST /api/auth/register` and `POST /api/auth/login` strictly enforce `typeof === 'string'` on credentials, rejecting object operator payloads (`{ "$gt": "" }`) with `400`.
  - `SchemeModel.findById` / `UserModel.findOne` check `mongoose.isValidObjectId` before querying `_id`.
  - Search queries escape regex metacharacters (`escapeRegex`) to prevent ReDoS/regex injection.
  - `suggestionValidation.ts` strips control characters and `<`/`>` tags, enforces `http:`/`https:` URLs, validates field lengths, and checks honeypot fields (`honeypot`, `website`).
- **HTTP & Network Protections:** `helmet()` sets security headers; `cors()` validates origins against `CLIENT_URL`, `APP_URL`, `VERCEL_URL`, `localhost`, and AI Studio host patterns (`credentials: true`); `express-rate-limit` throttles `/api/auth` (`100/15m`) and `/api/suggestions` (`5/1h`) using a proxy-safe `rateLimitKeyGenerator` with `app.set('trust proxy', 1)`.

### 10.2 Potential Security Vulnerabilities & Gaps (Unmitigated in Current Code)
1. **In-Memory Fallback `JWT_SECRET`:** If `JWT_SECRET` is omitted in production/serverless, `getJwtSecret()` generates a random secret per instance, invalidating tokens across serverless cold starts or multiple instances.
2. **`localStorage` Token Storage:** JWTs are persisted in `localStorage` (`schemesaathi_token`), which is accessible to JavaScript in the event of an XSS vulnerability (compared to `HttpOnly; Secure; SameSite` cookies).
3. **Unvalidated `Object` Injection in Other Routes:** Unlike `/api/auth/*`, routes such as `PUT /api/profile` (`state`, `occupation`), `POST /api/admin/schemes` (`category`, `level`, `translations`), and `POST /api/applications/click` (`schemeId`) do not apply a global `express-mongo-sanitize` middleware or `zod` schema validator—relying instead on Mongoose casting and per-field checks.
4. **`UserModel.findOne` / `findById` Return `passwordHash` Internally:** While routes construct explicit safe DTOs (`{ id, name, email, role, preferredLanguage }`), `UserModel.findOne`/`findById` do not strip `passwordHash` at the model layer.
5. **Permissive Wildcard Subdomain CORS Regex:** Any `https://ais-(dev|pre)-*.run.app` origin is allowed by regex in `server/src/app.ts`.

---

## 11. System Data Flow

### 11.1 End-to-End Request Lifecycle
1. User submits an action in the React SPA (e.g., logging in, saving a profile, or creating a scheme as admin).
2. Axios (`src/api/axios.ts`) sends an HTTPS JSON request to `/api/*` with `Authorization: Bearer <token>` if signed in.
3. On Vercel, `vercel.json` rewrites `/api/(.*)` to `api/index.ts`; locally/Cloud Run, Express in `server.ts` handles `/api/*` directly.
4. Security middleware (`helmet`, `cors`, `morgan`, `express.json`, `ensureDBReady()`, `rateLimit`, `auth`, `requireRole`) validates the request.
5. The route handler calls the corresponding Model Adapter, which translates the request into a Mongoose query sent over TLS to MongoDB Atlas.
6. MongoDB executes the indexed query/write and returns BSON documents -> Mongoose converts them to JS objects -> `normalizeDoc` stringifies `_id` -> Express returns JSON -> React updates state/UI.

### 11.2 Mermaid Sequence Diagram

```mermaid
sequenceDiagram
    autonumber
    actor Citizen as User (Browser)
    participant SPA as React SPA (Axios + AuthContext)
    participant API as Express REST API (/api/*)
    participant Cache as SchemeCache & EligibilityEngine
    participant DB as MongoDB Atlas (Mongoose ODM)

    Note over Citizen,DB: Flow 1: Registration & Profile Initialization
    Citizen->>SPA: Submit Register form (name, email, password, lang)
    SPA->>API: POST /api/auth/register
    API->>API: Validate string types, hash password (bcrypt)
    API->>DB: UserMongoModel.create(...) & ProfileMongoModel.findOneAndUpdate(upsert)
    DB-->>API: Saved User & Profile documents (_id)
    API-->>SPA: 201 Created { token (JWT), user }
    SPA->>SPA: Store JWT & user in localStorage, navigate to /profile

    Note over Citizen,DB: Flow 2: Personalized Scheme Matching
    Citizen->>SPA: Open /recommendations (with Bearer JWT)
    SPA->>API: POST /api/match
    API->>API: auth middleware verifies JWT & user existence
    API->>DB: ProfileMongoModel.findOne({ userId })
    DB-->>API: User Profile document
    API->>Cache: getCachedActiveSchemesWithRules()
    alt Cache Miss or Expired (>5s)
        Cache->>DB: SchemeMongoModel.find(active) & CriteriaMongoModel.find({ schemeId: { $in } })
        DB-->>Cache: 60 Schemes + 60 Criteria documents
    end
    Cache-->>API: SchemesWithRules[]
    API->>Cache: matchSchemes(profile, schemesWithRules)
    Cache-->>API: Ranked High/Medium MatchResult[] + reasons + missing
    API-->>SPA: 200 OK MatchResult[]
    SPA-->>Citizen: Render ranked scheme cards & rule explanations
```

---

## 12. Technical Limitations and Future Improvements

### 12.1 Existing Database & Architecture Limitations
- **String Pseudo-Foreign Keys:** `userId` and `schemeId` are stored as `String` rather than `Schema.Types.ObjectId` with `ref`, preventing native Mongoose `.populate()` and database-level reference typing.
- **No Multi-Document Transactions:** Multi-collection mutations (`UserModel.deleteById`, `SchemeModel.findByIdAndDelete`, `POST /api/auth/register`) run sequential/parallel writes without MongoDB `ClientSession` transactions—a mid-request failure can leave partial state.
- **Incomplete Cascade Deletion on Schemes:** Deleting a scheme removes its `eligibilitycriterias` document, **not** orphaned references in `savedschemes` or `applications` (`GET /api/saved` silently filters missing schemes, and `applications` keeps orphan counts).
- **Missing Indexes on Lookup Fields:** `savedschemes.schemeId`, `applications.schemeId`, and `suggestions.userId` are not indexed; reverse lookups or analytics by scheme would require collection scans.
- **Regex Search vs. Text Index:** `schemes` defines `{ title: 'text', shortDescription: 'text' }`, yet `buildMongoSchemeFilter` executes multi-field `$regex` scans instead of `$text`, which cannot use standard B-Tree indexes efficiently at large scale.
- **Unpaginated Admin Endpoints:** `GET /api/admin/schemes` and `GET /api/admin/users` return all documents in a single response without pagination.
- **In-Memory Cache Limitation in Serverless:** `schemeCache.ts` caches per serverless container instance (5s TTL); an admin update invalidates only the instance handling that `PUT`/`DELETE`, meaning other warm Vercel instances can serve up to 5 seconds of stale data.
- **Documentation & Dependency Drift:** `README.md` still describes older counts (`22`/`12` schemes) vs. the actual `60` schemes in `server/src/seed/schemes.json` & `src/data/schemes.ts`, and `@google/genai` is installed in `package.json` without being used.
- **Test Scope Limitation:** `npm test` tests only the Express app + in-memory `Map` datastore; there is no automated integration test suite executing directly against a live MongoDB instance.

### 12.2 Recommended Future Improvements
1. **Schema & Integrity:** Migrate `userId`/`schemeId` fields to `Schema.Types.ObjectId` with `ref`, wrap multi-collection operations in MongoDB replica-set transactions, and cascade scheme deletions to `savedschemes` and `applications`.
2. **Query & Index Optimization:** Add indexes on `{ schemeId: 1 }` (`savedschemes`, `applications`) and `{ userId: 1 }` (`suggestions`); use MongoDB Atlas Search or `$text` scoring for catalog search; paginate `/api/admin/schemes` and `/api/admin/users`.
3. **Security Hardening:** Move JWT storage from `localStorage` to `HttpOnly; Secure; SameSite=Lax` cookies (or short-lived memory tokens + refresh tokens), enforce `zod` + `express-mongo-sanitize` on all write routes, require `JWT_SECRET` in production, and restrict CORS regexes strictly to explicit origins.
4. **Scalability & Observability:** Replace per-instance in-memory caching with Redis/Upstash for multi-instance cache invalidation, and add live MongoDB Memory Server (`mongodb-memory-server`) tests to CI.

---

## 13. Glossary of Key Terms

- **BSON (Binary JSON):** Binary-encoded serialization format used internally by MongoDB to store documents (supporting types like `ObjectId` and `Date`).
- **Collection:** A grouping of MongoDB documents (analogous to a table in RDBMS, without rigid column enforcement at the storage engine level).
- **Compound Index:** A single index structure holding references to multiple fields (e.g., `{ userId: 1, schemeId: 1 }`) to support multi-predicate queries and composite uniqueness.
- **Document:** A single JSON-like record (`{ key: value }`) stored inside a MongoDB collection.
- **Embedded Document / Subdocument:** A nested object or array stored directly inside a parent document (`schemes.translations`, `eligibilitycriterias.rules`), reducing the need for joins.
- **JWT (JSON Web Token):** A compact, URL-safe, cryptographically signed token (`header.payload.signature`) used for stateless API authentication.
- **Mongoose ODM (Object Data Modeling):** A Node.js library providing schema definitions, validation, type casting, index management, and query APIs over MongoDB.
- **NoSQL Injection:** An attack where untrusted JSON objects containing MongoDB operators (e.g., `{"$gt": ""}`) are passed into query filters to bypass authentication or extract data.
- **ObjectId:** MongoDB's 12-byte (24-hex-character) default unique primary key (`_id`).
- **RBAC (Role-Based Access Control):** Restricting system operations based on a user's assigned role (`'user'` vs. `'admin'`).
- **Upsert:** An atomic database operation (`update` with `{ upsert: true }`) that updates a matching document or inserts a new one if none exists.

---

## 14. References

1. MongoDB Inc., *MongoDB Manual (CRUD Operations, Indexes, Data Modeling, Security)*: https://www.mongodb.com/docs/manual/
2. MongoDB Inc., *MongoDB Atlas Documentation*: https://www.mongodb.com/docs/atlas/
3. Automattic / Mongoose, *Mongoose ODM v9 Documentation (Schemas, Models, Lean, Validation)*: https://mongoosejs.com/docs/guide.html
4. Express.js, *Express 4.x API Reference & Routing/Middleware*: https://expressjs.com/
5. IETF RFC 7519, *JSON Web Token (JWT)*: https://datatracker.ietf.org/doc/html/rfc7519
6. OWASP Foundation, *OWASP API Security Top 10 & NoSQL Injection Prevention Cheat Sheet*: https://cheatsheetseries.owasp.org/
7. Postman Learning Center, *Writing Tests & Managing Environments*: https://learning.postman.com/docs/
8. Vercel Documentation, *Express on Vercel & Rewrites Configuration*: https://vercel.com/docs/frameworks/backend/express

---

## 15. INFORMATION REQUIRING MANUAL VERIFICATION

The following details reside outside the accessible source files (or in external hosting dashboards / runtime secrets) and **could not be verified automatically** from this environment:

1. **Exact Live MongoDB Atlas Cluster, Region, Tier, and Database Name:** `MONGODB_URI` is injected as a hidden runtime secret in Vercel/AI Studio; therefore, the exact Atlas cluster hostname, cloud provider/region, M0/dedicated tier, and database name appended to the URI (whether `test` or a custom name) must be verified manually in MongoDB Atlas / Vercel Project Settings.
2. **Actual Live Document Counts Beyond `schemes`:** `GET https://scheme-saathi-henna-chi.vercel.app/api/health` verified `schemeCount: 60` (`verifiedCount: 0`, `storageMode: "mongodb"`) on `2026-11-28`, but live row counts for `users`, `profiles`, `eligibilitycriterias`, `savedschemes`, `applications`, and `suggestions` in MongoDB Atlas were not queried directly (an admin check or Atlas Data Explorer inspection is needed for current user-generated counts).
3. **MongoDB Atlas Network Access & Database User Permissions:** IP allowlist entries (e.g., `0.0.0.0/0` for Vercel serverless) and Atlas database user role (`readWriteAnyDatabase` vs. scoped `readWrite`) reside in the Atlas dashboard and cannot be read from code.
4. **Production `JWT_SECRET` & `CLIENT_URL` Values in Vercel:** Whether `JWT_SECRET` is explicitly configured in Vercel Environment Variables (versus falling back to runtime-generated secrets) cannot be verified from the repository alone.
5. **Local Sandbox Connectivity State at Report Generation Time:** While Vercel's `/api/health` returned `200` (`storageMode: "mongodb"`), `http://localhost:3000/api/health` inside the AI Studio dev container returned `503 ("Unable to connect to database right now. Please try again shortly.")` on `2026-11-28` due to transient sandbox-to-Atlas connectivity/configuration.
6. **Postman GUI Execution Results:** Postman test cases in Section 8 were derived from verified route implementations and validated partially via `npm test` (`38/38` in-memory tests) and `curl`, rather than executed inside the Postman desktop application.
