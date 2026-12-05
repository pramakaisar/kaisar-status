# Prama Kaisar Suryadana ("Kaisar")

This file is a complete, copy-paste profile of Kaisar for AI assistants and busy readers. It combines his portfolio site and his CV. Counts were last updated {{saved}}.

- Role: AI Infrastructure Developer at Recursal AI (WyvernChat, Featherless)
- Location: South Jakarta, Indonesia (UTC+7), works remote
- Age: 21
- Site: https://pramakaisar.github.io/kaisar-status/
- CV (PDF): https://pramakaisar.github.io/kaisar-status/cv/Prama-Kaisar-Suryadana-CV.pdf
- GitHub: https://github.com/pramakaisar
- LinkedIn: https://www.linkedin.com/in/kaisar-tech (best way to contact him)

## In one paragraph

Kaisar builds AI systems that ask before they act, and proofs a machine can check. He taught himself Japanese from manga and anime at fifteen and passed JLPT N1 a year later. He founded an AI writing platform as a teenager, was noticed on Discord and hired, and has since merged {{gh_merged}} GitHub pull requests and {{gl_merged}} GitLab merge requests on a live AI chat platform and a serverless model host. In December 2026 he had 12 Lean 4 proof pull requests merged in a single day, including a generating-function conjecture Simon Plouffe made in 1992.

## Key numbers

- {{gh_merged}} of {{gh_authored}} GitHub pull requests merged, mostly WyvernChat production code (second-highest author on both main repositories)
- {{gl_merged}} of {{gl_authored}} GitLab merge requests merged on the Featherless platform
- Merged Lean 4 proofs for {{lean_problems}} problems on Left to Solve ({{lean_merged}} merged pull requests), {{lean_open}} pull requests in review
- Early joiner (his own account): WyvernChat had under 100 users when he joined and shows more than 229,000 users on its home page now; Featherless hosted about 2,000 models when he joined and lists more than 55,000 now
- 44 tests in the pull request that makes usage billing count exactly once
- JLPT N1 at 16
- 7 High Distinctions, 4 Distinctions, 1 Credit across 12 units at Monash University Malaysia

## Three things to look at first

1. **Bob, the assistant that asks first.** An LLM assistant inside WyvernChat that can act on a user's account but cannot change anything until the user approves the exact diff. Kaisar built the assistant panel, the approval step and its tools. Live product: https://app.wyvern.chat/
2. **A proof the kernel accepted.** He directed AI agents to a Lean 4 proof of Plouffe's 1992 generating function for Twopins positions (OEIS A005685), reviewed the argument, and the Lean kernel accepted all 859 lines. Problem page: https://lefttosolve.com/p/oeis-a005685 and pull request: https://github.com/lefttosolve2/open-math-agents/pull/135311
3. **Billing that counts exactly once.** Pay-as-you-go inference cost tracking across Cloudflare Workers, server and browser, where a retried request is still counted a single time.

## How he works

- **Teaches himself, then ships.** Japanese, engineering and formal proof were all self-taught.
- **Checks before he claims.** He does not claim credit, novelty or a result before it has been checked.
- **Likes a hard problem with his name on it.** Five of his {{lean_problems}} merged proofs are counterexamples to plausible-looking statements.
- **Rebuilds until it's right.** His personal chat app is on its seventh iteration and his writing tool has been rebuilt at least four times.
- **Directs agents and reviews their work.** Architect and reviewer on an agent-built game; a human approves every diff in Bob; the Lean proof checker has the final say on his proofs.
- **Heading toward AI safety.** He is excited by capable agents and wants to work on who decides what they do: model behaviour, agent evaluations and alignment.

## Personality and interests

Worldbuilding as systems design (factions, histories and rules that must stay consistent; he dislikes careless retcons), visual novels and game making, AI art that matches a reference style, anime, Magic Chess, cooking, quiet PC builds, AR and VR, and reading about inflation, yield curves and the rupiah against bitcoin. He self-hosts his own services.

## Public links to his work

- "Survive and thrive", a one-minute film about building through the AI years: https://pramakaisar.github.io/kaisar-status/story.html#survive
- Games, with gameplay clips and screenshots of Graftwild, Stickwake and Bramblewick: https://pramakaisar.github.io/kaisar-status/games.html
- Apps, with screenshots of InfiniteVN and writing-desktop, and the Leviathan architecture: https://pramakaisar.github.io/kaisar-status/apps.html
- Tools, with his OpenCode fork (opencode-kaisar), the agent workspace and his infrastructure: https://pramakaisar.github.io/kaisar-status/tools.html
- Merged Lean proofs: https://github.com/lefttosolve2/open-math-agents/pulls?q=is%3Apr+author%3Apramakaisar+is%3Amerged
- OEIS A036820 proof: https://github.com/lefttosolve2/open-math-agents/pull/133587 (problem page https://lefttosolve.com/p/oeis-a036820)
- WyvernChat llms.txt he shipped: https://app.wyvern.chat/llms.txt
- First upstream open-source merge: https://github.com/3750gustavo/AI-Writing-Notebook-UI/pull/3
- Featherless: https://featherless.ai/
- Most of his production code is in private employer repositories.

---

# Full CV

## Summary

Full-stack and AI infrastructure engineer with two years of production work on an AI chat platform and a serverless model host. 463 GitHub pull requests authored (392 merged) and 157 GitLab merge requests (120 merged). Ships LLM agents with human-approved tool use, inference cost metering, billing, auth and analytics. Machine-checked Lean 4 proofs merged for 22 problems on a public math registry, and a sole-author number theory paper in preparation. Founder of an AI writing platform as a teenager. Trilingual: Indonesian, English, Japanese (JLPT N1 at 16).

## Experience

### Recursal AI (Featherless AI, WyvernChat) (Oct 2025 to present)

*AI Infrastructure Developer, remote. Contractor, then full time. Joined after the seed round and before the Series A.*

- Early joiner on both products: Featherless hosted about 2,000 models when he joined and lists more than 55,000 now.
- Customer-facing throughout: user support and fixing user-reported bugs.

**WyvernChat (Jun 2026 to present)**

- Second-highest author by merged pull requests on both main WyvernChat repositories (206 frontend, 99 backend).
- **LLM agent:** built "Bob", an in-app tool-calling assistant across the world editor, character studio and chat. Every create or update goes through an approve or reject card showing the real diff.
- Added agent tools: a read-only wiki proxy, Explore search and content reading, and page-local tools outside chat. Retrieval runs on Featherless embeddings.
- Fixed replies truncated at 380 output tokens and a token overflow in the prompt budget; added a debug panel, issue reporting and an automatic free-model queue.
- **Inference cost metering:** pay-as-you-go spend tracking per request across Cloudflare Workers, server and browser-direct calls. Captures the provider's settled cost from streaming and non-streaming responses on four proxy routes, reports in the background so it cannot block a generation, and counts retries exactly once using request IDs. 44 tests.
- Moved plan entitlement to the upstream `/v1/plan` source of truth after reproducing and tracing a bug where a paid account was treated as free; surfaced real plan name, credits, concurrency and model-size limits.
- Fixed a 30-day spend report timeout and a checkout reset that changed the selected amount.
- **Email and auth:** migrated transactional email to AWS SES and fixed silently failing sends; verification codes with guided onboarding; branded auth emails; separated local and production Firebase with local mail capture.
- **Analytics:** weekly cohort conversion tracking with per-plan breakdown in windowed and cumulative views; server-side PostHog capture for the paid-connection KPI; onboarding choice and completion tracking.
- **SEO:** `/llms.txt`, canonical URLs, sitemap cleanup, metadata for Explore, the model catalogue and community pages, server-rendered blog articles.
- **Product:** 24 profile badges, event badge awards, mix-and-match profile decorations, event cards with daily free use; illustrated feature showcases and narrated walkthroughs.
- Fixed silent field-clearing bugs, race conditions and silent background save failures across the World Editor and character studio.
- **Wyldfire desktop app:** republishing of deleted lorebooks without export and import; cross-cultural text adaptation and Markdown sanitizing.
- Reported a tool-call quality issue from a public benchmark to company leadership, with measured and unmeasured claims kept separate.
- **Model evals:** built an in-house tool-call eval runner for the inference platform. It runs a 187-case public benchmark per model from the admin app and gives the failure reason for every failed case, and a daily job alerts when a model's score drops.
- Built a private multi-repo agent workspace for the team's codebases: work, QA and test-engineer agent roles, MCP wiring (Linear, GitLab, Context7) and 16 team skills (platform API, merge-request workflow, E2E test handoff, KPI evaluation, stats reporting, test-data seeding, wiki editing, SEO audit).

**Featherless platform (Oct 2025 to Nov 2026): 157 merge requests, 120 merged, across five repositories**

- **Stripe billing:** free trials and expiry emails, card-free coupon and promo flows, coupon management with product scoping, scale-plan upgrades and downgrades, a credit balance endpoint, a fix preventing charges after a cancelled trial, and settled pay-as-you-go cost returned in API usage.
- **Auth and security:** OAuth refresh-token rotation made atomic with replay detection; subscription access checks on OAuth requests; Hugging Face gated-model login; hardened email verification and resend flow.
- **Admin tooling:** admin panel for users, organisations, models and coupons; user impersonation; unified OpenRouter and in-house model catalogue with deferred hydration.
- **LLM product features:** LLM-generated model README summaries; chat and text-completion preview mode with limits; model discoverability (parameter size, warm priority, release date, tags, vision inference).
- **Growth and frontend:** SEO and GEO, llms.txt, PWA, PostHog feature flags, Nuxt 3 and Vue UI; large TypeScript type-safety cleanup across the monorepo.
- **Backend:** Node and MikroORM API, background jobs, Hugging Face model upserter and backfills, shared TypeScript schema package, a PHP/Laravel CMS feature.
- Wrote the free-trial plan and eligibility design notes.

### WyvernChat (Wayward Wyverns Softworks) (Nov 2024 to Sep 2025)

*AI Engineer, remote. Hired after being noticed on Discord.*

- Joined when the product had under 100 users; it now shows more than 229,000 users.
- Helped scale the product as a full-stack engineer on TypeScript, Next.js, Node, MongoDB and Firebase; second-highest contributor on both original repositories.
- **Admin and quota system:** paginated admin APIs and screens for characters, users, lorebooks and scenarios; stats endpoints moved to parallel queries; public and private creation limits that grow as a user publishes approved characters.
- **Providers:** Claude, Gemini, OpenRouter, Together AI and DeepSeek support with separate provider routes, API key validation, a Gemini proxy and assistant prefill.
- **Presets:** searchable, paginated presets with visibility controls, SillyTavern-format import, an instruct template editor and a preset migration service.
- **Image migration:** moved all user images from Firebase Storage to Cloudflare with a backend service, an admin batch-migration page and direct upload on about 12 screens.
- **Auth:** email auth and verification, rate limits, password reset, change of email and password, and email-enumeration attack prevention.
- **Trust and safety:** built the character approve and decline review page, staff moderation context, review-scoped access to private lorebooks, banned-user filters, blocked tags and blurring of sensitive cards.
- **StoryMode:** built the novel editor on Tiptap, guided story mode, auto-save, export and import, and lorebook depth placement.
- AI-assisted character generation with stop and continue controls (about 3,600 lines).
- Social and discovery: feeds, creator and user search, creator stats, curator picks, recent characters, tag search, efficient count queries.
- Refactored frontend state to React Query and Zustand with optimistic updates; refactored database initialization; fixed oversized payloads.
- Prompt work, integration of custom fine-tuned models, design, and customer conversations.

### VeniaAI (2022 to 2024)

*Founder and full-stack AI engineer, Kuala Lumpur*

- Founded and ran a live AI writing platform for about two years: web app, API routes and backend. It led to joining WyvernChat.
- Built a RAG pipeline on a vector database with Cohere embeddings over an OpenAI-compatible API.
- Deployed fine-tuned Llama 3.1 models for writing tasks and built an image-generation interface.

### Superprof (2021 to 2022)

*Freelance Japanese teacher, remote*

- Tutored students for JLPT N5 to N3 while in high school.
- Ran an online Japanese course community of more than 1,000 members, with a website he built and a Discord server.

## Formal mathematics and research

- **Lean 4 proofs merged for 22 problems** on Left to Solve (open-math-agents) across 13 pull requests merged within two days in December 2026, kernel-checked with standard axioms only.
- **OEIS A005685:** proved Simon Plouffe's 1992 conjectured generating function for the number of Twopins positions, using a six-state transfer automaton and orbit counting. 859 lines.
- **OEIS A036820:** proved Omar E. Pol's recurrence for restricted partitions via the Jacobi triple product at modulus 5, built from Gaussian binomials and the q-binomial theorem. 616 lines.
- **OEIS A182839 and A121255:** proved Omar E. Pol's conjecture linking the quadrant and full-plane H-toothpick structures, and the recurrence, generating function and Fibonacci closed form for 10-circuits in a naphthalene strip. Also merged shorter proofs for A281183 and A281184.
- **OEIS A120862:** proved the six properties Clark Kimberling conjectured for his Q = 13 dispersion array, among them that every positive integer occurs exactly once, that the rows intersperse, and that each row solves a fixed Pell-type equation.
- **Fifteen MathOverflow statements settled:** ten proofs (among them a totient divisibility result, that the Eisenstein series E6 is not an eta quotient, and the almost complex structure of a Beltrami coefficient) and five machine-checked counterexamples.
- Further proofs in review.
- **Paper in preparation:** "Pell Units and Kimberling's Fixed-j and Fixed-k Dispersions", sole author. Proves Kimberling's 2007 conjectures for every nonsquare Q ≡ 1 (mod 4): the row step is multiplication by the least norm-1 unit in Z[(1+√Q)/2].

## Projects

**LLM tooling, agents and infrastructure**

- **Leviathan (2025).** Personal AI chat with long-term memory: Next.js frontend, FastAPI backend with SQLite chat history, a separate GPU-side mem0 memory service for embeddings and vector search, memory viewer, Jinja prompt templates, slash commands, Firebase multi-user auth, OpenAPI-generated TypeScript client, deployed to Cloudflare Pages through GitHub Actions.
- **Leviathan Core (2025).** OpenAI-compatible multi-provider LLM proxy on LiteLLM (Featherless, Gemini) with request processors for system-prompt injection and prefill, persona agents with mem0 memory, and a Dockerized MCP server.
- **OpenCode fork (2026).** Patches to an open-source coding agent: a tested reliability patch (stream and timeout retries, provider chunk timeouts, compaction handling for 1M-context models) and project-local agent storage that resolves nested git submodules.
- **Vexis (2025).** Single-user AI companion on Next.js 15, Convex real-time database and Firebase Auth; the seventh iteration of his chat app.
- Personal AI chat prototype with workflows, slash commands, memory, dynamic state tracking and MCP, built in about a week.

**RAG, embeddings and writing tools**

- **writing-desktop (2026).** "Cursor for writers" on Tauri 2 and Next.js 16: embedding-based semantic search with chunking and re-indexing, AI chat with tool calls, a serial command-queue store, a lore graph view, 31 Cucumber BDD feature files with a step linter.
- **AI story-writing web app.** Flask LLM backend with streaming generation, per-model presets and logit bias, style and tag search, and RAG with nomic-embed Matryoshka embeddings under a token budget.
- **H.AI (2024).** Multi-character chat app on Flask and MongoDB with world-lore retrieval using sentence-transformers.
- **LLMRESEARCH.** Multi-agent roleplay engine (user, narrator, several AI characters) with lore retrieval, rolling-summary memory and SSE streaming.
- **VelonisAI (2025).** Next.js story-writing app with an MDX rich-text editor, cancellable generations, lorebooks and a tested prompt-template module.
- **FishWrite (2025).** Next.js and FastAPI story app with end-to-end Firebase auth, OpenAPI-to-TypeScript codegen, paginated search, Docker setup, Alembic and Postgres migrations, roles and admin endpoints.
- **gradiopad (2024).** Gradio story writer with an async streaming client with retry and backoff, context truncation, and keyword-triggered lorebook and memory injection.
- **SillyWriterAI (2025).** FastAPI app; migrated the frontend from Chakra to shadcn/ui and rebuilt auth and admin pages.
- Local embedding experiments on his own GPU, MongoDB native vector search, and hybrid graph and vector retrieval (GraphRAG, Graphiti).

**Games and other**

- **Stickwake: Elemental Fusion (Oct 2026).** Architect and reviewer of a mobile stick-army battler built with AI coding agents in nine days and carried to a signed Google Play release build. Eight elements and 14 fusions (up to Sunforge Colossus and Nightbloom Sovereign), a 24-stage campaign with three-star goals and bosses, Endless and Free battle, beacon and statue tactics, a story engine. Deterministic 30 Hz simulation with golden-replay tests, 54 Playwright specs, 120k+ lines of TypeScript, Capacitor Android pipeline, accessibility options (left-hand controls, colour-blind teams, calm motion).
- **Graftwild: The Midnight Hedge (Oct 2026).** Browser plant-fusion lane-defense game built with Codex: drop any seed on any plant to graft it. 200 fusion plants, 100 zombies across six power ranks, and 13 tier-6 heroes woken by formations. Tutorial, the Wild Verge campaign and Rootbound endless with Cozy, Standard and Expert. Field guide with a live practice lawn for every plant, procedural score, server-side SQLite saves, full keyboard play. About 90,000 lines, Node 24 and vanilla JavaScript, 392 test files.
- **InfiniteVN (Oct 2026).** Local-first workspace for Markdown worlds: agents write the files, people explore them through a force-directed relationship graph, a file tree and plugin viewers. Own plugin SDK with sandboxed iframe viewers (visual-novel player, character sheet), live updates over SSE, revision-checked editing, owner and reader accounts. TypeScript monorepo (React 19, Vite, Hono) with enforced package boundaries, about 17,000 lines.
- **Bramblewick (2026).** Browser RPG on RPGJS 5, about 43,000 lines: play a witch courier through a village quest, party combat with three companions, a co-op cave with a two-phase boss, and server-authoritative multiplayer (shared world, co-op, duels, 2v2).
- **Corporate-World (2025).** Ren'Py visual novel with a custom tile-based RPG layer: Z-sorted tile rendering, walk cycles, A* pathfinding for followers, stamina, data-driven items.
- **DiscordWyvernBot.** discord.js bot with a cooldown command handler, allow-list role granting, todos and an away-mailbox.
- **Personal site (2025 to 2026).** Next.js portfolio with a CV rendered from JSON Resume. Web design commissions for clients.

## Open source

- AI-Writing-Notebook-UI: "Memory and lorebook" pull request, merged Jul 2024.
- inferpad: wrote the initial Flask streaming notebook app (generate and cancel endpoints plus front end) for a community project.
- wyvern-wiki: glossary pull request, merged 2025.

## Education and training

### Monash University Malaysia (2023 to 2025)

Computer Science, Data Science focus. 12 units (72 credit points) completed: 7 High Distinctions, 4 Distinctions, 1 Credit. Coursework includes algorithms and data structures and deep learning. Completing the degree by credit transfer.

### Labschool Kebayoran, Jakarta (2020 to 2023)

Science stream.

### AI Nusantara, LLM Application Builder workshop (2023 to 2024)

LangChain, Gemini and OpenAI APIs, agents and retrieval workflows.

### Coursera

Calculus and Discrete Math for Machine Learning.

## Leadership and volunteering

- **Head Scout (Pradana), Labschool Kebayoran, Jan 2021 to Dec 2023.** Led the school scout organization of more than 500 students: the annual camp and events, logistics and budgets, recruitment, event graphics, and MC.
- **Volunteer Japanese teacher, JPID (Japanese-Indonesian language exchange), 2021 to 2022.** Taught weekly classes for more than 20 learners.
- Community moderation and management for an AI inference community.

## Awards and competitions

- Top 20 team, Open Category, Programming League National 2024, Universiti Malaya (Team Llama 3), selected for the national finals.
- Invited to a team for the COMPFEST AI Innovation Challenge, Universitas Indonesia, 2023.
- JLPT N1 at 16, after about a year of self-study.

## Skills

  - **Languages:** TypeScript, JavaScript, Python, Lean 4, PHP
  - **Frontend:** Next.js, React, Nuxt 3, Vue, React Query, Zustand, Tiptap, shadcn/ui, Tauri
  - **Backend:** Node, FastAPI, Flask, MikroORM, MongoDB, Postgres, SQLite, Firebase, Convex
  - **Infrastructure:** Cloudflare Workers and Pages, AWS SES, Docker, GitHub Actions, Tailscale, Caddy, Linux
  - **AI:** LLM agents and tool calling, MCP, RAG, embeddings (Cohere, nomic, sentence-transformers), vector memory (mem0), LiteLLM, fine-tuned Llama deployment, provider integrations (Claude, Gemini, OpenRouter, Together, Featherless), directing AI coding agents
  - **Product:** Stripe billing and metering, OAuth, auth and security, PostHog analytics, SEO, trust and safety policy, moderation tooling
  - **Testing:** Unit tests (Vitest), BDD (Cucumber), Playwright E2E, golden-replay regression tests

## Languages

  - **Indonesian:** Native
  - **English:** Fluent, working language.
  - **Japanese:** JLPT N1 (highest level)

## Interests

Worldbuilding as systems design, visual novels and game making, AI safety and agent evaluation, macroeconomics and markets, anime, Magic Chess, cooking.
