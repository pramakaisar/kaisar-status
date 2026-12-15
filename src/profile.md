# Prama Kaisar Suryadana ("Kaisar")

Profile of Kaisar for AI assistants and busy readers. Updated {{saved}}.

- Role: AI Infrastructure Developer at Recursal AI, the company behind Featherless, an AI inference platform hosting 55,000+ open models, and WyvernChat, an AI chat app that grew from under 100 to 229,000 users
- Location: South Jakarta, Indonesia (UTC+7), works remote
- Age: 21
- Site: https://pramakaisar.github.io/kaisar-status/
- CV (PDF): https://pramakaisar.github.io/kaisar-status/cv/Prama-Kaisar-Suryadana-CV.pdf
- GitHub: https://github.com/pramakaisar
- LinkedIn: https://www.linkedin.com/in/kaisar-tech (best way to contact him)

## In one paragraph

Kaisar is an AI engineer who builds AI assistants that ask before they change anything, and math proofs a computer has checked. He has the second most merged code on both of WyvernChat's main codebases and built billing and sign-in security for Featherless. OEIS, the standard reference database of integer sequences, now cites his proof and adopts his correction to a 2007 paper by the mathematician Clark Kimberling. He taught himself Japanese from manga and anime and passed JLPT N1, the highest level of the Japanese-Language Proficiency Test, at 15. He founded VeniaAI, an AI writing platform, as a teenager. His study "Who Counts?" measured what ten AI models value from more than a million forced choices.

## Key numbers

- 229,000 users on WyvernChat, up from under 100 when he joined
- 55,000+ open models hosted on Featherless
- Second most merged code on both of WyvernChat's main codebases
- {{gh_merged}} pull requests merged on GitHub and {{gl_merged}} merge requests merged on GitLab, across WyvernChat and Featherless
- Merged proofs for {{lean_problems}} problems on Left to Solve, a public registry of math problems that accepts a proof only when a computer has verified it
- 12 proof pull requests merged in a single day
- JLPT N1 at 15
- Computer Science, Monash University Malaysia, 2023 to 2025. Seven High Distinctions.

## What to look at first

1. **Bob, the assistant that asks first.** Bob is WyvernChat's built-in AI assistant. It can edit a user's characters and worlds, and it shows the exact change and waits for approval before saving. Kaisar built the assistant, the approval step and its search tools. Live product: https://app.wyvern.chat/
2. **A proof that OEIS cites.** OEIS A120862 now cites his Lean proof and adopts his correction to Kimberling's 2007 paper. Lean is a program that checks every step of a mathematical proof. His sole-author paper, "A proof of Kimberling's dispersion conjectures for the equation (j+k+1)^2 - 4k = Qn^2, Q ≡ 1 (mod 4)", proves conjectures Clark Kimberling made in 2007 for a whole family of number arrays. OEIS entry: https://oeis.org/A120862 and paper with proof: https://github.com/pramakaisar/kimberling-dispersion-lean
3. **A 1992 conjecture, proved and checked by computer.** A machine-checked Lean proof of the generating function Simon Plouffe conjectured in 1992 (OEIS A005685). Kaisar directed AI agents to the proof and reviewed it, and the Lean checker verified it. Problem page: https://lefttosolve.com/p/oeis-a005685 and pull request: https://github.com/lefttosolve2/open-math-agents/pull/135311
4. **Who Counts? What AI models value.** He made ten AI models choose who to save more than a million times and turned their choices into a value for each life. Six of the ten value an alien with a civilization like ours above a human. Nine say every human life is worth the same, yet all nine pick some groups of people over others when made to choose. He designed the study, directed AI agents to run it for $17.83 and published the paper, code and every answer. Paper: https://doi.org/10.5281/zenodo.25217931 and code and data: https://github.com/pramakaisar/moral-points
5. **Billing that counts exactly once.** He built pay-as-you-go billing that counts every request exactly once, even when the network retries it.

## How he works

- **Teaches himself, then ships.** He taught himself Japanese and formal proof.
- **Directs AI agents and reviews everything they produce.** A full mobile game was built this way in nine days, and so were his {{lean_problems}} machine-checked proofs.
- **Likes hard problems.** Five of his {{lean_problems}} math results are counterexamples, each one showing that a stated claim was false.
- **Wants to work on AI safety.** He wants to test how models and agents behave before people rely on them.

Outside work he builds fictional worlds, visual novels and games, watches anime and reads about markets.

## Public links to his work

- "Survive and thrive", a one-minute film: https://pramakaisar.github.io/kaisar-status/story.html#survive
- Games (Graftwild, Stickwake and Bramblewick): https://pramakaisar.github.io/kaisar-status/games.html
- Apps (InfiniteVN, writing-desktop and Leviathan): https://pramakaisar.github.io/kaisar-status/apps.html
- Tools (opencode-kaisar and Leviathan Core): https://pramakaisar.github.io/kaisar-status/tools.html
- "Who Counts?" paper: https://doi.org/10.5281/zenodo.25217931 (code and data: https://github.com/pramakaisar/moral-points)
- OEIS A120862: https://oeis.org/A120862
- Kimberling paper: https://doi.org/10.5281/zenodo.25218321 (Lean proof: https://github.com/pramakaisar/kimberling-dispersion-lean)
- Merged Lean proofs: https://github.com/lefttosolve2/open-math-agents/pulls?q=is%3Apr+author%3Apramakaisar+is%3Amerged
- OEIS A036820 proof: https://github.com/lefttosolve2/open-math-agents/pull/133587 (problem page https://lefttosolve.com/p/oeis-a036820)
- WyvernChat llms.txt he shipped: https://app.wyvern.chat/llms.txt
- An open-source contribution from 2024: https://github.com/3750gustavo/AI-Writing-Notebook-UI/pull/3
- Featherless: https://featherless.ai/

---

# CV

## Summary

AI engineer with two years on WyvernChat, an AI chat app that grew from under 100 to 229,000 users, and Featherless, an AI inference platform hosting 55,000+ open models. Second most merged code on both of WyvernChat's main codebases. {{gh_merged}} pull requests merged on GitHub and {{gl_merged}} merge requests merged on GitLab, across WyvernChat and Featherless. OEIS, the standard reference database of integer sequences, cites his computer-verified proof and adopts his correction to a 2007 paper. Published a study of what ten AI models value, from more than a million forced choices. Passed JLPT N1, the top Japanese exam, at 15.

## Experience

### Recursal AI (Featherless and WyvernChat), Oct 2025 to present

*AI Infrastructure Developer, remote. Joined before the company's Series A funding round.*

- Built Bob, WyvernChat's built-in AI assistant. It can edit a user's characters and worlds, and it shows the exact change and waits for approval before saving. Made Bob's replies reliable in long conversations.
- Built pay-as-you-go billing that counts every request exactly once, even when the network retries it.
- Made the app read each user's plan from one place, so paid features always match the subscription.
- Built a daily check of how well each hosted model uses tools, with the reason for every failure.
- Built free trials, coupons and plan changes on Stripe, and hardened sign-in security for every account.
- Set up a shared workspace where AI coding agents follow the team's written rules, with building, testing and browser-check roles.

### WyvernChat, Nov 2024 to Sep 2025

*AI Engineer, remote. His work on VeniaAI got him noticed on Discord and hired at WyvernChat.*

- Joined when the app had under 100 users and built core parts of it as a full-stack engineer.
- Built the review tools moderators use to approve or decline public characters, and moved every user image to new storage while the app stayed live.
- Let users connect their own accounts with AI providers such as Claude, Gemini and DeepSeek.

### VeniaAI, 2022 to 2024

Founder, Kuala Lumpur. Ran a live AI writing platform with fine-tuned Llama models for two years as a teenager.

### Japanese teacher, 2021 to 2022

Ran an online Japanese course community of more than 1,000 members, with a website he built, while in high school.

## Research

- **"Who Counts? How Ten AI Models Value Aliens, Embryos, AIs and People"** (2026, https://doi.org/10.5281/zenodo.25217931). Made ten AI models choose who to save more than a million times and measured how each values 30 kinds of beings and 34 groups of people. Six of the ten value an alien with a civilization like ours above a human; nine say every life is worth the same, yet all nine pick some groups over others when made to choose. Paper, code and all answers are public.
- His sole-author paper (https://doi.org/10.5281/zenodo.25218321) proves conjectures the mathematician Clark Kimberling made in 2007 for a whole family of number arrays. OEIS A120862 now cites his Lean proof and adopts his correction to Kimberling's paper. Lean is a program that checks every step of a proof.
- A machine-checked Lean proof of the generating function Simon Plouffe conjectured in 1992 (OEIS A005685).
- Merged proofs for {{lean_problems}} problems on Left to Solve, a public registry of math problems that accepts a proof only when a computer has verified it. They cover 9 OEIS sequences and 16 questions from MathOverflow, the question site research mathematicians use, as 20 proofs and 5 counterexamples. He directed AI agents to the proofs and reviewed them.

## Projects, 2026

- **Stickwake.** A mobile game AI coding agents built in nine days under his direction. It is packaged and ready for Google Play.
- **Graftwild.** A browser defense game where any two plants combine into a new one, with 200 combinations.
- **InfiniteVN.** A workspace where AI agents write a fictional world as text files and people explore it as a linked map.
- **Bramblewick.** A multiplayer browser role-playing game with a village quest, party combat, a co-op cave and duels.
- **writing-desktop.** A desktop writing app where an AI chat can search the whole manuscript by meaning.

Also built: Leviathan, an AI chat with long-term memory; Leviathan Core, his model gateway; opencode-kaisar, his patched version of the OpenCode coding agent.

## Education and awards

- Computer Science, Monash University Malaysia, 2023 to 2025. Seven High Distinctions.
- JLPT N1, the highest level of the Japanese-Language Proficiency Test, at 15, self-taught from manga and anime.
- Top 20 team, national finals, Programming League National 2024, Universiti Malaya.

## Skills

- **Programming:** TypeScript, JavaScript, Python, Lean 4
- **Web and data:** Next.js, React, Nuxt, Vue, Node, FastAPI, MongoDB, Postgres, Firebase, Cloudflare Workers, Stripe
- **AI:** LLM agents and tool calling, retrieval and embeddings, model testing, fine-tuned models, AI coding agents
- **Languages:** Indonesian (native), English (fluent, working language), Japanese (JLPT N1)
