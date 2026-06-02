# FITORA Design Bible

> The sacred text of every pixel, motion, interaction, and emotion in FITORA. Swiss. Premium. Futuristic. Human.

---

# PART I: PHILOSOPHY

## 1. The FITORA Design Ethos

FITORA exists in the space between a Swiss luxury watch and a piece of art from a world-class gallery. Every screen is a gallery wall. Every interaction is a museum-quality moment. We do not design screens. We design experiences.

### What FITORA Feels Like
- Putting on a perfectly tailored jacket for the first time.
- The quiet hum of a Rolls-Royce door closing.
- The smooth, weighty glide of an iPhone screen.
- The calm confidence of a private stylist who knows exactly what you need.

### What FITORA Does NOT Feel Like
- A generic SaaS dashboard with a hamburger menu and a "Get Started" button.
- A cheap fast-fashion app with flashing discounts and red countdown timers.
- A tech startup that prioritizes speed of shipping over quality of experience.
- A platform that treats the user like a data point, not a person.

## 2. The Three Pillars

Every design decision must serve one of these three pillars. If a decision does not serve at least one, it must not exist on the page.

| Pillar | Meaning | Mental Model |
|---|---|---|
| **Clarity** | The user knows exactly what to do and how to feel. | A Swiss watch face. Zero clutter. |
| **Grace** | Every motion, every transition, every state is smooth, deliberate, and calm. | The closing of a Miele dishwasher door. |
| **Delight** | The user is surprised, emotionally moved, or deeply pleased. | The iPhone's "slide to unlock" in 2007. |

## 3. Preventing Generic SaaS

FITORA is not a SaaS product. It is a luxury fashion intelligence platform. Every generic SaaS trope must be aggressively removed:

**BANNED:**
- [ ] Sidebars with 12 navigation icons.
- [ ] Dashboards with 6 KPI cards in a row.
- [ ] "Welcome back, [FirstName]" generic greetings.
- [ ] Generic stock photos of smiling people in meetings.
- [ ] "Upgrade to Pro" banners that appear after 3 clicks.
- [ ] Floating "chat with us" widgets in the corner.
- [ ] Lists of features with green checkmarks.
- [ ] Generic "Trusted by thousands" social proof blocks.
- [ ] Grey `#f3f4f6` card backgrounds on a white page.
- [ ] 1px `#e5e7eb` borders around every element.
- [ ] Generic loading spinners.
- [ ] Skeleton screens that look like they are broken.
- [ ] Form fields with 0.5px bottom borders that disappear on hover.
- [ ] "BUY NOW" buttons in aggressive, high-saturation red.
- [ ] Pop-up modals that darken the entire screen and demand action.

**REQUIRED:**
- [ ] Full-bleed imagery where it belongs, edge-to-edge.
- [ ] Typography that commands attention, not just reads text.
- - [ ] Motion that feels physical and connected to user intent.
- [ ] Content that is savored, not scanned.
- [ ] Interactions that are anticipated, not learned.
- [ ] A pace that feels confident, never rushed.

---

# PART II: SPATIAL SYSTEM

## 4. The Grid

### Base Unit: 4px
Everything on the grid is a multiple of 4.

```
4px  → 8px  → 12px → 16px → 24px → 32px → 48px → 64px → 96px → 128px
```

### Layout Grid
```
Desktop: 12 columns, 24px gutters, 64px margins, max-width 1440px
Tablet:  8 columns,  16px gutters, 32px margins
Mobile:  4 columns,  16px gutters, 16px margins
```

### Content Density
**Lower is better. Less content, more value per piece.**
- **Hero sections:** Max 1 line of copy, max 1 CTA. The visual is the message.
- **Cards:** One idea per card. Never an information dump.
- **Dashboards:** We do not build dashboards. We build experiences with a purpose.
- **Feeds:** Sparse, intentional, generous spacing between items.

## 5. Spacing Rules That Are Never Broken

### The Rule of 3:3:4
For any two UI elements that have a relationship, use one of these three spacing values:
- **8px** (tight): Related elements (label + input, icon + text)
- **24px** (standard): Distinct elements within a card or section
- **64px** (loose): Between major sections or "chapters" of content

### The Forbidden Values
These values do not exist in FITORA's design system. They violate the precision of the Swiss minimal philosophy:
- 2px, 6px, 10px, 14px, 20px, 28px, 40px, 56px
- Any value not divisible by 4
- Percentage-based margins on fixed-width components

### Block Spacing Scale
```
space-1:  4px   → intra-component
space-2:  8px   → label + input
space-3:  12px  → button icon + text
space-4:  16px  → card padding
space-5:  24px  → card gap
space-6:  32px  → section break
space-7:  48px  → major block separation
space-8:  64px  → page section separation
space-9:  96px  → hero / dramatic break
space-10: 128px → chapter break
```

---

# PART III: COMPONENT SYSTEM

## 6. Border Radius Philosophy

Border radius is the visual expression of a component's personality. The closer to a person, the rounder and softer.

| Token | Value | Used For | Rationale |
|---|---|---|---|
| `radii-none` | 0px | Inner cards, image thumbnails | Sharp, precise, like a museum frame |
| `radii-sm` | 2px | Buttons, small CTAs | Just slightly softened, intentional and disciplined |
| `radii-md` | 4px | Input fields, standard cards | Gentle, standard, modern |
| `radii-lg` | 8px | Large cards, feature panels | Friendly, but not childish. For large, structural elements |
| `radii-xl` | 16px | Modals, dialogs, floating panels | Clearly distinct from the background, for "layers" above the page |
| `radii-full` | 9999px | Avatars, badges, pills | For human or organic elements |

### Radius That Is Never Used
- **12px, 24px, 32px:** Neither here nor there. Choose a side.
- **50% on non-square elements:** Creates egg shapes. Never.

## 7. Component Hierarchy

### The 3-Tier System

**Tier 1: Primitives**
The atoms. Button, input, badge, icon. They do not contain business logic. They are purely presentational.
- `radii-sm` or `radii-md` for buttons and inputs
- Never change color based on context. A primary button is always the same.

**Tier 2: Molecules**
Compositions of primitives. Search bar. Product card. User row. They contain layout and minimal information, but no state or data fetching.
- `radii-md` for the container
- `radii-sm` for inner buttons and inputs

**Tier 3: Organisms**
Complex, domain-specific components. The entire outfit builder. The wardrobe grid. The AI chat interface.
- `radii-xl` or `radii-lg` for the main container
- Tier 1 and Tier 2 consistency within

### Component State Map
Components have 4 and only 4 states:

```
[Default]  →  [Hover]  →  [Active/Pressed]  →  [Disabled]
```

**No state is ever a surprise. No state changes the layout. No state introduces a new color that was not predefined in the design system.**

## 8. White Space System

White space is the most powerful tool in FITORA's visual arsenal. It is not "empty" space. It is the luxury of letting content breathe.

### White Space Is Content
A page that is 90% white space is not a "waste." It is a luxury hotel lobby. It says, "We are confident enough in what we are showing you that we do not need to shout."

### The 60/40 Rule
In any given view:
- **60% of the screen should be space, breathing room, or negative space.**
- **40% should be content.**

This applies to the hero section, the dashboard, the settings page, and the AI chat.

### Airlock Principle
When a user enters a new "chapter" of the app (e.g., from the home screen to the outfit builder), the previous breath is completely exhaled. 

**New page = New breath.**

The user is not scrolling through a long, endless page. They are moving through distinct, intentional rooms.

---

# PART IV: TYPOGRAPHY

## 9. Typography System

### Font Selection

| Font | Role | Weight | Size | Purpose |
|---|---|---|---|---|
| **Inter** | Primary Sans | 400 / 500 / 600 / 700 | 16px body | Clarity and legibility. UI, body copy, inputs. |
| **Playfair Display** | Display / Heading | 400 / 700 | 48px+ | Luxury, emotion, personality. Headlines, hero text. |
| **JetBrains Mono** | Monospace | 400 / 600 | 12-14px | Technical readouts, AI reasoning, code snippets. Never for UI. |

### The Typographic Hierarchy

**Hero (H1)**
```
font-family: 'Playfair Display', serif;
font-size: clamp(48px, 5vw, 80px);
font-weight: 700;
line-height: 1.1;
letter-spacing: -0.02em;
color: var(--color-foreground-primary);
```

**Section Heading (H2)**
```
font-family: 'Inter', sans-serif;
font-size: clamp(28px, 3vw, 40px);
font-weight: 600;
line-height: 1.2;
letter-spacing: -0.01em;
color: var(--color-foreground-primary);
```

**Card Title (H3)**
```
font-family: 'Inter', sans-serif;
font-size: 24px;
font-weight: 600;
line-height: 1.3;
color: var(--color-foreground-primary);
```

**Body**
```
font-family: 'Inter', sans-serif;
font-size: 16px;
font-weight: 400;
line-height: 1.6;
color: var(--color-foreground-secondary);
max-width: 65ch; /* The optimal reading width */
```

**Caption**
```
font-family: 'Inter', sans-serif;
font-size: 12px;
font-weight: 400;
line-height: 1.4;
letter-spacing: 0.02em;
text-transform: uppercase;
color: var(--color-foreground-tertiary);
```

### The Anti-Rule: No Line Clamping
Never truncate text with ellipses (`...`).
- Product names: they are short.
- Descriptions: they are 2 lines max. If you need 3, the copy is wrong.
- If the text does not fit, the container is too small, or the text is too long. Redesign.

---

# PART V: MOTION & INTERACTION

## 10. Motion Philosophy

Motion in FITORA is not decoration. It is a language. It communicates hierarchy, state, and intent. It guides the eye and delights the soul.

### The Three Principles of FITORA Motion
1. **Physicality:** All movement feels real. An object that stops, stops with friction. An object that starts, starts with inertia.
2. **Intentionality:** Motion signals an important action. If a user taps a button, the world responds.
3. **Calmness:** Motion is never frantic. Even a fast animation (150ms) is smooth. Slow animations (800ms) feel weighty and significant.

## 11. Scroll Behavior

### The CONTENT is the scroll
FITORA does not scroll like a long blog post. **FITORA scrolls like a curated experience.**

#### Scroll Snapping
Major sections on landing pages and onboarding screens are scroll-snapped. The user doesn't smoothly scroll 500px. They scroll to the next "chapter" that snaps into place with a satisfying `cubic-bezier(0.2, 0.8, 0.2, 1)`.

```css
.scroll-container {
  scroll-snap-type: y mandatory;
  scroll-behavior: smooth;
}

.section {
  scroll-snap-align: start;
  height: 100vh;
}
```

#### Parallax is a Weapon
Parallax is used only for hero imagery and dramatic moments. A product hero image that moves at 0.5x speed while the text moves at 1x speed creates a sense of depth and cinema. This is never used for functional UI.

#### Cinematic Scroll
As the user scrolls down a feed of outfits, a previously viewed outfit blurs and fades, as the next one snaps into sharp focus and center. The content is alive.

### Scrollbar Hiding
Default browser scrollbars are ugly and inconstant across devices. We use thin, custom-styled scrollbars with the brand color or hide them entirely.

```css
/* Hide scrollbar */
.hide-scrollbar::-webkit-scrollbar {
  display: none;
}
.hide-scrollbar {
  -ms-overflow-style: none;
  scrollbar-width: none;
}
```

## 12. Hover Psychology

Hover is the moment the UI comes alive and speaks.

### Hover Rules
1. **Hover is never a surprise.** The element's primary state must clearly imply it is interactive.
2. **Hover does not change layout.** An element on hover does not shift its neighbors. It does not suddenly grow and crowd the space.
3. **Hover is generous.** The hit target on hover extends slightly (e.g., 4px) beyond the visual element.

### Hover States
```
Default:  opacity: 1, transform: none
Hover:   opacity: 0.9, transform: scale(1.02), transition: 0.3s ease-out
Active:  opacity: 0.8, transform: scale(0.98), transition: 0.1s ease-out
```

### The "Breath" Hover
For cards and images, the hover state is a gentle "breath." It lifts slightly, casts a larger, softer shadow, and reveals a subtle gradient overlay. This is not a data table row hover. This is an object responding to attention.

## 13. Premium Interaction Timing

### Interaction Timing System
| Duration | Context | Easing |
|---|---|---|
| **0ms** | State toggles (checkboxes, toggles) | None |
| **150ms** | Button hover, icon color changes | `ease-out` |
| **300ms** | Standard UI transitions (dropdowns, popovers) | `cubic-bezier(0.25, 0.1, 0.25, 1)` |
| **400ms** | Large content reveals (modals, panels) | `cubic-bezier(0.32, 0.72, 0, 1)` |
| **600ms** | Page transitions (fade-ins) | `cubic-bezier(0.65, 0, 0.35, 1)` |
| **800ms** | Hero animations, onboarding reveals | `cubic-bezier(0.22, 1, 0.36, 1)` |
| **1200ms** | Ambient, looping animations (backgrounds) | `linear` |

### The Delayed Reveal
When a user completes a key action (e.g., uploading a photo for a Try-On), the result is not shown instantly.

**It is delayed by 1.5 seconds.**

Why? To build anticipation. A loading state with a subtle, looping animation plays for exactly 1.5s, during which the user's expectation is heightened. When the result finally appears, it is celebrated with a smooth, cinematic reveal. The perceived value of the AI is amplified by the deliberate pause.

## 14. Luxury Perception

### Perception of Weight and Materiality
FITORA's UI elements feel like they are made of premium materials:
- **Buttons:** Not flat. They have a subtle inner glow, a fine 1px border, and a drop shadow that suggests they are resting on a surface.
- **Cards:** Not flat. They have a thin, crisp border and a shadow that is soft, long, and diffused, like a physical object hovering in space.
- **Images:** Full-bleed, edge-to-edge, with a subtle gradient mask at the bottom (if text is overlaid). They are not framed with generic border-radius shapes. They are treated like art.

### The "Museum Frame" Principle
When an image is not full-bleed, it is treated like a piece of art in a gallery. It is given generous padding. It is precisely aligned. It is not a thumbnail in a grid. It is the focal point.

## 15. Emotional Trust Psychology

### The "Tai-Paa" (Trust + Paanat) State.
Before a user gives FITORA their photos, their personal style data, or their body type, they must be in a state of trust.

**How to build it:**
- **Explain, don't demand.** "To style you perfectly, we'd love to know your color preferences. This helps our AI find colors that make you shine." — Not a form label that says "Skin Tone *required*" without explanation.
- **Show progress.** "Step 2 of 5: Your Color Vibe." The user always knows where they are and why.
- **Reassure in the moment.** A small, calm icon (like a shield or lock) with the copy "Your preferences are safe. We never share them." 
- **Make the next step obvious.** Never leave a user in a state of ambiguity. The next button is always the most prominent thing on the screen.

### Trust Through Transparency
- AI says *what* it is doing. "Analyzing your photo to find your best colors..."
- AI says *why* it did something. "I chose this shade of navy because it makes your eyes pop."

## 16. CTA Psychology

### The CTA is Never a Surprise
A CTA button is never placed at the bottom of an unmotivated section. It is always placed at the exact point where the user has had an emotional "aha" moment and is ready to take action.

### CTA Design Rules
1. **Use one primary CTA per screen.** Never two. Never none. One.
2. **The primary CTA uses the brand accent color.** It is the most prominent, most saturated, and most alive element on the screen.
3. **The button text is an action, not a label.** "Find My Style" not "Submit." "Get My Look" not "Generate."
4. **Buttons have a "pressing" feeling.** When clicked, they physically depress (scale to 0.98, shadow reduces) to feel like a button on a physical device.
5. **The CTA is never a generic color.** No blue `#3B82F6`. No green `#22C55E`. It is the FITORA brand color (`--color-brand-primary`), carefully placed to draw the eye without shouting.

## 17. Premium Onboarding Feel

### The "Doorman" Experience
When a VIP arrives at a luxury hotel, they are not asked to fill out a form at the door. They are greeted by name, their luggage is handled, and they are shown to their room.

### Onboarding Rules
1. **No forms on the first screen.** The first thing a user sees is the "aha" moment. Their personalized style discovery. Not a login form.
2. **The login form is the last step, not the first.** The user is shown the magic, then asked to save their progress.
3. **A sense of journey.** The onboarding is a story, not a checklist. Progress is shown cinematically, not with a generic stepper.
4. **Delight is mandatory at every step.** Step 1 is a color quiz. Step 2 is a style carousel. Step 3 is the reveal. Every step feels like a gift.

### The "Magic Moment" Onboarding
The user's first outfit suggestion is generated within 2 seconds of landing on the app. They don't have to click anything. The AI is already working for them.

## 18. Loading States

Loading is not an error. It is a promise that something amazing is on the way.

### Loading State Types

**1. The "Breathing" Loader (`< 500ms`)**
For fast, predictable operations (saving an outfit, liking an image). The element gently pulses. The UI never feels locked.

**2. The "Anticipation" Loader (`500ms - 3s`)**
For AI generation (Try-On, Stylist). A cinematic, brand-aligned animation plays. It is not a generic spinner. It is a visual story of the AI at work.
- **Try-On:** The user's photo blurs slightly, and fashion sketches of the clothes slowly materialize, then solidify.
- **Stylist:** Abstract shapes of color and fabric assemble into a coherent outfit.
- **Text:** The AI types its response character by character, like a devoted correspondent.

**3. The "Cinematic" Loader (`> 3s`)**
For heavy operations, a mini-interactive journey is provided to the user. E.g., while the AI is working, the user is shown a beautiful, auto-playing carousel of fashion tips and how FITORA works.

**NEVER USE:** Generic spinners. Generic animated GIFs. The word "Loading...". A blank white screen.

## 19. Empty States

An empty state is an opportunity, not a failure.

### Empty State Design
When a user has no outfits, the empty state does not say "No outfits found."

It says:
```
Your Style Canvas is Ready.
——————————————————
[ Text is small, elegant, and centered ]
Capture your first look, and let's create some magic.

[ Primary CTA: "Upload a Photo" ]
[ Secondary CTA: "Browse Inspiration" ]
```

### Empty State Rules
1. **It is beautiful.** A full-bleed, artistic background image that represents the potential.
2. **It is encouraging, not apologetic.** "Let's begin." not "There is nothing here."
3. **It has a single, clear action.** The user knows exactly what to do next.

## 20. AI Interaction Design

### The AI is Human
When the user is interacting with the AI, they are not talking to a machine. They are talking to a world-class stylist.

### AI Interaction Rules
1. **The AI types.** Its responses do not appear instantly. They appear character-by-character at a pace that feels like a thoughtful, deliberate human is writing. It is not slow. It is confident.
2. **The AI uses the user's name.** "Sarah, this color will make you look incredible."
3. **The AI never says "I don't know."** It says, "Let me think about that..." and provides its best, most confident answer, even if it is probabilistic.
4. **The AI is visual.** Every recommendation is accompanied by an image. A text-only outfit suggestion is incomplete.
5. **The AI is concise.** "Here's what I think: [image] This blazer is perfect because..." One idea, one image, one sentence.

### AI Chat Interface
- **No input box at the bottom of a long chat.** The input area is a floating action bar that follows the user.
- **`Enter` to send, `Shift + Enter` to add a new line.**
- **The AI's name is "Aura."**
- **Every user message and AI response is in a distinct "bubble" or card.** They are not generic chat messages. They are styled as elegant, floating cards in a dark-mode conversation space.
- **Suggested prompts** are always visible below the input.

## 21. Addictive Elegance Psychology

### The Psychology of Returning
FITORA must be an app that a user opens every single morning without thinking. Not because of a notification, but because they *need* to.

### The Dopamine Loop
1. **Action:** User uploads a photo.
2. **Anticipation:** The slow, cinematic loading state builds suspense.
3. **The Reveal:** The AI Try-On or style suggestion is revealed. It is beautiful, accurate, and surprising.
4. **Pleasure:** The user feels a dopamine rush from seeing themselves looking incredible.
5. **The Hook:** The user sees a "Next: Find three more looks for this week."

This is not a manipulative loop. It is a hedonic loop. The user derives real, sustainable pleasure from the product.

### Generosity
If a user opens the app, they should never leave empty-handed. Even if they have no new suggestions, the AI says: "Good morning, Sarah. You already look amazing today. Here are three things to keep in mind for your outfit." 

It never feels like a content-chasing algorithm. It feels like a caring friend.

---

# APPENDIX: THE FORBIDDEN LIST

The following are permanently banned from FITORA. They are signs of a generic, cheap, or non-premium product. If any of these appear in a PR, the PR is rejected immediately.

### Visual
- [ ] `#f3f4f6` card backgrounds
- [ ] 1px solid `#e5e7eb` borders around everything
- [ ] Generic `box-shadow: 0 1px 3px rgba(0,0,0,0.1)` on cards
- [ ] System default `sans-serif` font without an explicit design choice
- [ ] Rounded corners on everything (`border-radius: 9999px` on buttons, cards, AND images)
- [ ] Flat, dead-looking UI (no "darkening" on hover, no "lift" on active)
- [ ] Stock photography of people smiling in a meeting

### UX
- [ ] Sidebars with 12 icons
- [ ] Dashboards with 6 KPI cards in a row
- [ ] "Welcome back, User" messages
- [ ] Banner ads for upgrades, promos, or new features
- [ ] Chat widgets in the corner
- [ ] Pop-up modals for anything other than a destructive action
- [ ] "Buy Now" in aggressive red
- [ ] Inline upsells inside functional pages (e.g., "Upgrade to Style Premium" in the middle of a chat)
- [ ] Generic loading spinners
- [ ] Skeleton screens that look like broken layout
- [ ] Press and hold to reveal actions (bad mobile UX)
- [ ] Hamburger menus on desktop
- [ ] Infinite scroll

### Copy
- [ ] "Click here"
- [ ] "Learn more" without context
- [ ] "Buy now" (use "Add to Wardrobe" or "Get This Look")
- [ ] "Submit" (use the action, e.g., "Find My Style")
- [ ] Generic error messages (e.g., "Something went wrong")

---

# CONSISTENCY ENFORCEMENT CHECKLIST

Before any feature is shipped, it must pass this checklist. If any item fails, the feature is not shipped.

- [ ] All spacing is on the 4px grid.
- [ ] All borders are `.5px` or `1px` with specific `rgba` colors, never generic greys.
- [ ] All text uses `Inter` or `Playfair Display` with approved weights and sizes.
- [ ] All buttons have a hover, active, and disabled state that does not shift layout.
- [ ] All icons use the Lucide set and are the correct size.
- [ ] The layout respects the `space-4` (16px) and `space-6` (24px) rules for internal and external spacing.
- [ ] All motion uses the approved timing tokens.
- [ ] All AI interactions explain their reasoning.
- [ ] The page feels like FITORA, not a generic SaaS.
- [ ] The user feels confident, not confused.
- [ ] The feature is beautiful.
