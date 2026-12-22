# GEMINI.md — Canonical AI Agent & Gemini CLI Context (`WORLD-OF-METARANG/sso-web`)

> **Audit Baseline:** `AUDIT-v2026.12.19-R3` · **Baseline SHA:** `24f44ac2864a242b66cfdb33eba5234284b0e704` (`origin/main`)  
> **4D Taxonomy:** `REPO-014` · `frontend-engineering` · `Web-Portal-SSR-SPA` · `Tier-1-Mission-Critical` · Readiness `91%`

## 1. Repository Role, Stack & Cross-Repo Topology
- **Repository:** `WORLD-OF-METARANG/sso-web` (`paradise-sso-web@0.1.0`, `AGPL-3.0-only`)
- **Primary Stack:** Next.js 16.4.6 (App Router, src/proxy.ts BFF, Standalone), React 19.3.0, TypeScript 5.9.0, Tailwind CSS 4.3.3, @walletconnect/ethereum-provider 2.26.0, Playwright 1.63.0
- **Footprint:** `113` tracked files, `4,256` non-test code LOC, `63` exported symbols, `23` automated test cases (11 Playwright E2E spec files + global-setup.ts (23 real backend integration test cases against Go sso-core; 0 unit tests)).
- **Key Entrypoints:** `next.config.ts`, `src/proxy.ts`, `src/app/layout.tsx`, `src/app/login/page.tsx`, `src/app/register/page.tsx`, `src/app/authorize/page.tsx`, `src/app/account/page.tsx`, `src/app/personal-info/page.tsx`, `src/lib/api.ts`, `src/lib/navigation.ts`
- **Atomic-Lock Peers:** `sso-core`, `shared-sdk`, `web-nextjs`, `app-reactjs`, `i18n-engine`, `ui-ux`, `ci-actions`
- **Mapped Bale Working Group:** `5893559597` (`repo:sso-web`)

## 2. Active Security, Architecture & CI Guardrails (Do Not Regress)
- **`SEC-SW-01` (HIGH) — `next.config.ts:21-24`:** Partial `Content-Security-Policy` sets only `base-uri 'self'; object-src 'none'; frame-ancestors 'none'`, omitting `default-src`, `script-src`, `style-src`, `img-src`, `connect-src`, and `form-action` on the ecosystem's Tier-1 Identity Provider frontend.
- **`SEC-SW-02` (HIGH) — `src/lib/wallet.ts:11-26 & .env.example:5`:** WalletConnect initializes `chains: [1]` (Ethereum Mainnet) instead of Arbitrum One (`42161`), signs raw nonce bytes via `personal_sign` instead of domain-bound EIP-4361 (SIWE) messages, and `.env.example:5` ships a live WalletConnect `projectId` (`1592...e31d (redacted 32-hex WalletConnect projectId)`) matching `app-reactjs`.
- **`SEC-SW-03` (MEDIUM) — `src/features/auth/oauth-consent.tsx:48 & src/lib/navigation.ts:14`:** `oauth-consent.tsx:48` allows `http:` protocol callback URLs unconditionally (should restrict `http:` to non-production/loopback); `verificationTarget()` at `navigation.ts:14` hardcodes `target.host === 'metarang.com'` instead of reading an allowlisted domain policy.
- **`SEC-SW-04` (MEDIUM) — `src/app/layout.tsx:14; src/components/layout/app-shell.tsx:28-31; package.json`:** Monolingual Persian-only UI (`0/7` `i18n-engine` locale integration — blocks global non-Persian citizens from Time-Tunnel SSO); defaults to Light Mode instead of MetaRang Dark-Mode baseline; lacks `lint` script and fast unit tests (all 23 Playwright specs require a live Go `sso-core` + MySQL backend).
- **`SEC-SW-05` (MEDIUM) — `.github/workflows/metarang-core.yml:35-56`:** `ai-spec-gate` declares `needs: [governance]` instead of `[governance, security-gate]`, and `@world-of-metarang/shared-sdk` is unused (`0` imports).

## 3. Mandatory Verification & Issue-First Governance Workflow
- **No Direct Main Commits:** Every change requires an approved `WORLD-OF-METARANG/task-hub` `Task-UID`, DCO sign-off (`git commit -s`), valid `Citizen-ID` (`HM-\d{4,10}`), and `Closes WORLD-OF-METARANG/sso-web#<issue>` in the 4-section bilingual PR template.
- **Mandatory Local Verification Commands:**
  ```bash
  npm run typecheck
  npm run build
  npm test
  ```
- **Zero-Override Invariants:** Enforce strict `LF` line endings, 40-char Commit SHA pinning for third-party GitHub Actions, sequential AI queueing (`ai-spec-gate.needs: [governance, security-gate]`), zero hardcoded secrets/tokens, and zero inline scanner bypass directives.
- **7-Language Parity & Task Handoff:** Keep root `README.md` synchronized with `docs/i18n/README.{fa,ar,ru,zh,tr,ja}.md` (`dir="rtl"` for `fa`/`ar`, `dir="ltr"` for others) and record every deliverable in bilingual `docs/tasks/<TASK-UID>/README.md`.

## 4. Autonomous Gemini CLI & Edge MCP Tooling
- Inspect `code-graph/snapshots/repos/sso-web.symbols.json` and query `get_repo_evidence_pack("sso-web")` on `audit-engine/mcp/polyrepo-stdio-server.mjs` or `dev_get_repo_topology_impact` on `ai-mcp-server` (`/mcp/dev`) before changing any route contract, auth/SSO flow, or `shared-sdk` integration.

---

<!-- METARANG-GOV-GRAPH:START -->
## Live Governance Graph & Agent Preflight (`v2.3.0`)
- **Preflight CLI:** `python3 ../task-hub/scripts/metarang_preflight.py --repos sso-web --format markdown --live-leases`
- **Edge MCP Tool:** `metarang_get_live_governance_context({ "repos": ["sso-web"] })`
- **Living Constitution:** [`governance-constitution.json`](https://github.com/WORLD-OF-METARANG/executive-specs/blob/main/constitution/governance-constitution.json) (`v2.3.0` · `AE-MOD-01`, `AE-HC-02`, `GOV-STAGE-11`, `GOV-RCA-12`)
- **GOV-STAGE-11 Branch Rule:** Runtime bugfix PRs MUST target `staging` first (`TH-05`), verify Dokploy Stage + Grafana `k6` (`AUD-05`), then promote `staging -> main`.
- **Upstream Providers:** `ci-actions`, `faqhub-api`, `shared-sdk` · **Downstream `LOCKSTEP` Consumers:** None
- **Cataloged `ALG-*` Guards (`CG-ALGO-01`):** `ALG-SEC-09` ([registry](https://github.com/WORLD-OF-METARANG/core-algorithms/blob/main/catalog/algorithms-registry.json))
- **Local Verification Commands:** `npm run typecheck` && `npm test`
- **Master Google Sheet (10 Live Commenter Tabs):** [Discussions_Queue](https://docs.google.com/spreadsheets/d/1kl5UEoJtUgxh6dbB0bJGO4TcqtfdxfSO4j-r-L9JrFk/edit?usp=sharing&gid=1003#gid=1003) · [Repo_Registry](https://docs.google.com/spreadsheets/d/1kl5UEoJtUgxh6dbB0bJGO4TcqtfdxfSO4j-r-L9JrFk/edit?usp=sharing&gid=0#gid=0) · [Issues_Queue](https://docs.google.com/spreadsheets/d/1kl5UEoJtUgxh6dbB0bJGO4TcqtfdxfSO4j-r-L9JrFk/edit?usp=sharing&gid=1002#gid=1002) · [Dashboard_Summary](https://docs.google.com/spreadsheets/d/1kl5UEoJtUgxh6dbB0bJGO4TcqtfdxfSO4j-r-L9JrFk/edit?usp=sharing&gid=1001#gid=1001) · [Repo_Readmes_Master](https://docs.google.com/spreadsheets/d/1kl5UEoJtUgxh6dbB0bJGO4TcqtfdxfSO4j-r-L9JrFk/edit?usp=sharing&gid=656180027#gid=656180027) · [Org_Audit_Snapshots](https://docs.google.com/spreadsheets/d/1kl5UEoJtUgxh6dbB0bJGO4TcqtfdxfSO4j-r-L9JrFk/edit?usp=sharing&gid=1005#gid=1005) · [Contributors_Master](https://docs.google.com/spreadsheets/d/1kl5UEoJtUgxh6dbB0bJGO4TcqtfdxfSO4j-r-L9JrFk/edit?usp=sharing&gid=483767247#gid=483767247) · [Forensic_Bugs_Tracker](https://docs.google.com/spreadsheets/d/1kl5UEoJtUgxh6dbB0bJGO4TcqtfdxfSO4j-r-L9JrFk/edit?usp=sharing&gid=491700838#gid=491700838) · [Historical_Tasks_Catalog](https://docs.google.com/spreadsheets/d/1kl5UEoJtUgxh6dbB0bJGO4TcqtfdxfSO4j-r-L9JrFk/edit?usp=sharing&gid=25717900#gid=25717900) · [Core_Algorithms_Registry](https://docs.google.com/spreadsheets/d/1kl5UEoJtUgxh6dbB0bJGO4TcqtfdxfSO4j-r-L9JrFk/edit?usp=sharing&gid=1804485187#gid=1804485187)
<!-- METARANG-GOV-GRAPH:END -->
