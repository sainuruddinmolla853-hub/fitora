# System Diagrams

> Visual blueprints of FITORA's systems.

---

## C4 Diagram: Context

```
                    ┌─────────────────────────────────┐
                    │              FITORA               │
                    │     (www.fitora.com)             │
                    └──────────────┬──────────────────┘
                                   │
              ┌────────────────────┼────────────────────┐
              │                    │                    │
              ▼                    ▼                    ▼
      ┌──────────────┐    ┌──────────────┐    ┌──────────────┐
      │    Users     │    │   Sellers    │    │     AI       │
      │ - Browser    │    │ - Partners    │    │ - Claude    │
      │ - Mobile     │    │ - Stores     │    │ - Gemini    │
      │ - Web App    │    │ - Fulfilment │    │ - Runway    │
      └──────────────┘    └──────────────┘    └──────────────┘
```

## C4 Diagram: Containers

```
                        ┌──────────────────────┐
                        │      Browser         │
                        │  Next.js (React 18)  │
                        └──────────┬───────────┘
                                   │
                    ┌──────────────┼──────────────┐
                    │              │              │
                    ▼              ▼              ▼
            ┌─────────────┐ ┌─────────────┐ ┌─────────────┐
            │   Edge /    │ │  Supabase   │ │   AI APIs   │
            │   Server    │ │  (Backend)  │ │ (Anthropic) │
            │  (Vercel)   │ │             │ │             │
            └─────────────┘ │  PostgreSQL  │ │  (Claude)   │
                            │  Edge Funcs  │ │             │
                            │  Auth        │ │  (Gemini)   │
                            │  Realtime    │ │             │
                            │  Storage     │ │  (Runway)   │
                            └─────────────┘ └─────────────┘
```

## C4 Diagram: Components (AI Try-On)

```
┌─────────────────────────────────────────────────────────────┐
│                     AI Try-On System                         │
├─────────────────────────────────────────────────────────────┤
│  ┌──────────────┐  ┌──────────────┐  ┌───────────────────┐  │
│  │ User Input   │  │ AI Pipeline  │  │ Output           │  │
│  │ Controller   │──│ Engine       │──│ Renderer         │  │
│  └──────────────┘  └──────────────┘  └───────────────────┘  │
│         │              │                    │               │
│  ┌─────────────┐  ┌──────────┐      ┌──────────┐       │
│  │ Image Upload│  │ Prompt   │      │ Image    │       │
│  │ Validation  │  │ Builder  │      │ URL      │       │
│  └─────────────┘  └──────────┘      └──────────┘       │
│                               │                        │
│  ┌──────────────┐  ┌──────────┐      ┌──────────┐    │
│  │ Try-On Form  │  │ Guardrail│      │ Database │    │
│  │ Component    │  │ Check    │      │ Write    │    │
│  └──────────────┘  └──────────┘      └──────────┘    │
└─────────────────────────────────────────────────────────────┘
```

## Sequence: User Try-On

```
User           Browser          Server          AI Service
 │                │                 │             │
 │ selects image  │                 │             │
 │ to try on      │                 │             │
 │────────────────>│                 │             │
 │                │                 │             │
 │                │ validate image  │             │
 │                │────────────────>│             │
 │                │                 │             │
 │                │                 │ build prompt│
 │                │                 │             │
 │                │                 │ send to AI  │
 │                │                 │────────────>│
 │                │                 │             │
 │                │                 │ AI generates│
 │                │                 │ response    │
 │                │                 │<────────────│
 │                │                 │             │
 │                │                 │ validate   │
 │                │                 │ guardrails │
 │                │                 │             │
 │                │ stream result   │             │
 │                │<────────────────│             │
 │                │                 │             │
 │ display result │                 │             │
 │<───────────────│                 │             │
 │                │                 │             │
 ```
