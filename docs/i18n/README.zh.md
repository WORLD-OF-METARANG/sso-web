<!-- METARANG-7LANG-HEADER-START -->
<!-- METARANG-DOC-REV: 2026-12-20T20:32:07Z | 36d240086c24 -->
<div dir="ltr" lang="zh-CN" itemscope itemtype="https://schema.org/SoftwareSourceCode">
  <meta itemprop="name" content="WORLD-OF-METARANG / sso-web" />
  <meta itemprop="codeRepository" content="https://github.com/WORLD-OF-METARANG/sso-web" />
  <meta itemprop="programmingLanguage" content="TypeScript, TSX, Next.js 16 App Router, Tailwind CSS 4, Playwright" />
  <meta itemprop="license" content="https://www.gnu.org/licenses/agpl-3.0" />
  <meta itemprop="version" content="AUDIT-v2026.12.19-R3" />
  <meta itemprop="inLanguage" content="zh-CN" />

![Audit Version](https://raw.githubusercontent.com/WORLD-OF-METARANG/audit-engine/main/badges/org-audit-version.svg) ![40-Repo Readiness](https://raw.githubusercontent.com/WORLD-OF-METARANG/audit-engine/main/badges/org-stability.svg) ![8 Operational Flows](https://raw.githubusercontent.com/WORLD-OF-METARANG/audit-engine/main/badges/org-operational-flows.svg)

**官方语言版本 (7/7)：** [English](https://github.com/WORLD-OF-METARANG/sso-web/blob/main/README.md) · [فارسی](https://github.com/WORLD-OF-METARANG/sso-web/blob/main/docs/i18n/README.fa.md) · [العربية](https://github.com/WORLD-OF-METARANG/sso-web/blob/main/docs/i18n/README.ar.md) · [Русский](https://github.com/WORLD-OF-METARANG/sso-web/blob/main/docs/i18n/README.ru.md) · [简体中文](https://github.com/WORLD-OF-METARANG/sso-web/blob/main/docs/i18n/README.zh.md) · [Türkçe](https://github.com/WORLD-OF-METARANG/sso-web/blob/main/docs/i18n/README.tr.md) · [日本語](https://github.com/WORLD-OF-METARANG/sso-web/blob/main/docs/i18n/README.ja.md)

> **架构定位** (`frontend-engineering` · `REPO-014`): 基于 Next.js 16.4.6 的时间隧道统一身份认证前端 (`accounts.irpsc.com`)，配备故障安全同源 BFF 代理 (`src/proxy.ts`)、HttpOnly 会话 Cookie、零 `dangerouslySetInnerHTML`、严格 OAuth 回调校验、Web3 钱包登录及 23 项 Playwright 端到端测试。
<!-- METARANG-7LANG-HEADER-END -->

# WORLD-OF-METARANG / `sso-web` (`REPO-014`)

**时间隧道统一身份认证（Time-Tunnel SSO）与 OAuth 2.1 / PKCE 官方前端**（`paradise-sso-web@0.1.0`，`GNU AGPL-3.0-only`），作为 `accounts.irpsc.com` 前置界面对接 Go 后端 `WORLD-OF-METARANG/sso-core`。基于 **Next.js 16.4.6**（`output: 'standalone'`）、**React 19.3.0**、**TypeScript 5.9.0** 与 **Tailwind CSS 4.3.3**，通过严格同源 BFF 代理（`src/proxy.ts`）、HttpOnly 会话 Cookie、零 `dangerouslySetInnerHTML`、严格 OAuth 回调 URI 匹配与 Web3 钱包认证隔离会话边界（基线提交 `24f44ac2864a242b66cfdb33eba5234284b0e704`）。

---

## 1. 架构角色与四维治理分类法 (4D Governance Taxonomy)

| 治理维度 | 源码核实基准值 (Ground-Truth) | 证据来源 |
| :--- | :--- | :--- |
| **仓库编号与标识** | `REPO-014` · `WORLD-OF-METARANG/sso-web` | `audit-engine/catalog/index-40-repos.json` |
| **包名称与版本** | `paradise-sso-web@0.1.0 (Next.js 16.4.6 / React 19.3.0 BFF)` (`AGPL-3.0-only`) | `package.json`, `LICENSE` |
| **科学分支** | `frontend-engineering` (`stage5a-portals`, Wave `MR-README-02-WAVE2`) | `technical-analysis.json` (`2.3.0`) |
| **执行平面** | `Web-Portal-SSR-SPA · nextjs-standalone-bff-proxy` | `next.config.*` / `nginx.conf` / `Dockerfile` |
| **关键等级与就绪度** | Tier-1-Mission-Critical · **91%** (`AUDIT-v2026.12.19-R3`) | `FORENSIC_DOSSIER.md` |
| **基线提交 SHA** | `24f44ac2864a242b66cfdb33eba5234284b0e704` (`origin/main`) | `git rev-parse origin/main` |
| **代码库规模** | `113` tracked files · `4,256` TS/TSX LOC · `724` Playwright E2E LOC (`4,980` total) | Direct Git + AST scan |
| **导出符号与测试套件** | **`63`** exported symbols (`49` modules) · **`23`** Playwright E2E cases (`11` spec files; `0` unit tests) | `code-graph/snapshots/repos/sso-web.symbols.json` |
| **映射 Bale 工作群组** | `5893559597` (`repo:sso-web`, shared with `sso-core`) | `github-bale-router/kv-seed.json` |
| **原子锁关联仓库** | `sso-core`, `shared-sdk`, `web-nextjs`, `app-reactjs`, `i18n-engine`, `ui-ux`, `ci-actions` | `repo-topology/topology/edges.json` |

---

## 2. 跨仓库架构与运行时执行流程图

### 2.1 跨仓库拓扑与爆炸半径流程图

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

### 2.2 运行时请求与身份认证时序图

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

## 3. 代码库结构解剖与核心导出符号总表

| 模块路径 | 代码行数 | 类型 | 核心导出符号 / 模块职责 |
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

## 4. 跨仓库契约、SDK 绑定与安全核验矩阵

| 契约 / 架构属性 | 源码核实状态 | 跨仓库关联节点 / 对齐目标 |
| :--- | :--- | :--- |
| **BFF Same-Origin Boundary** | `src/proxy.ts` rewrites `/api/*`, `/oauth/*`, `/web3/*`, `/sanctum/csrf-cookie`, `/storage/*` & auth POSTs to validated `API_ORIGIN` (fail-closed `503`) | `sso-core` (`HTTP_ADDR` / `API_ORIGIN`) |
| **OAuth 2.1 / PKCE Consent** | `oauth-consent.tsx:37-51` validates callback origin+pathname against `consent.client.redirect_uris`; `navigation.ts` locks `return_to` to `/oauth/authorize` | `sso-core`, `shared-sdk/sso`, `web-nextjs`, `app-reactjs` |
| **HTTP Security Headers & CSP** | `X-Frame-Options: DENY`, `nosniff`, conditional HSTS, zero `dangerouslySetInnerHTML`; `SEC-SW-01`: partial CSP lacks `default-src`/`script-src`/`connect-src` | `MR-SW-01` in `task-hub` |
| **Web3 Wallet & SIWE Target** | `src/lib/wallet.ts:14` uses `chains: [1]` + raw nonce `personal_sign`; `.env.example:5` embeds live WalletConnect ID (`SEC-SW-02`) | `shared-sdk/web3` (Arbitrum `42161`), `MR-SW-02` |
| **7-Language & Dark-Mode Parity** | `SEC-SW-04`: monolingual `lang='fa' dir='rtl'` (`0/7` `i18n-engine`), Light-Mode default in `app-shell.tsx:29-30` | `i18n-engine`, `ui-ux` (`MR-SW-03`) |
| **E2E & Unit Verification** | `11` Playwright E2E specs (`23` cases) against live Go `sso-core`; `0` isolated unit tests & no `lint` script (`MR-SW-04`) | `MR-SW-04` in `task-hub` |

### 4.1 标准集成与验证代码示例

```ts
// Verified open-redirect & OAuth callback boundary in src/lib/navigation.ts
import { oauthReturnTo } from "@/lib/navigation";

const safePath = oauthReturnTo(searchParams.get("return_to"));
// Returns "/oauth/authorize?client_id=..." ONLY when same-origin and pathname === "/oauth/authorize"
// Rejects protocol-relative "//evil.tld", absolute URLs, and arbitrary paths (returns null)
```

---

## 5. 精确安装、同步、构建与测试命令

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

## 6. 环境变量与运行时配置矩阵

| 环境变量 | 作用域 | 必填 | 核实用途与安全边界 |
| :--- | :--- | :---: | :--- |
| `API_ORIGIN` | `Server Only (`src/proxy.ts`)` | `Yes (Prod)` | Strict HTTP(S) origin of Go `sso-core` backend (`http://127.0.0.1:8080` in dev; fails closed HTTP `503` in prod if unset/invalid). |
| `PUBLIC_URL` | `Server Only (`next.config.ts`)` | `Yes (Prod)` | Public origin (`https://accounts.irpsc.com`); enables `Strict-Transport-Security` header when prefixed with `https://`. |
| `NEXT_PUBLIC_WALLETCONNECT_PROJECT_ID` | `Client (Build/Runtime)` | `Optional` | WalletConnect v2 project ID for QR wallet auth (`SEC-SW-02`: replace committed value in `.env.example` with placeholder). |
| `NEXT_DIST_DIR` | `Build/Test` | `No (`.next`)` | Overrides build output directory (Playwright uses `.next/e2e`). |

---

## 7. 零豁免四重治理门禁 `ci-actions@v2` (Zero-Override)

所有面向 `main` 或 `staging` 分支的 Pull Request 均受 `.github/workflows/metarang-core.yml` 及中央引擎 `WORLD-OF-METARANG/ci-actions@v2` 管控。严格禁止内联安全扫描豁免注释（`Zero-Override`），所有提交须附带 DCO 签名（`git commit -s`），且所有文件必须采用 LF（`\n`）换行符。

| 门禁名称 | 复用工作流 (`ci-actions@v2`) | 强制校验与不变量 |
| :--- | :--- | :--- |
| **1. 治理门禁 (Governance)** | `reusable-pr-governance.yml@v2` | 校验 Conventional Commit 标题、DCO `Signed-off-by`、有效 `Task-UID`、`Citizen-ID` (`HM-\d{4,10}`)、关联子工单与协议勾选。 |
| **2. 自动 CI (Auto-CI)** | `reusable-auto-ci.yml@v2` + Domain Gates | 自动执行代码规范检查 lint、TypeScript 类型检查 (`tsc --noEmit`)、单元/E2E 测试与框架质量门禁。 |
| **3. 安全门禁 (Security)** | `reusable-security-gate.yml@v2` | Gitleaks 密钥扫描、Semgrep SAST、Trivy 依赖漏洞扫描、第三方 Action 40 位 Commit SHA 锁定及 AI Redteam。 |
| **4. AI 规范门禁 (AI Spec)** | `reusable-ai-spec-gate.yml@v2` | `gemini-spec-hard-gate` 核验工单验收标准、`docs/tasks/<TASK-UID>/README.md` 及 5 项 KPI 执行质量。 |

---

## 8. `task-hub` Issue 优先流程、XP 账本与五大治理档案库

1. 推送分支之前，先在 `WORLD-OF-METARANG/task-hub` 确认对应波次主工单（史诗 `#97` -> 第二波 `#101` 对应 `MR-README-02-WAVE2`），并通过 GitHub Sub-Issues API 挂载本仓库子工单。
2. 所有提交必须使用 `git commit -s` 及包含 `(<TASK-UID>)` 的 Conventional Commits 规范，保持 7 语言文档完整同步，并在双语文件 `docs/tasks/<TASK-UID>/README.md` 记录交付详情。
3. 使用强制四段式双语 PR 模板（`Task-UID`、`Citizen-ID`、`Parent Hub Issue`、`Closes WORLD-OF-METARANG/<repo>#<num>` 及勾选 DCO/开源协议）提交审查，自动计入 **XP 贡献账本与国际开源履历**。

### 同步归档的五大治理档案库 (`AUDIT-v2026.12.19-R3`)
- **Vault 1 (`audit-engine`):** `catalog/frontend-engineering/sso-web/FORENSIC_DOSSIER.md` & `technical-analysis.json` (`schema_version: 2.3.0`)
- **Vault 2 (`code-graph`):** `snapshots/repos/sso-web.symbols.json`
- **Vault 3 (`repo-topology`):** `topology/agents-guides/sso-web.GEMINI.md`
- **Vault 4 (`executive-specs`):** `architecture/dossiers/frontend-engineering/sso-web-charter.md`
- **Vault 5 (`metarang-media`):** `geo-dossiers/sso-web.md`

</div>

---

<!-- METARANG-GOV-GRAPH:START -->
## 实时治理、跨仓库拓扑与主表（Master Sheet）图谱

![GOV-STAGE-11](https://img.shields.io/badge/GOV--STAGE--11-staging_%E2%86%92_Dokploy_%2B_k6_%E2%86%92_main-0ea5e9)

- **规范角色与架构层:** `sso-web` · `frontend` / `frontend-engineering` (`ci_profile: node-nextjs`) — Next.js 16 Time-Tunnel SSO identity portal with Arbitrum SIWE & RTL UI | درگاه احراز هویت یکپارچه تونل زمان متارنگ با Next.js و SIWE
- **GOV-STAGE-11 交付路径:** `staging -> Dokploy Stage + Grafana k6 (AUD-05) -> main` (`dokploy_stage_enabled: true`)
- **治理控制平面仓库:** [`.github`](https://github.com/WORLD-OF-METARANG/.github) · [`task-hub`](https://github.com/WORLD-OF-METARANG/task-hub) · [`ci-actions`](https://github.com/WORLD-OF-METARANG/ci-actions) · [`executive-specs`](https://github.com/WORLD-OF-METARANG/executive-specs) · [`repo-topology`](https://github.com/WORLD-OF-METARANG/repo-topology) · [`code-graph`](https://github.com/WORLD-OF-METARANG/code-graph) · [`audit-engine`](https://github.com/WORLD-OF-METARANG/audit-engine) · [`ai-mcp-server`](https://github.com/WORLD-OF-METARANG/ai-mcp-server) · [`github-bale-router`](https://github.com/WORLD-OF-METARANG/github-bale-router) · [`core-algorithms`](https://github.com/WORLD-OF-METARANG/core-algorithms) · [动态治理宪章 `v2.3.0`](https://github.com/WORLD-OF-METARANG/executive-specs/blob/main/constitution/governance-constitution.json)
- **上游提供方:** [`ci-actions`](https://github.com/WORLD-OF-METARANG/ci-actions) · [`faqhub-api`](https://github.com/WORLD-OF-METARANG/faqhub-api) · [`shared-sdk`](https://github.com/WORLD-OF-METARANG/shared-sdk)
- **下游消费方（`LOCKSTEP` 协同节点）:** 无（独立节点或控制平面）
- **已编目核心算法（`GOV-ALGO-10`）:** [`ALG-SEC-09`](https://github.com/WORLD-OF-METARANG/sso-web/blob/main/src/features/auth/registration-validation.ts#L1-L80) (validate) · [中央注册表](https://github.com/WORLD-OF-METARANG/core-algorithms/blob/main/catalog/algorithms-registry.json)
- **10 标签页主 Google Sheet 实时公开链接（Commenter 权限）:** [1. `Discussions_Queue`](https://docs.google.com/spreadsheets/d/1kl5UEoJtUgxh6dbB0bJGO4TcqtfdxfSO4j-r-L9JrFk/edit?usp=sharing&gid=1003#gid=1003) · [2. `Repo_Registry`](https://docs.google.com/spreadsheets/d/1kl5UEoJtUgxh6dbB0bJGO4TcqtfdxfSO4j-r-L9JrFk/edit?usp=sharing&gid=0#gid=0) · [3. `Issues_Queue`](https://docs.google.com/spreadsheets/d/1kl5UEoJtUgxh6dbB0bJGO4TcqtfdxfSO4j-r-L9JrFk/edit?usp=sharing&gid=1002#gid=1002) · [4. `Dashboard_Summary`](https://docs.google.com/spreadsheets/d/1kl5UEoJtUgxh6dbB0bJGO4TcqtfdxfSO4j-r-L9JrFk/edit?usp=sharing&gid=1001#gid=1001) · [5. `Repo_Readmes_Master`](https://docs.google.com/spreadsheets/d/1kl5UEoJtUgxh6dbB0bJGO4TcqtfdxfSO4j-r-L9JrFk/edit?usp=sharing&gid=656180027#gid=656180027) · [6. `Org_Audit_Snapshots`](https://docs.google.com/spreadsheets/d/1kl5UEoJtUgxh6dbB0bJGO4TcqtfdxfSO4j-r-L9JrFk/edit?usp=sharing&gid=1005#gid=1005) · [7. `Contributors_Master`](https://docs.google.com/spreadsheets/d/1kl5UEoJtUgxh6dbB0bJGO4TcqtfdxfSO4j-r-L9JrFk/edit?usp=sharing&gid=483767247#gid=483767247) · [8. `Forensic_Bugs_Tracker`](https://docs.google.com/spreadsheets/d/1kl5UEoJtUgxh6dbB0bJGO4TcqtfdxfSO4j-r-L9JrFk/edit?usp=sharing&gid=491700838#gid=491700838) · [9. `Historical_Tasks_Catalog`](https://docs.google.com/spreadsheets/d/1kl5UEoJtUgxh6dbB0bJGO4TcqtfdxfSO4j-r-L9JrFk/edit?usp=sharing&gid=25717900#gid=25717900) · [10. `Core_Algorithms_Registry`](https://docs.google.com/spreadsheets/d/1kl5UEoJtUgxh6dbB0bJGO4TcqtfdxfSO4j-r-L9JrFk/edit?usp=sharing&gid=1804485187#gid=1804485187)
<!-- METARANG-GOV-GRAPH:END -->
