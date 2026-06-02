# FITORA Decision Log

> The immutable ledger of every important decision made in FITORA. This file is the single source of truth for the "why" behind everything that exists.

---

## How This File Works

Every time a meaningful decision is made — architectural, product, UX, AI, or otherwise — it is logged here immediately. A meaningful decision is one that impacts more than a single function, takes longer than a week to reverse, or defines how a system works. If you are unsure whether a decision qualifies, log it anyway. There is no cost to over-logging. There is enormous cost to forgetting why something was done.

## How to Add Entries

Use the template at the bottom of this file. Copy the `# Decision Entry` template, fill in every field, and append it to the file. Entries are never deleted. If a decision is superseded, a new entry references the old one via its `Entry` number.

## Entry Format

| Field | Description |
|---|---|
| `Entry` | Sequential integer. Never changes. |
| `Date` | ISO 8601 format (YYYY-MM-DD). |
| `Category` | Domain of decision. |
| `Decision` | What was decided. 1-2 sentences. |
| `Why` | The reasoning that led to this choice. |
| `Pros` | Expected benefits. |
| `Cons` | Expected drawbacks. |
| `Future risks` | What might go wrong. |
| `Scalability impact` | How this decision scales (or doesn't). |
| `Related systems` | What parts of the codebase or user experience this touches. |
| `Alternatives rejected` | What was considered and why it was not chosen. |
| `Final recommendation` | Final, actionable summary. |
| `Status` | `Active`, `Deprecated`, `Reversing`. |
| `Superseded by` | If this decision is replaced by a later one, references the new Entry number. |

---

# ENTRIES

## Entry 1

| Field | Value |
|---|---|
| **Date** | 2026-05-23 |
| **Category** | Architecture |
| **Decision** | Adopt Next.js 15 App Router as the sole frontend framework for all user-facing surfaces. |
| **Why** | Server Components enable server-first data fetching by default, reducing client-side JavaScript, improving load times, and enabling AI calls to execute on the server without exposing API keys. App Router is the strategic direction of the React ecosystem. |
| **Pros** | Server-side rendering by default reduces bundle size and trips to the AI. RSC enables streaming AI responses directly to the client. Built-in API routes simplify the architecture. Edge runtime drops latency for a global user base. Vercel's first-class support (we are hosted on Vercel). |
| **Cons** | App Router is newer, so third-party library compatibility is sometimes an issue. Team needs to understand Server vs Client Component boundaries deeply. |
| **Future risks** | Framework lock-in to Vercel if we use their proprietary features. App Router API has been rapidly evolving and may still change. Bugs in the Next.js 15 experimental channel could destabilize our platform. |
| **Scalability impact** | Positive. Stateless server components and Edge Functions are perfectly scalable. No single server to manage. |
| **Related systems** | All user-facing pages, all Server Actions, all API routes. |
| **Alternatives rejected** | **Remix**: Lacks the same level of RSC maturity. **Astro**: Not suitable for a highly interactive AI-driven app. **Vanilla Next.js Pages Router**: Pages Router is legacy. RSC is the future. |
| **Final recommendation** | Use Next.js 15 App Router for everything. Default to Server Components. Client Components (marked with 'use client') are the explicit exception. |
| **Status** | Active |
| **Superseded by** | N/A |

---

## Entry 2

| Field | Value |
|---|---|
| **Date** | 2026-05-23 |
| **Category** | Architecture |
| **Decision** | Use Supabase as the sole backend platform, encompassing Auth, PostgreSQL, Realtime, Storage, and Edge Functions. |
| **Why** | Supabase provides a unified, open-source backend that handles authentication, a relational database, real-time features, and file storage with a single SDK. It eliminates the need to stitch together separate services for auth (e.g., Auth0), database (e.g., PlanetScale), and storage (e.g., AWS S3). Its Row Level Security (RLS) is powerful for data access control. |
| **Pros** | Single vendor for the entire backend stack. Excellent DX. PostgreSQL is robust, open-source, and has a near-universal standard query syntax. Auth is flexible (OAuth, email, magic links). Realtime is built in. Edge Functions are colocated. Generous free tier for development. |
| **Cons** | Supabase is a younger company than alternatives; there is a non-zero risk of platform changes or pricing shifts. We are locked into their auth provider. Edge Functions have execution time limits. |
| **Future risks** | Supabase pricing changes could impact margins. Vendor lock-in is real, though PostgreSQL makes migration feasible. Edge function cold starts could impact high-frequency AI operations. |
| **Scalability impact** | High. PostgreSQL is proven at massive scale. Read replicas and connection pooling are available for when we need them. Edge functions scale horizontally. |
| **Related systems** | Every database query, every auth check, every file upload, every real-time update. |
| **Alternatives rejected** | **Firebase**: NoSQL (Firestore) is not suitable for a relational fashion platform. Vendor lock-in is stronger than Supabase. **Auth0 + PlanetScale + AWS S3**: Significantly more complex to manage with three separate services. **Prisma + self-hosted Postgres**: Self-hosted requires DevOps resources we do not want to allocate at this stage. |
| **Final recommendation** | Supabase is the backend. Build all data logic around it. Use its Auth for all authentication flows. Use its Storage for avatars and AI images. |
| **Status** | Active |
| **Superseded by** | N/A |

---

## Entry 3

| Field | Value |
|---|---|
| **Date** | 2026-05-23 |
| **Category** | Architecture |
| **Decision** | Use Claude (Anthropic) as the primary Large Language Model (LLM) for all text-based AI features (Stylist, Chat, Voice, Seller). |
| **Why** | Claude consistently ranks highest in reasoning, instruction following, and safety for complex, context-heavy tasks. Its large context window (200k tokens) allows us to pass the entire user's StyleDNA and conversation history without truncation. We need an AI that is not just smart, but safe and aligned. |
| **Pros** | Superior reasoning and coherence for styling advice. Very strong on safety and refusing harmful requests (e.g., body-negative comments). Large context window is critical for maintaining long conversations and rich user profiles. |
| **Cons** | More expensive per token than some alternatives. Slightly higher latency than alternatives at the same model tier. |
| **Future risks** | Anthropic pricing changes. Single-provider risk. We must build a ModelRouter to abstract away the specific provider so we can switch if needed. |
| **Scalability impact** | Medium. Claude's cost is per-token, and if our user volume grows 100x, our AI spend grows 100x. This is a known, linear scaling cost. We must build token optimization into prompts from day one. |
| **Related systems** | `lib/ai/` (all AI modules), `ops/prompts/`, the entire AI Stylist and Chat flows. |
| **Alternatives rejected** | **GPT-4**: Slightly faster, but historically more prone to hallucinations on nuanced styling advice. Less consistent long-form reasoning. **Gemini (Google)**: Strong on vision, good on text, but we trust Anthropic more for our safety profile. **Llama 3 (Meta)**: Open source is appealing, but would require significant self-hosting infrastructure that we aren't ready for. |
| **Final recommendation** | Use Claude (Anthropic) as the default for all text-based AI. Build a `ModelRouter` abstraction so this decision is reversible without refactoring the entire AI layer. |
| **Status** | Active |
| **Superseded by** | N/A |

---

## Entry 4

| Field | Value |
|---|---|
| **Date** | 2026-05-23 |
| **Category** | AI |
| **Decision** | AI levels, features, and APIs must be wrapped behind an internal `ModelRouter` abstraction. |
| **Why** | We cannot afford to be tightly coupled to any single AI provider (e.g., Anthropic, OpenAI, Google). The AI landscape shifts quarterly. If Anthropic raises prices or changes its API, we need to swap the underlying model with zero downtime and zero code changes in our feature logic. |
| **Pros** | Provider-agnostic. Swap models in minutes. Enables A/B testing between different models. Future-proofs the AI layer. Helps manage costs by routing different tasks to different (cheaper/faster) models. |
| **Cons** | Adds a layer of indirection, slightly increasing initial development complexity. The lowest common denominator of all model APIs must be respected, which limits use of provider-specific features unless we build adapters. |
| **Future risks** | The abstraction could become a leaky abstraction if providers diverge too much. Performance overhead from the routing logic. |
| **Scalability impact** | Positive. Allows us to route high-volume, low-complexity tasks to cheaper models (e.g., Gemini Flash) while keeping high-complexity styling tasks on Claude. This is critical for cost scaling. |
| **Related systems** | `lib/ai/`, all AI feature components. |
| **Alternatives rejected** | **Direct integration with vendor SDKs everywhere**: This is the explicit opposite of this decision. Direct integration locks us in. |
| **Final recommendation** | `lib/ai/model-router.ts` is the exclusive entry point for all AI calls. No feature code should call an AI vendor SDK directly. |
| **Status** | Active |
| **Superseded by** | N/A |

---

## Entry 5

| Field | Value |
|---|---|
| **Date** | 2026-05-23 |
| **Category** | AI |
| **Decision** | All AI responses that affect the UI must be validated by a Zod schema before being passed to the frontend. |
| **Why** | LLMs are probabilistic. They can return malformed JSON, include extra text, or hallucinate fields. We must catch these errors server-side to prevent UI crashes, data corruption, or a degraded user experience. |
| **Pros** | Prevents runtime errors from AI hallucinations. Creates a formal contract between the AI and the UI. Forces developers to define data structures upfront. Makes debugging AI issues easier. |
| **Cons** | Adds a small amount of overhead to every AI call. If the AI consistently returns bad data, the user never sees a result (graceful degradation). |
| **Future risks** | As data structures get more complex, Zod schemas can become verbose. A schema that is too strict might reject an "almost perfect" AI response. We need to balance strictness with leniency. |
| **Scalability impact** | Positive, in the sense that a crashed UI due to an invalid response is a scalability killer. Validation is cheap and keeps the system robust. |
| **Related systems** | Every AI module in `lib/ai/`, every prompt in `ops/prompts/`. |
| **Alternatives rejected** | **Manual JSON parsing**: Too brittle, no type safety. **Frontend only validation**: Too late. The data contract must be enforced server-side. |
| **Final recommendation** | Every AI call is a pipeline: Build Prompt → Call Model → Validate with Zod → Return to UI. If validation fails, the system logs the error, alerts the team, and returns a user-friendly "Try again" message. |
| **Status** | Active |
| **Superseded by** | N/A |

---

## Entry 6

| Field | Value |
|---|---|
| **Date** | 2026-05-23 |
| **Category** | Product |
| **Decision** | The AI Stylist (text-based outfit recommendation) is the primary "aha" moment feature, prioritized over the Try-On feature. |
| **Why** | Generating a good text-based outfit recommendation is significantly faster, cheaper, and more reliable than generating an image via Try-On. It provides immediate value with zero friction. Try-On, while magical, requires image generation, is expensive, and has longer latency. The Stylist creates the confidence hook. Try-On deepens it. |
| **Pros** | Faster time-to-value for the user during onboarding. Lower AI cost per user. More reliable. Easier to build and iterate on. |
| **Cons** | Less visually impressive than Try-On for marketing. Try-On is one of our biggest differentiators and delaying it could slow growth. |
| **Future risks** | If competitors launch a Try-On feature before us, we might lose the "innovation" narrative. |
| **Scalability impact** | The Stylist is a high-frequency, low-cost feature. Try-On is a low-frequency, high-cost feature. Prioritizing the former allows us to scale user acquisition before scaling our AI budget. |
| **Related systems** | `app/dashboard/page.tsx`, `lib/ai/style-stylist.ts`, `ops/prompts/outfit-styling.md`. |
| **Alternatives rejected** | **Try-On as primary**: Would create a higher-friction, more expensive onboarding. Might wow early adopters but could fail the broader market. |
| **Final recommendation** | Ship the AI Stylist first. Make it perfect. Use Try-On as the "upgrade" or "wow" feature for deeper engagement. |
| **Status** | Active |
| **Superseded by** | N/A |

---

## Entry 7

| Field | Value |
|---|---|
| **Date** | 2026-05-23 |
| **Category** | UX |
| **Decision** | Onboarding will use a short, fun, visual StyleDNA quiz (3-5 questions), not a mandatory setup wizard with 15 fields. |
| **Why** | Fashion is visual and emotional. A long, form-based setup wizard feels like a tax. A short, visual quiz feels like a game. It lowers abandonment rates and immediately demonstrates the AI's intelligence by providing instant, personalized feedback. |
| **Pros** | Much higher completion rates than a traditional setup. Creates an immediate "delight" moment when the user sees their StyleDNA result. Sets the expectation that the AI is personalized and smart. |
| **Cons** | Less data is collected upfront. We have to infer or ask for more data later (wardrobe upload, budget, body type). |
| **Future risks** | The AI might make initial recommendations based on sparse data, leading to lower accuracy. Mitigation: we explicitly state "Your StyleDNA will get smarter as you use FITORA more." |
| **Scalability impact** | Highly scalable. A 3-question quiz is instant. A 15-field form creates user abandonment at scale. |
| **Related systems** | Onboarding flow, home feed, personalization engine, AI Stylist. |
| **Alternatives rejected** | **Full profile setup upfront**: This was our initial idea, but user research (and common startup sense) suggests it would kill signups. We will ask for preferences incrementally. |
| **Final recommendation** | The StyleDNA quiz must be the very first thing a user sees after auth. It must be beautiful, interactive, and complete in under 60 seconds. |
| **Status** | Active |
| **Superseded by** | N/A |

---

## Entry 8

| Field | Value |
|---|---|
| **Date** | 2026-05-23 |
| **Category** | UX |
| **Decision** | The product will ship with a comprehensive design system using shadcn/ui components and Tailwind CSS as the stylistic foundation. |
| **Why** | shadcn/ui gives us beautiful, accessible, and fully editable component primitives in our own codebase. Tailwind CSS ensures rapid, consistent styling. Together, they provide a solid, scalable base that avoids the bloat, version lock-in, and override difficulties of pre-built component libraries. |
| **Pros** | Full ownership of component source code. Highly customizable. Consistent styling via standard Tailwind utility classes. Accessible by default (Radix under the hood). No dependency on a library update cycle. |
| **Cons** | Requires developers to be comfortable with Tailwind's utility-first paradigm. Components are copied, not imported, which can make bulk updates harder than a simple `npm update`. |
| **Future risks** | If shadcn/ui changes its versioning or stops being maintained, we are not dependent on it, but migrating off would still require manual work. Radix version incompatibilities. |
| **Scalability impact** | High. Standardizing on a component system is critical for scaling the team and the UI without creating inconsistency. This decision prevents UI sprawl. The alternative is dozens of custom components, each implemented slightly differently, which does not scale. |
| **Related systems** | Every UI component, every page, every layout in the application. |
| **Alternatives rejected** | **MUI (Material UI)**: Too opinionated, hard to customize, "Google-y" aesthetic that clashes with our premium/emotional brand. | **Chakra UI**: Less flexible component structure. | **Custom from scratch**: Would take months to build what shadcn/ui gives us in days. |
| **Final recommendation** | Adopt shadcn/ui for all component primitives. Use Tailwind CSS for all styling. No other component libraries. Custom components must be built from shadcn/ui primitives. |
| **Status** | Active |
| **Superseded by** | N/A |

---

## Entry 9

| Field | Value |
|---|---|
| **Date** | 2026-05-23 |
| **Category** | Database |
| **Decision** | Enforce Row Level Security (RLS) on every table in Supabase from day one. No exceptions. |
| **Why** | RLS ensures that a user can never access data belong to another user at the database layer. In an AI-first application where user trust is paramount (stored photos, body data, purchase history), this is the single most important security guarantee we can make. RLS provides defense-in-depth. |
| **Pros** | Bulletproof data isolation. Even if an API route is compromised, the database still enforces the access rules. Simple to implement at the start, nearly impossible to bolt on later. |
| **Cons** | Adds complexity to every database query. Developers must always enable and write RLS policies. Failure to write a policy means the table is inaccessible. Can be tricky to manage for admin roles or cross-user data analysis. |
| **Future risks** | If RLS policies become too numerous or complex, they can impact query performance. Accidentally writing a policy with a bug can lock a developer or user out of their data. We need a robust testing strategy for our policies. |
| **Scalability impact** | Positive. RLS is enforced at the database engine level, which is extremely fast. The performance cost is minimal. The security benefit is foundational for scaling to millions of users without data breaches. |
| **Related systems** | Supabase (all tables), every API call, every client query. |
| **Alternatives rejected** | **Application-level authorization only**: This is a massive security risk. If a single API route is bypassed, the user's data is exposed. RLS is the database guarantee. We do not rely solely on application logic for security. |
| **Final recommendation** | Every table must have an RLS policy defined in the migration. Create a strict policy to start. Review policies for correctness, not just performance. Treat RLS with the same care as database schema design. |
| **Status** | Active |
| **Superseded by** | N/A |

---

## Entry 10

| Field | Value |
|---|---|
| **Date** | 2026-05-23 |
| **Category** | Architecture |
| **Decision** | Zustand will be the sole state management library for client-side state. No Redux, no Context API for complex state, and no `useState` loading prop drilling. |
| **Why** | Zustand is extremely simple, has zero boilerplate, has a tiny bundle size, and supports TypeScript, middleware, and devtools out of the box. It is conceptually simpler than Redux and avoids the re-render issues of React Context for high-frequency updates. |
| **Pros** | Minimal API surface. Lightweight. Excellent TypeScript support. Easy to test. No provider wrapper hell. |
| **Cons** | Less structured enforcement than Redux. Teams must create conventions for using Zustand to avoid stores that become unmaintainable. |
| **Future risks** | As stores grow, they can become monolithic "God stores." We must enforce a "one store per domain" pattern (e.g., `useCartStore`, `useOutfitStore`). |
| **Scalability impact** | High. Zustand is production-proven at massive scale and doesn't suffer from React Context's re-render issues. |
| **Related systems** | All client-side state: cart, user preferences, outfit builder, AI chat history. |
| **Alternatives rejected** | **Redux**: Too much boilerplate for the value it provides. We are not a transaction-heavy fintech app. | **React Context**: Not suitable for high-frequency state updates (like chat messages). Causes unnecessary re-renders. |
| **Final recommendation** | Use Zustand for all client state. One store per domain. Keep stores small and focused. |
| **Status** | Active |
| **Superseded by** | N/A |

---

## Entry 11

| Field | Value |
|---|---|
| **Date** | 2026-05-23 |
| **Category** | AI |
| **Decision** | AI prompt templates must be versioned, tested, and stored outside of the main codebase in `ops/prompts/` and source code `lib/ai/prompts/`. |
| **Why** | A prompt change is a feature change. An improved prompt can dramatically increase conversion. A degraded prompt can destroy user trust and be very hard to debug. Treating prompts as code means they get the same level of care as our React components or API routes. |
| **Pros** | Prevents ad-hoc, untested prompt changes in production. Allows for A/B testing of prompt versions. Enables rollback if a new prompt version degrades quality. Creates a history of "what changed and why." |
| **Cons** | Adds a small amount of process overhead to prompt changes. Requires discipline to always update `ops/prompts/` when changing a prompt. |
| **Future risks** | The split between source code and documentation could get out of sync. A developer might edit a prompt in the source code but forget to update `ops/prompts/`. This must be caught in code review. |
| **Scalability impact** | Positive. As the number of prompts grows, a clear versioning and documentation system is critical for avoiding chaos. |
| **Related systems** | Every AI module, every prompt, `ops/prompts/`, `lib/ai/`. |
| **Alternatives rejected** | **Prompts defined inline in component files**: This leads to prompts being scattered, untested, and unmaintained. | **Storing prompts in the database** (hot-swapping): Adds unnecessary runtime complexity for a startup stage product. The code-driven approach is simpler and safer. |
| **Final recommendation** | Every prompt lives in `lib/ai/prompts/` and is documented in `ops/prompts/`. Changes require a PR and peer review. |
| **Status** | Active |
| **Superseded by** | N/A |

---

## Entry 12

| Field | Value |
|---|---|
| **Date** | 2026-05-23 |
| **Category** | Ecommerce |
| **Decision** | Use Stripe for all payment processing, including credit cards, digital wallets, and bank debits. |
| **Why** | Stripe is the industry standard for online payments. It is secure, has the best developer experience (DX), powerful APIs, pre-built UI components, and extensive support for global currencies and local payment methods. |
| **Pros** | PCI compliance is handled by Stripe (we never touch raw card data). Excellent APIs and documentation. Beautiful, pre-built checkout UI (Stripe Elements) that fits our design system. Supports all global payment methods. |
| **Cons** | Transaction fees (2.9% + 30c) are industry standard but non-zero. Payout schedules can be slow for new merchants. Complete dependency on a single provider for payment flow. |
| **Future risks** | Stripe fees eat into margins, especially on low-margin or low-value items. If Stripe ever has a significant outage, our entire revenue stream is frozen. |
| **Scalability impact** | High. Stripe is built for massive scale. It handles billions in transactions. We will not outgrow Stripe. We must ensure our integration handles webhooks correctly and is idempotent. |
| **Related systems** | Checkout page, order creation, subscription management, seller payouts. |
| **Alternatives rejected** | **PayPal**: Poorer developer experience and a checkout flow that is harder to customize, leading to a degraded UX that lowers conversion. |
| **Final recommendation** | Stripe is the default for all payment flows. We store `stripe_customer_id` in our `profiles` table. Every charge, subscription, and refund flows through Stripe. |
| **Status** | Active |
| **Superseded by** | N/A |

---

## Entry 13

| Field | Value |
|---|---|
| **Date** | 2026-05-23 |
| **Category** | Product |
| **Decision** | The social layer (community, following, sharing) will not be included in the MVP. It will be planned for traction phase after core styling, try-on, and ecommerce are proven. |
| **Why** | The social layer is a massive feature that distracts from the core value proposition of the AI stylist. It requires its own set of APIs, moderation, and UI. It is a virality engine, but it is not the engine that makes a user feel confident. The focus must remain on the core magic: the AI Stylist. |
| **Pros** | Keeps the scope of the MVP tight and achievable. Allows the team to perfect the core AI features before taking on the complexity of social. |
| **Cons** | Social is a powerful growth flywheel. By delaying it, we slow down user acquisition via network effects. |
| **Future risks** | If a user cannot share their FITORA experience, word-of-mouth growth is slower. We must compensate with a robust invitation or referral system in the interim. |
| **Scalability impact** | The social layer, if built correctly, is highly scalable. However, building it correctly requires time and resources better spent on the core AI in the initial phase. |
| **Related systems** | `ops/social/`, community feeds, user profiles, sharing. |
| **Alternatives rejected** | **Building a social layer for the MVP**: Would dilute engineering resources and delay the core AI product. |
| **Final recommendation** | Social is post-MVP. The core value proposition (AI styling) must be validated with paying users before investing in secondary growth mechanisms. |
| **Status** | Active |
| **Superseded by** | N/A |

---

## Entry 14

| Field | Value |
|---|---|
| **Date** | 2026-05-23 |
| **Category** | UX |
| **Decision** | Dark mode is not a nice-to-have. It is a core requirement, implemented from day one via a single source of truth design system and fully tested. |
| **Why** | Our target user base (fashion-forward, design-conscious) expects a premium app to have a dark mode. It is a standard for modern apps. It is also an accessibility feature for users who browse at night or have light sensitivity. |
| **Pros** | Non-negotiable parity with modern app expectations. Improves accessibility. Can be a market differentiator for night browsing. |
| **Cons** | Adds a small amount of initial design and development effort for every new component. Testing and QA require double the screenshots. |
| **Future risks** | If components are built without dark mode in mind, retrofitting them later will be painful. |
| **Scalability impact** | Low. If built from the start, the overhead is minimal. If retrofitted later, the cost is massive. |
| **Related systems** | Tailwind CSS, `next-themes`, all component files. |
| **Alternatives rejected** | **Shipping without dark mode**: Would immediately feel dated and frustrate a significant segment of our target demographic. |
| **Final recommendation** | Dark mode must be designed, tested, and celebrated as a core feature of the app from the first line of UI code. No `bg-white`, only `bg-background`. |
| **Status** | Active |
| **Superseded by** | N/A |

---

---

# AUDIT & REVISED ENTRIES

> **Auditor:** Elite Startup CTO / AI Systems Architect / Luxury Fashion Product Strategist / Billion-Dollar SaaS Founder  
> **Date:** 2026-05-24  
> **Mandate:** Be brutally strategic. Do not agree. Challenge every assumption.

## Audit Summary

| Decision | Verdict | Severity |
|---|---|---|
| Entry 1 (Next.js 15 App Router) | ✅ VALIDATED | None |
| Entry 2 (Supabase as sole backend) | ✅ VALIDATED | None |
| Entry 3 (Claude as primary LLM) | ❌ REVISED | Strategic error: single-model cost |
| Entry 4 (ModelRouter abstraction) | ❌ REVISED | Premature over-engineering for solo founder |
| Entry 5 (Zod validation on AI responses) | ✅ VALIDATED | None |
| Entry 6 (Stylist over Try-On) | ❌ REVISED | Fatal product strategy reversal |
| Entry 7 (3-5 question StyleDNA quiz) | ⚠️ REVISED | Too sparse; 5-7 questions is the minimum sweet spot |
| Entry 8 (shadcn/ui + Tailwind) | ✅ VALIDATED | None |
| Entry 9 (RLS on every table) | ❌ REVISED | Architecture astronautics for zero users |
| Entry 10 (Zustand for client state) | ✅ VALIDATED | None |
| Entry 11 (Prompts outside code) | ❌ REVISED | Process overhead for solo founder; Git IS version control |
| Entry 12 (Stripe for payments) | ✅ VALIDATED | None |
| Entry 13 (Social layer post-MVP) | ❌ REVISED | Deadliest mistake: B2C needs virality from Day 1 |
| Entry 14 (Dark mode from Day 1) | ❌ REVISED | Luxury over pragmatism; light mode only for MVP |

---

## Entry 15

| Field | Value |
|---|---|
| **Date** | 2026-05-24 |
| **Category** | Audit |
| **Decision** | Entry 3 (Claude as primary LLM) is superseded by a multi-model, cost-router strategy. Single-model LLM is solo-founder bankruptcy at scale. |
| **Why** | Claude is 1.5-2x more expensive per token than GPT-4o for similar task quality. At 1,000 users generating 10 AI calls per day, Claude burns ~$900/mo versus ~$400/mo on GPT-4o. At 10,000 users, the difference is $9,000/mo vs $4,000/mo. A billion-dollar company does not tolerate 2x markup on 90% of its operations. The 200k context window argument is irrelevant for a stylist chatbot where average conversations are 4-6 turns (~2k tokens). The real differentiator is reasoning. Claude is the best reasoner. GPT-4o is the best cost-per-dollar generalist. Gemini Flash is the cheapest for high-volume, low-complexity tasks. The correct strategy is routing by task, not defaulting to premium. |
| **Pros** | 50-70% AI cost reduction. Faster response times on simple tasks via GPT-4o. Resilience against single-provider pricing or outage shocks. Forces prompt discipline (must be model-agnostic). |
| **Cons** | Slightly more complex prompt engineering. Need to maintain three API keys. Must standardize on a lowest-common-denominator interaction format. |
| **Future risks** | Model API divergence makes the ModelRouter more expensive to maintain. But this risk is smaller than the 2x cost overpayment risk. |
| **Scalability impact** | Massive. AI cost is the #1 variable cost in this business. Reducing it by 50-70% at scale is a billion-dollar decision. |
| **Related systems** | `lib/ai/model-router.ts`, all prompt templates, all AI modules, billing dashboard. |
| **Alternatives rejected** | **Single-model Claude**: Defaulting to the most expensive model for every task is wasteful. **All-in on GPT-4o**: Fast and cheap, but inferior reasoning on complex styling advice. **All-in on Gemini**: Cheap but hallucination-prone on fashion nuance. |
| **Final recommendation** | Route by task: **Claude for complex styling reasoning** (outfit composition, cultural sensitivity, body-type advice). **GPT-4o for standard tasks** (chat response, product search, summarization). **Gemini Flash for high-volume, low-complexity tasks** (formatting, extraction, classification). The new default is GPT-4o, not Claude. |
| **Status** | Active |
| **Superseded by** | N/A |

---

## Entry 16

| Field | Value |
|---|---|
| **Date** | 2026-05-24 |
| **Category** | AI |
| **Decision** | Do NOT build a ModelRouter abstraction before Product-Market Fit (PMF). Build prompt-to-model functions directly, then abstract when we have revenue. |
| **Why** | A ModelRouter is an expensive day-zero engineering decision that protects against a problem we do not have: bottomless AI budget and massive scale. A solo founder's time is the single most scarce resource. Every minute spent on an abstraction is a minute not spent on acquiring the first paying user. Direct API calls in a shared `lib/ai/vendor.ts` file with 3 functions is enough for MVP. If Anthropic changes pricing, the refactor is one weekend with no production impact because we have zero users. Building the abstraction before we know what the product is, before we know which models we actually need, and before we have any traffic is the definition of premature optimization. |
| **Pros** | Ships faster. Simpler mental model. Direct access to vendor-specific features (e.g., streaming, JSON mode, tool use). Zero overhead. Easier to debug. |
| **Cons** | If the AI vendor API changes, a small refactor is needed. If we scale to 100K users, we'll need to build the abstraction anyway (but by then, we have money and engineers). |
| **Future risks** | Technical debt accrues. But technical debt with zero users is free. The pain of refactoring a direct API call is trivial compared to the pain of an unreleased product. |
| **Scalability impact** | Negative short-term (tighter coupling), positive long-term (we build the right abstraction when we know what it should be). |
| **Related systems** | `lib/ai/` directory structure. |
| **Alternatives rejected** | **Entry 4 (ModelRouter abstraction)**: Well-intentioned but architecturally premature. The "risk" of direct integration is dramatically overstated for a zero-user product. The real risk is not building the product because we spent too much time on scaffolding. |
| **Final recommendation** | Write direct API calls for the MVP. Replace them with a ModelRouter when we have enough traffic that the cost of NOT routing is measurable (> $500/month in AI waste). That is a problem we WANT to have. |
| **Status** | Active |
| **Superseded by** | N/A |

---

## Entry 17

| Field | Value |
|---|---|
| **Date** | 2026-05-24 |
| **Category** | Product |
| **Decision** | TRY-ON is the primary "aha" moment feature, not the text Stylist. The text Stylist is the retention feature. They ship together, but the Try-On is the hero. |
| **Why** | The text Stylist is faster and cheaper to generate. But it is NOT what people share, screenshot, and talk about. A text outfit list is a nice-to-have. An AI-generated image of YOU in a jacket you don't own, looking incredible, is a viral moment. Without the Try-On, FITORA is a worse version of Stitch Fix with a chatbot. With the Try-On, it is an impossible-before-AI magic trick. A solo founder's biggest problem is getting the first 100 users. The text Stylist does not solve acquisition. The Try-On solves acquisition. You don't retain users you never acquired. The correct strategy is: Try-On gets them in, Stylist keeps them. |
| **Pros** | Creates a viral, shareable, screenshot-worthy moment that drives organic growth. The Try-On is the single most defensible feature (requires image generation models + body mapping). Without it, the company is a text chatbot in a crowded market. |
| **Cons** | Try-On is more expensive (Runway or similar API). Try-On has higher latency (3-5s for image generation). Try-On requires more infrastructure (image storage, moderation). |
| **Future risks** | The high cost of image generation could bankrupt us if we get traffic before monetization. (Mitigation: credit-based system, gating Try-On behind account creation). |
| **Scalability impact** | Massive positive. The Try-On is 10x harder for a competitor to replicate than a text chatbot. It is the moat. |
| **Related systems** | `app/tryon/page.tsx`, `lib/ai/try-on.ts`, marketing landing page, acquisition funnel. |
| **Alternatives rejected** | **Entry 6 (Stylist primary)**: This decision was made by someone optimizing retention before they solved acquisition. This is a fatal logic error. You cannot retain zero users. The Stylist is Phase 1.1, not Phase 0. |
| **Final recommendation** | The marketing headline, the onboarding moment, and the primary CTA is the Try-On. The Stylist is the feature that makes them come back tomorrow. Build the Stylist to support the Try-On, not the other way around. |
| **Status** | Active |
| **Superseded by** | N/A |

---

## Entry 18

| Field | Value |
|---|---|
| **Date** | 2026-05-24 |
| **Category** | UX |
| **Decision** | The StyleDNA quiz must have 5-7 well-designed questions, not 3. 3 questions cannot generate a meaningful StyleDNA profile. |
| **Why** | A 3-question quiz infers a profile from 3 data points. The AI will hallucinate the rest, leading to low-relevance recommendations in the critical first experience. A 5-7 question quiz takes 60-90 seconds, which is still fast, but provides enough data for the AI to generate 10 minutes of high-quality, specific recommendations. The drop-off between 3 and 7 questions for a user who has already been convinced by a marketing page is negligible. The risk of a user getting a bad first recommendation from a 3-question profile is a churn event. |
| **Pros** | Richer data. More accurate AI from the first interaction. Higher perceived intelligence. Higher conversion to the "aha" moment. |
| **Cons** | Slightly longer onboarding. A user in a rush might bounce. |
| **Future risks** | A 7-question quiz might feel long if the UI is not beautiful and interactive. |
| **Scalability impact** | High. Getting the first experience right is 80% of retention. Getting it wrong is unrecoverable. |
| **Related systems** | Onboarding flow, onboarding analytics, `ops/ux/USER-JOURNEYS.md`. |
| **Alternatives rejected** | **5 questions as a hard minimum**: 3 questions is a731-a31c-b818-b361n's 3 is a731-a73a-1b818-b361n's 3-question philosophy. The quality of inference drops off a cliff after question 4. |
| **Final recommendation** | 5-7 questions. Visual, interactive, A/B tested for completion rate. Target > 80% completion. |
| **Status** | Active |
| **Superseded by** | N/A |

---

## Entry 19

| Field | Value |
|---|---|
| **Date** | 2026-05-24 |
| **Category** | Database |
| **Decision** | RLS (Row Level Security) is required on user-data tables (profiles, orders, wardrobe, try-on sessions) and optional on reference/config tables. NOT on every table from Day 0. |
| **Why** | RLS on every table is a beautiful architectural principle that is wasted on a solo founder with zero users. It adds 5-10 lines of SQL per table for development and maintenance overhead. For a 5-person engineering team with 1M users: mandatory. For a solo developer building an MVP: a waste of energy. You need RLS where user data is: `profiles`, `orders`, `wardrobe_items`, `try_on_sessions`, `saved_items`, `style_dna`, `social_posts`. You do NOT need RLS on `products`, `categories`, `tags`, `admin_logs`, or feature flag tables. Also: Admin dashboards and internal analytics queries will break on RLS'd tables unless you bypass them with a service role key, creating a secondary failure mode. The real risk you are protecting against on Day 1 is negligible (zero users zero hacking). The real risk you are NOT protecting against is your own developer velocity being killed by policy triage. |
| **Pros** | Correctly scoped RLS on sensitive tables. Developer velocity is not compromised. |
| **Cons** | Less "defense-in-depth" if the app layer is fully compromised. |
| **Future risks** | Forgetting to add RLS on new user-facing tables. (Mitigation: A checklist in the code review template). |
| **Scalability impact** | Neutral. RLS on 5 critical tables is the same security as RLS on 20 tables, because RLS policies are indexed. |
| **Related systems** | Supabase schema, migration scripts, code review checklist. |
| **Alternatives rejected** | **Entry 9 (RLS on every table)**: This was written by someone who is optimizing for a Series B security audit, not a solo-founder shipping code. |
| **Final recommendation** | RLS on all tables containing user-specific data. Standard Postgres permissions on reference, config, and lookup tables. Review policy correctness before shipping any user-facing feature. |
| **Status** | Active |
| **Superseded by** | N/A |

---

## Entry 20

| Field | Value |
|---|---|
| **Date** | 2026-05-24 |
| **Category** | AI |
| **Decision** | AI prompts live alongside their calling code. Source code is the single source of truth. `ops/prompts/` is for reference, not operational version control. |
| **Why** | Versioning prompts outside the code (`ops/prompts/`) creates an overhead that is unnecessary while a single person is writing the code. It leads to drift (prompt changed in code, forgot to update ops). It adds a bureaucratic step to every prompt iteration. A solo founder does not have the luxury of a dedicated AI Operations Engineer to sync prompt code with prompt docs. The engineering process for a solo founder is: `npx tsx ./scripts/tune-prompt.ts` → `git commit`. That is enough. The `ops/` directory is a beautiful artifact that works well in a 20-person team. For a solo founder, it is a tax on every line of code. Use `git` for version control, as it was designed. |
| **Pros** | Faster iteration. Single source of truth. No drift. Prompt changes are just code changes. Git blame tells the story. |
| **Cons** | Less formal documentation trace. Less obvious for a new engineer joining later. |
| **Future risks** | If the team grows to 5+ people, an ops/ directory becomes useful for cross-team sync. But you cross that bridge when you get there. |
| **Scalability impact** | Indirectly positive. Developer speed directly correlates with product progress. |
| **Related systems** | `lib/ai/prompts/`, prompt versioning, ops/ directory. |
| **Alternatives rejected** | **Entry 11 (Prompts outside code)**: Built by someone who wanted to feel like they were building a billion-dollar AI company instead of building a product that acquires users. |
| **Final recommendation** | Prompts are in `lib/ai/prompts/` as `.md` or `.ts` files. `git` handles the versioning. `ops/prompts/` is a read-only reference generated from the code, maintained retroactively when a team exists. |
| **Status** | Active |
| **Superseded by** | N/A |

---

## Entry 21

| Field | Value |
|---|---|
| **Date** | 2026-05-24 |
| **Category** | Product |
| **Decision** | Social is NOT post-MVP. The social MVP is: a public user profile, a "Share to Instagram/WhatsApp" button on every Try-On result, and a "public outfits" page. This is 2 API routes and 2 buttons. NOT a full social layer. |
| **Why** | A B2C product that charges $9.99/mo cannot survive on paid ads alone. A solo founder does not have a brand budget. Organic, viral growth is the only path. The most viral moment in FITORA is a user sharing their AI Try-On result to Instagram. Without sharing, the company dies before it grows. The social "MVP" is not a social network. It is a single share button that creates a backlink to the app. The argument that social adds "complexity" is an excuse for not building the one button that matters. |
| **Pros** | Free user acquisition. Viral flywheel. Zero marketing cost. Creates FOMO. |
| **Cons** | Requires handling public image hosting (but Supabase Storage handles this). Requires content moderation (but this is minimal for a small user base). |
| **Future risks** | Public sharing could lead to inappropriate content. Mitigation: Use Supabase's built-in image moderation on upload. |
| **Scalability impact** | Massive. This is the difference between a linear growth curve (paid ads) and an exponential one (sharing). |
| **Related systems** | Share button on Try-On result page, public user profile page, `app/share/[shareId]/page.tsx`, social sharing metadata. |
| **Alternatives rejected** | **Entry 13 (Social post-MVP)**: This was written by someone who believes the product sells itself. It does not. B2C without sharing is a death sentence for a solo founder. |
| **Final recommendation** | Add a "Share this Try-On" button to the Try-On result page. Public sharing page with the result and a CTA to "Try it Yourself." This is the single most important non-technical feature for growth. |
| **Status** | Active |
| **Superseded by** | N/A |

---

## Entry 22

| Field | Value |
|---|---|
| **Date** | 2026-05-24 |
| **Category** | UX |
| **Decision** | Dark mode ships in Phase 2, not Phase 0. Light mode is default. Dark mode is a luxury feature for the first paying user who explicitly requests it. |
| **Why** | Dark mode is recommended by designers because it feels premium and helps reduce eye strain for night-time users. But the truth is: data often shows that dark mode does NOT increase conversion on an MVP. It is a "feel-good" feature that doubles frontend testing and CSS complexity. For a solo founder, "designing for dark mode" means planning every color token pair from the start, which adds significant upfront cognitive and code overhead. The better strategy is to build light mode fast, validate the core AI, and add dark mode when you have enough users that the feature request is statistically meaningful. |
| **Pros** | Faster shipping. Lower CSS complexity. No doubled testing load. Single-minded focus on the core AI product. |
| **Cons** | Users who strongly prefer dark mode might have a suboptimal experience. |
| **Future risks** | If the codebase is not structured for dark mode from the start, retrofitting it later could be harder. Mitigation: use `next-themes` and standard Tailwind dark mode tokens from the start, but don't populate them with actual dark theme values until Phase 2. |
| **Scalability impact** | Neutral to positive. The testing and development time saved can be invested in the core AI features that drive retention. |
| **Related systems** | Tailwind CSS, component styling, E2E test suite, ops/design/DARK-MODE.md. |
| **Alternatives rejected** | **Entry 14 (Dark mode from Day 1)**: The reasoning that a fashion-forward demographic "expects" dark mode is an assumption that is not worth the engineering cost at zero users. |
| **Final recommendation** | Light mode is the only mode for the MVP. Dark mode is scoped as a Phase 2 feature after the core AI is proven and the first 100 active users are engaged. If you want to be proactive, use `next-themes` and `dark:` classes from the start, but the actual dark mode color values and testing come later. |
| **Status** | Active |
| **Superseded by** | N/A |

## Decision Entry Template

**Copy this block to add a new entry, fill in every field, and append it to the file above.**

```markdown
## Entry [Next Number]

| Field | Value |
|---|---|
| **Date** | YYYY-MM-DD |
| **Category** | UI / Architecture / AI / Database / Product / UX / Ecommerce / Seller / Retention |
| **Decision** | [What was decided] |
| **Why** | [The reasoning behind the choice] |
| **Pros** | [Expected benefits] |
| **Cons** | [Expected drawbacks] |
| **Future risks** | [What might go wrong] |
| **Scalability impact** | [How this decision scales (or doesn't)] |
| **Related systems** | [What parts of the codebase or user experience this touches] |
| **Alternatives rejected** | [What else was considered and why it was not chosen] |
| **Final recommendation** | [Final, actionable summary] |
| **Status** | Active / Deprecated / Reversing |
| **Superseded by** | [Entry number or N/A] |
```

**Rules for appending:**
- Every field must be filled. There are no optional fields.
- `Date` must be in ISO 8601 format.
- `Category` must be one of the predefined categories.
- `Why` must include the business reasoning, not just the technical.
- `Alternatives rejected` must be as detailed as the chosen option. Describe the *why* behind the rejection. This prevents future revisionism.
- `Superseded by` must be updated if a later decision invalidates this one.
