<!-- METARANG-7LANG-HEADER-START -->
<!-- METARANG-DOC-REV: 2026-12-20T20:32:07Z | 36d240086c24 -->
<div dir="rtl" lang="fa-IR" itemscope itemtype="https://schema.org/SoftwareSourceCode">
  <meta itemprop="name" content="WORLD-OF-METARANG / sso-web" />
  <meta itemprop="codeRepository" content="https://github.com/WORLD-OF-METARANG/sso-web" />
  <meta itemprop="programmingLanguage" content="TypeScript, TSX, Next.js 16 App Router, Tailwind CSS 4, Playwright" />
  <meta itemprop="license" content="https://www.gnu.org/licenses/agpl-3.0" />
  <meta itemprop="version" content="AUDIT-v2026.12.19-R3" />
  <meta itemprop="inLanguage" content="fa-IR" />

![Audit Version](https://raw.githubusercontent.com/WORLD-OF-METARANG/audit-engine/main/badges/org-audit-version.svg) ![40-Repo Readiness](https://raw.githubusercontent.com/WORLD-OF-METARANG/audit-engine/main/badges/org-stability.svg) ![8 Operational Flows](https://raw.githubusercontent.com/WORLD-OF-METARANG/audit-engine/main/badges/org-operational-flows.svg)

**زبان‌های رسمی (۷/۷):** [English](https://github.com/WORLD-OF-METARANG/sso-web/blob/main/README.md) · [فارسی](https://github.com/WORLD-OF-METARANG/sso-web/blob/main/docs/i18n/README.fa.md) · [العربية](https://github.com/WORLD-OF-METARANG/sso-web/blob/main/docs/i18n/README.ar.md) · [Русский](https://github.com/WORLD-OF-METARANG/sso-web/blob/main/docs/i18n/README.ru.md) · [简体中文](https://github.com/WORLD-OF-METARANG/sso-web/blob/main/docs/i18n/README.zh.md) · [Türkçe](https://github.com/WORLD-OF-METARANG/sso-web/blob/main/docs/i18n/README.tr.md) · [日本語](https://github.com/WORLD-OF-METARANG/sso-web/blob/main/docs/i18n/README.ja.md)

> **نقش معماری** (`frontend-engineering` · `REPO-014`): رابط کاربری احراز هویت یکپارچه تونل زمان (`accounts.irpsc.com`) روی Next.js 16.4.6 با پروکسی هم‌مبدا BFF (`src/proxy.ts` با رفتار fail-closed)، نشست‌های کوکی HttpOnly، صفر مورد `dangerouslySetInnerHTML`، اعتبارسنجی دقیق آدرس بازگشت OAuth، ورود کیف‌پول وب۳ و ۲۳ آزمون یکپارچه Playwright.
<!-- METARANG-7LANG-HEADER-END -->

# WORLD-OF-METARANG / `sso-web` (`REPO-014`)

**رابط کاربری رسمی احراز هویت یکپارچه تونل زمان (SSO) و OAuth 2.1 / PKCE** (`paradise-sso-web@0.1.0` با مجوز `GNU AGPL-3.0-only`) در برابر هسته Go مخزن `WORLD-OF-METARANG/sso-core` روی دامنه `accounts.irpsc.com`. این سامانه با معماری بسیار تمیز روی **Next.js 16.4.6** (`output: 'standalone'`)، **React 19.3.0**، **TypeScript 5.9.0** و **Tailwind CSS 4.3.3** نشست مرورگر را پشت پروکسی هم‌مبدا BFF (`src/proxy.ts`)، کوکی HttpOnly، صفر `dangerouslySetInnerHTML`، تطبیق دقیق آدرس بازگشت OAuth و احراز هویت کیف‌پول وب۳ ایزوله می‌کند (کامیت مرجع `24f44ac2864a242b66cfdb33eba5234284b0e704`).

---

## ۱. نقش معماری و جدول طبقه‌بندی حاکمیتی چهاربعدی (4D Taxonomy)

| بُعد حاکمیتی | مقدار راستی‌آزمایی‌شده از کد منبع | منبع شواهد |
| :--- | :--- | :--- |
| **شناسه و اسلاگ مخزن** | `REPO-014` · `WORLD-OF-METARANG/sso-web` | `audit-engine/catalog/index-40-repos.json` |
| **بسته و نسخه** | `paradise-sso-web@0.1.0 (Next.js 16.4.6 / React 19.3.0 BFF)` (`AGPL-3.0-only`) | `package.json`, `LICENSE` |
| **شاخه علمی** | `frontend-engineering` (`stage5a-portals`, Wave `MR-README-02-WAVE2`) | `technical-analysis.json` (`2.3.0`) |
| **صفحه اجرا** | `Web-Portal-SSR-SPA · nextjs-standalone-bff-proxy` | `next.config.*` / `nginx.conf` / `Dockerfile` |
| **سطح بحرانیت و آمادگی** | Tier-1-Mission-Critical · **91%** (`AUDIT-v2026.12.19-R3`) | `FORENSIC_DOSSIER.md` |
| **هش کامیت پایه** | `24f44ac2864a242b66cfdb33eba5234284b0e704` (`origin/main`) | `git rev-parse origin/main` |
| **ابعاد کدبیس** | `113` tracked files · `4,256` TS/TSX LOC · `724` Playwright E2E LOC (`4,980` total) | Direct Git + AST scan |
| **نمادهای صادرشده و آزمون‌ها** | **`63`** exported symbols (`49` modules) · **`23`** Playwright E2E cases (`11` spec files; `0` unit tests) | `code-graph/snapshots/repos/sso-web.symbols.json` |
| **گروه کاری بله (Bale)** | `5893559597` (`repo:sso-web`, shared with `sso-core`) | `github-bale-router/kv-seed.json` |
| **همتایان قفل اتمی** | `sso-core`, `shared-sdk`, `web-nextjs`, `app-reactjs`, `i18n-engine`, `ui-ux`, `ci-actions` | `repo-topology/topology/edges.json` |

---

## ۲. معماری بین‌مخزنی و نمودارهای جریان اجرا

### ۲.۱ نمودار توپولوژی بین‌مخزنی و شعاع انفجار

```mermaid
flowchart LR
    subgraph Client["Citizen / Relying-Party Browser"]
        AUTH["Next.js 16.4.6 App Router UI
/login · /register · /authorize · /account · /personal-info"]
        SESS["SessionProvider
Same-Origin HttpOnly Cookie Fetch (/api/*)"]
        WAL["Wallet Adapter (src/lib/wallet.ts)
MetaMask + WalletConnect v2.26"]
    end
    subgraph BFF["Same-Origin BFF Boundary (src/proxy.ts)"]
        PRX["Strict API_ORIGIN Validator
Fail-Closed HTTP 503 · Rewrites /api, /oauth, /web3, /sanctum"]
        HDR["Security Headers (next.config.ts)
X-Frame-Options: DENY · nosniff · HSTS · Partial CSP"]
    end
    subgraph CoreIdP["Identity Provider & Ecosystem RPs"]
        SSOC["sso-core (Go OAuth 2.1 / PKCE IdP)
API_ORIGIN"]
        RPS["Relying Parties
web-nextjs · app-reactjs · shop-3d-web · faqhub-web"]
    end
    AUTH --> SESS --> PRX --> SSOC
    AUTH --> WAL --> PRX
    HDR -. "Wraps All Responses" .-> AUTH
    RPS <-->|"OAuth 2.1 + PKCE Redirects"| AUTH
```

### ۲.۲ نمودار توالی درخواست و احراز هویت زمان‌اجرا

```mermaid
sequenceDiagram
    autonumber
    participant RP as Relying Party (web-nextjs / app-reactjs)
    participant Browser as Citizen Browser
    participant Proxy as sso-web (src/proxy.ts BFF)
    participant Consent as OAuthConsent (oauth-consent.tsx)
    participant IdP as sso-core (Go OAuth 2.1 Backend)

    RP->>Browser: Redirect -> /oauth/authorize?client_id=...&code_challenge=...&code_challenge_method=S256
    Browser->>Proxy: GET /oauth/authorize (rewritten to API_ORIGIN)
    Proxy->>IdP: Forward OAuth 2.1 PKCE Authorization Request
    IdP-->>Browser: Redirect -> /login?return_to=/oauth/authorize?...
    Browser->>Proxy: POST /login (Credentials or Web3 /web3/verify)
    Proxy->>IdP: Authenticate & issue HttpOnly Session Cookie
    Browser->>Consent: GET /authorize -> GET /api/oauth/consent
    Consent->>Proxy: POST /api/oauth/consent { auth_token, approve: true }
    Proxy->>IdP: Mint single-use authorization code
    IdP-->>Consent: { redirect: "https://<rp>/callback?code=...&state=..." }
    Consent->>Consent: Verify origin+pathname in consent.client.redirect_uris
    Consent-->>RP: window.location.assign(target.href)
```

---

## ۳. کالبدشکافی کدبیس و جدول کامل نمادهای کلیدی صادرشده

| مسیر ماژول | خطوط کد | نوع | نمادهای اصلی صادرشده / نقش ماژول |
| :--- | :---: | :--- | :--- |
| `src/proxy.ts` | 50 | `bff-proxy` | `proxy`, `config` — Next.js 16 BFF rewrite proxy; validates `API_ORIGIN` strictly & fails closed (`503`) in production |
| `next.config.ts` | 39 | `config` | `rewrites` (legacy URLs) + `headers` (`X-Frame-Options: DENY`, `nosniff`, `Referrer-Policy`, conditional HSTS, partial CSP — expand in `MR-SW-01`) |
| `src/app/layout.tsx` | 23 | `layout` | `RootLayout`, `metadata` — `<html lang='fa' dir='rtl'>`, wraps `SessionProvider` + `AppShell` |
| `src/components/auth/session-provider.tsx` | 62 | `auth` | `SessionProvider`, `useSession` — fetches `/api/account` with `credentials: 'same-origin'` & handles `logout` |
| `src/features/auth/oauth-consent.tsx` | 120 | `oauth` | `OAuthConsent` — fetches `/api/oauth/consent`, validates backend redirect against `consent.client.redirect_uris` |
| `src/features/auth/auth-form.tsx` | 440 | `auth` | `AuthForm` — login, register, password reset/confirm flows with Persian validation & `return_to` preservation |
| `src/lib/api.ts` | 101 | `client` | `api`, `apiForm`, `ApiError`, `message`, `User`, `PersonalInfo` — same-origin `no-store` JSON/multipart client |
| `src/lib/navigation.ts` | 19 | `security` | `oauthReturnTo`, `verificationTarget` — open-redirect protection confining `return_to` to `/oauth/authorize` |
| `src/lib/wallet.ts` | 28 | `web3` | `authenticateWallet`, `WalletKind` — MetaMask & WalletConnect v2.26 nonce `personal_sign` (`SEC-SW-02`: `chains:[1]` -> Arbitrum `42161` + SIWE) |
| `src/lib/persian-messages.ts` | 150 | `i18n` | `persianMessage`, `errorMessage`, `responseMessage` — Persian message normalization (`SEC-SW-04`: 7-locale expansion queued in `MR-SW-03`) |
| `src/features/account/dashboard.tsx` | 120 | `feature` | `Dashboard` — authenticated citizen hub & linked MetaRang portals |
| `src/features/profile/personal-info-form.tsx` | 290 | `feature` | `PersonalInfoForm` — KYC personal/company profile management |
| `playwright.config.ts` | 55 | `test-config` | Spawns real Go `sso-core` + Next.js dev server on `127.0.0.1:3100` for 11 Playwright integration specs (`23` cases) |
| `.github/workflows/metarang-core.yml` | 61 | `workflow` | `MetaRang Unified Governance & CI` (`ci-actions@v2` 4-gate caller) |

---

## ۴. ماتریس راستی‌آزمایی قراردادها، اتصال SDK و امنیت

| ویژگی قراردادی / معماری | وضعیت تأییدشده در کد منبع | همتای بین‌مخزنی / هدف هم‌ترازی |
| :--- | :--- | :--- |
| **BFF Same-Origin Boundary** | `src/proxy.ts` rewrites `/api/*`, `/oauth/*`, `/web3/*`, `/sanctum/csrf-cookie`, `/storage/*` & auth POSTs to validated `API_ORIGIN` (fail-closed `503`) | `sso-core` (`HTTP_ADDR` / `API_ORIGIN`) |
| **OAuth 2.1 / PKCE Consent** | `oauth-consent.tsx:37-51` validates callback origin+pathname against `consent.client.redirect_uris`; `navigation.ts` locks `return_to` to `/oauth/authorize` | `sso-core`, `shared-sdk/sso`, `web-nextjs`, `app-reactjs` |
| **HTTP Security Headers & CSP** | `X-Frame-Options: DENY`, `nosniff`, conditional HSTS, zero `dangerouslySetInnerHTML`; `SEC-SW-01`: partial CSP lacks `default-src`/`script-src`/`connect-src` | `MR-SW-01` in `task-hub` |
| **Web3 Wallet & SIWE Target** | `src/lib/wallet.ts:14` uses `chains: [1]` + raw nonce `personal_sign`; `.env.example:5` embeds live WalletConnect ID (`SEC-SW-02`) | `shared-sdk/web3` (Arbitrum `42161`), `MR-SW-02` |
| **7-Language & Dark-Mode Parity** | `SEC-SW-04`: monolingual `lang='fa' dir='rtl'` (`0/7` `i18n-engine`), Light-Mode default in `app-shell.tsx:29-30` | `i18n-engine`, `ui-ux` (`MR-SW-03`) |
| **E2E & Unit Verification** | `11` Playwright E2E specs (`23` cases) against live Go `sso-core`; `0` isolated unit tests & no `lint` script (`MR-SW-04`) | `MR-SW-04` in `task-hub` |

### ۴.۱ الگوی استاندارد یکپارچه‌سازی و اعتبارسنجی

```ts
// Verified open-redirect & OAuth callback boundary in src/lib/navigation.ts
import { oauthReturnTo } from "@/lib/navigation";

const safePath = oauthReturnTo(searchParams.get("return_to"));
// Returns "/oauth/authorize?client_id=..." ONLY when same-origin and pathname === "/oauth/authorize"
// Rejects protocol-relative "//evil.tld", absolute URLs, and arbitrary paths (returns null)
```

---

## ۵. دستورات دقیق نصب، همگام‌سازی، ساخت و آزمون

```bash
# 1. Install dependencies (Node.js 22 LTS)
npm ci

# 2. Strict TypeScript check
npm run typecheck

# 3. Production build (standalone)
npm run build

# 4. Run locally against sso-core (default API_ORIGIN=http://127.0.0.1:8080)
npm run dev

# 5. Full Playwright integration suite (requires Go sso-core + MySQL)
npm test
```

---

## ۶. ماتریس پیکربندی محیط و زمان‌اجرا

| متغیر محیطی | حوزه | الزامی | کاربرد تأییدشده و مرز امنیتی |
| :--- | :--- | :---: | :--- |
| `API_ORIGIN` | `Server Only (`src/proxy.ts`)` | `Yes (Prod)` | Strict HTTP(S) origin of Go `sso-core` backend (`http://127.0.0.1:8080` in dev; fails closed HTTP `503` in prod if unset/invalid). |
| `PUBLIC_URL` | `Server Only (`next.config.ts`)` | `Yes (Prod)` | Public origin (`https://accounts.irpsc.com`); enables `Strict-Transport-Security` header when prefixed with `https://`. |
| `NEXT_PUBLIC_WALLETCONNECT_PROJECT_ID` | `Client (Build/Runtime)` | `Optional` | WalletConnect v2 project ID for QR wallet auth (`SEC-SW-02`: replace committed value in `.env.example` with placeholder). |
| `NEXT_DIST_DIR` | `Build/Test` | `No (`.next`)` | Overrides build output directory (Playwright uses `.next/e2e`). |

---

## ۷. دروازه‌های چهارگانه بدون استثنای `ci-actions@v2` (Zero-Override)

تمامی پول‌ریکوئست‌های هدف به `main` یا `staging` توسط `.github/workflows/metarang-core.yml` و موتور مرکزی `WORLD-OF-METARANG/ci-actions@v2` کنترل می‌شوند. هرگونه دستور دور زدن اسکنر امنیتی ممنوع است (`Zero-Override`)، تمام کامیت‌ها نیازمند امضای DCO (`git commit -s`) هستند و پایان خط تمامی فایل‌ها باید LF (`\n`) باشد.

| دروازه | ورک‌فلو قابل استفاده مجدد (`ci-actions@v2`) | کنترل‌ها و قوانین اجباری |
| :--- | :--- | :--- |
| **۱. حاکمیت (Governance)** | `reusable-pr-governance.yml@v2` | عنوان Conventional Commit، امضای DCO (`Signed-off-by`)، `Task-UID` معتبر، `Citizen-ID` (`HM-\d{4,10}`)، اتصال زیر‌ایشو و تایید تعهدنامه لایسنس. |
| **۲. آزمون خودکار (Auto-CI)** | `reusable-auto-ci.yml@v2` + Domain Gates | اجرای خودکار lint، بررسی تایپ TypeScript (`tsc --noEmit`)، آزمون‌های واحد/E2E و گیت‌های کیفیت فریم‌ورک. |
| **۳. دروازه امنیت (Security)** | `reusable-security-gate.yml@v2` | اسکن اسرار Gitleaks، تحلیل ایستای Semgrep SAST، اسکن آسیب‌پذیری Trivy، قفل ۴۰ کاراکتری SHA اکشن‌ها و AI Redteam. |
| **۴. دروازه انطباق هوش مصنوعی** | `reusable-ai-spec-gate.yml@v2` | `gemini-spec-hard-gate` برای راستی‌آزمایی معیارهای پذیرش، وجود `docs/tasks/<TASK-UID>/README.md` و محاسبه ۵ شاخص KPI. |

---

## ۸. گردش‌کار Issue-First در `task-hub`، امتیاز XP و پیوند ۵ خزانه حاکمیتی

1. پیش از پوش کردن شاخه، ایشوی موج فعال در `WORLD-OF-METARANG/task-hub` (اپیک `#97` و موج دوم `#101` برای `MR-README-02-WAVE2`) را بررسی کرده و زیر‌ایشوی مخزن را از طریق GitHub Sub-Issues API متصل نمایید.
2. تمام کامیت‌ها را با `git commit -s` و عنوان Conventional Commit شامل `(<TASK-UID>)` امضا کنید، همگام‌سازی کامل ۷ زبان مستندات را حفظ کرده و خروجی‌ها را در فایل دوزبانه `docs/tasks/<TASK-UID>/README.md` ثبت نمایید.
3. پول‌ریکوئست را با قالب ۴ بخشی دوزبانه (`Task-UID`، `Citizen-ID`، `Parent Hub Issue`، `Closes WORLD-OF-METARANG/<repo>#<num>` و تیک تعهدنامه DCO/لایسنس) ثبت کنید تا تحویل شما در **دفترکل منصفانه امتیاز XP و رزومه بین‌المللی** ثبت شود.

### پیوندهای همگام‌سازی‌شده ۵ خزانه حاکمیتی (`AUDIT-v2026.12.19-R3`)
- **Vault 1 (`audit-engine`):** `catalog/frontend-engineering/sso-web/FORENSIC_DOSSIER.md` & `technical-analysis.json` (`schema_version: 2.3.0`)
- **Vault 2 (`code-graph`):** `snapshots/repos/sso-web.symbols.json`
- **Vault 3 (`repo-topology`):** `topology/agents-guides/sso-web.GEMINI.md`
- **Vault 4 (`executive-specs`):** `architecture/dossiers/frontend-engineering/sso-web-charter.md`
- **Vault 5 (`metarang-media`):** `geo-dossiers/sso-web.md`

---

<!-- METARANG-GOV-GRAPH:START -->
## گراف زندهٔ حاکمیت، توپولوژی میان‌مخزنی و گوگل‌شیت مرکزی

![GOV-STAGE-11](https://img.shields.io/badge/GOV--STAGE--11-staging_%E2%86%92_Dokploy_%2B_k6_%E2%86%92_main-0ea5e9)

- **نقش رسمی و لایهٔ معماری:** `sso-web` · `frontend` / `frontend-engineering` (`ci_profile: node-nextjs`) — Next.js 16 Time-Tunnel SSO identity portal with Arbitrum SIWE & RTL UI | درگاه احراز هویت یکپارچه تونل زمان متارنگ با Next.js و SIWE
- **مسیر تحویل GOV-STAGE-11:** `staging -> Dokploy Stage + Grafana k6 (AUD-05) -> main` (`dokploy_stage_enabled: true`)
- **مخزن‌های صفحهٔ کنترل حاکمیت:** [`.github`](https://github.com/WORLD-OF-METARANG/.github) · [`task-hub`](https://github.com/WORLD-OF-METARANG/task-hub) · [`ci-actions`](https://github.com/WORLD-OF-METARANG/ci-actions) · [`executive-specs`](https://github.com/WORLD-OF-METARANG/executive-specs) · [`repo-topology`](https://github.com/WORLD-OF-METARANG/repo-topology) · [`code-graph`](https://github.com/WORLD-OF-METARANG/code-graph) · [`audit-engine`](https://github.com/WORLD-OF-METARANG/audit-engine) · [`ai-mcp-server`](https://github.com/WORLD-OF-METARANG/ai-mcp-server) · [`github-bale-router`](https://github.com/WORLD-OF-METARANG/github-bale-router) · [`core-algorithms`](https://github.com/WORLD-OF-METARANG/core-algorithms) · [قانون اساسی زنده `v2.3.0`](https://github.com/WORLD-OF-METARANG/executive-specs/blob/main/constitution/governance-constitution.json)
- **تأمین‌کنندگان بالادستی:** [`ci-actions`](https://github.com/WORLD-OF-METARANG/ci-actions) · [`faqhub-api`](https://github.com/WORLD-OF-METARANG/faqhub-api) · [`shared-sdk`](https://github.com/WORLD-OF-METARANG/shared-sdk)
- **مصرف‌کنندگان پایین‌دستی (همتایان `LOCKSTEP`):** ندارد (گره مستقل یا صفحهٔ کنترل)
- **الگوریتم‌های ثبت‌شدهٔ هسته (`GOV-ALGO-10`):** [`ALG-SEC-09`](https://github.com/WORLD-OF-METARANG/sso-web/blob/main/src/features/auth/registration-validation.ts#L1-L80) (validate) · [رجیستری مرکزی](https://github.com/WORLD-OF-METARANG/core-algorithms/blob/main/catalog/algorithms-registry.json)
- **گوگل‌شیت مرکزی ۱۰ تبه (لینک‌های مستقیم عمومی با سطح Commenter):** [1. `Discussions_Queue`](https://docs.google.com/spreadsheets/d/1kl5UEoJtUgxh6dbB0bJGO4TcqtfdxfSO4j-r-L9JrFk/edit?usp=sharing&gid=1003#gid=1003) · [2. `Repo_Registry`](https://docs.google.com/spreadsheets/d/1kl5UEoJtUgxh6dbB0bJGO4TcqtfdxfSO4j-r-L9JrFk/edit?usp=sharing&gid=0#gid=0) · [3. `Issues_Queue`](https://docs.google.com/spreadsheets/d/1kl5UEoJtUgxh6dbB0bJGO4TcqtfdxfSO4j-r-L9JrFk/edit?usp=sharing&gid=1002#gid=1002) · [4. `Dashboard_Summary`](https://docs.google.com/spreadsheets/d/1kl5UEoJtUgxh6dbB0bJGO4TcqtfdxfSO4j-r-L9JrFk/edit?usp=sharing&gid=1001#gid=1001) · [5. `Repo_Readmes_Master`](https://docs.google.com/spreadsheets/d/1kl5UEoJtUgxh6dbB0bJGO4TcqtfdxfSO4j-r-L9JrFk/edit?usp=sharing&gid=656180027#gid=656180027) · [6. `Org_Audit_Snapshots`](https://docs.google.com/spreadsheets/d/1kl5UEoJtUgxh6dbB0bJGO4TcqtfdxfSO4j-r-L9JrFk/edit?usp=sharing&gid=1005#gid=1005) · [7. `Contributors_Master`](https://docs.google.com/spreadsheets/d/1kl5UEoJtUgxh6dbB0bJGO4TcqtfdxfSO4j-r-L9JrFk/edit?usp=sharing&gid=483767247#gid=483767247) · [8. `Forensic_Bugs_Tracker`](https://docs.google.com/spreadsheets/d/1kl5UEoJtUgxh6dbB0bJGO4TcqtfdxfSO4j-r-L9JrFk/edit?usp=sharing&gid=491700838#gid=491700838) · [9. `Historical_Tasks_Catalog`](https://docs.google.com/spreadsheets/d/1kl5UEoJtUgxh6dbB0bJGO4TcqtfdxfSO4j-r-L9JrFk/edit?usp=sharing&gid=25717900#gid=25717900) · [10. `Core_Algorithms_Registry`](https://docs.google.com/spreadsheets/d/1kl5UEoJtUgxh6dbB0bJGO4TcqtfdxfSO4j-r-L9JrFk/edit?usp=sharing&gid=1804485187#gid=1804485187)
<!-- METARANG-GOV-GRAPH:END -->

</div>
