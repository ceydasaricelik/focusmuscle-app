# Design System Document: Organic Optimism

## 1. Overview & Creative North Star
**The Creative North Star: "The Living Journal"**

This design system rejects the clinical, rigid nature of traditional productivity tools. Instead of a "dashboard," we are building a "Living Journal." The aesthetic is rooted in **Organic Editorialism**—a high-end blend of soft, bulbous shapes and sophisticated white space typically found in premium print magazines.

To break the "template" look, we prioritize **intentional asymmetry** and **tonal depth**. Elements should feel like they are floating in a state of calm suspension. We achieve this by avoiding hard grids and instead using overlapping "pebble" shapes, variable padding, and a typography scale that treats words as visual anchors rather than just data points.

---

## 2. Colors & Surface Philosophy
The palette is a sophisticated curation of pastel tones, designed to reduce cognitive load and evoke a sense of "soft productivity."

### The "No-Line" Rule
**Strict Mandate:** Designers are prohibited from using 1px solid borders to section content. Boundaries must be defined exclusively through background color shifts. For example, a `surface-container-low` card sitting on a `surface` background creates a natural, soft edge that feels premium and integrated.

### Surface Hierarchy & Nesting
Treat the UI as a series of physical layers—like stacked sheets of fine, heavy-stock paper.
*   **Base:** `surface` (#fafaf5)
*   **Deepest Inset:** `surface-container-low` (#f3f4ee) for secondary background areas.
*   **Raised Elements:** `surface-container-highest` (#e0e4dc) for primary interactive containers.

### The "Glass & Gradient" Rule
To add "soul" to the digital interface, primary actions and hero moments should utilize subtle linear gradients (e.g., `primary` transitioning to `primary-container`). For floating overlays, use **Glassmorphism**: apply a semi-transparent `surface` color with a `20px` backdrop-blur to allow underlying "muscle" colors (mint/coral) to bleed through softly.

---

### 3. Typography
We utilize **Plus Jakarta Sans** for its friendly, modern, and open-counter architecture. It bridges the gap between "bubbly" and "professional."

*   **Display (lg/md/sm):** Used for "Gains" milestones and daily focus headers. These should be set with a tight letter-spacing (-0.02em) to feel like a cohesive graphic unit.
*   **Headline (lg/md/sm):** The primary navigational anchor. Use `headline-lg` (2rem) for page titles to create a bold, editorial entry point.
*   **Body (lg/md/sm):** Designed for maximum breathability. Use `body-lg` (1rem) for most task descriptions to ensure the app feels "easy" to read.
*   **Label (md/sm):** Reserved for micro-data (e.g., "Time Remaining"). These should always be in uppercase with +0.05em letter-spacing to maintain a sophisticated editorial "tag" look.

---

## 4. Elevation & Depth
In this design system, elevation is a product of light and shadow, not lines.

*   **The Layering Principle:** Depth is achieved by "stacking" surface tiers. Place a `surface-container-lowest` card on a `surface-container-low` section to create a soft, natural lift.
*   **Ambient Shadows:** When a "floating" effect is required (e.g., a FAB or active modal), use extra-diffused shadows.
    *   *Spec:* `Y: 8px, Blur: 24px, Color: rgba(47, 52, 46, 0.06)`.
*   **The "Ghost Border" Fallback:** If a border is required for accessibility, use the `outline-variant` token at **15% opacity**. Never use 100% opaque borders.
*   **Curvature:** Every container must follow the **Roundedness Scale**. Use `xl` (3rem) for main containers and `full` (9999px) for buttons and tags to maintain the "bubbly" organic feel.

---

## 5. Components

### Buttons
*   **Primary:** Pill-shaped (`full`). Uses `primary` background with `on-primary` text. Apply a subtle top-down gradient for a "pressed-glass" look.
*   **Secondary:** `secondary-container` background with `on-secondary-container` text. No border.
*   **Tertiary:** Transparent background, `primary` text. For low-emphasis actions like "Cancel."

### Input Fields
*   **Style:** Large, bulbous containers using `surface-container-highest`.
*   **States:** On focus, the background shifts to `surface-container-lowest` and the `outline` appears at 20% opacity.
*   **Validation:** Error states use `error-container` (#fa746f) background—never a red line.

### Cards & Progress
*   **Rule:** Forbid divider lines. Use vertical white space from the **Spacing Scale** (e.g., `spacing-6` or `2rem`) to separate content blocks.
*   **The "Focus Bar":** Progress bars should use the `primary-fixed` (mint) for the track and `primary` for the progress, with `full` rounding.

### Gamified "Muscle" Chips
*   **Gains:** `primary-container` background with `on-primary-container` text. Use for positive productivity streaks.
*   **Spend:** `secondary-container` (pale coral) for "muscle" expenditure or rest periods.

---

## 6. Do’s and Don’ts

### Do:
*   **Do** use asymmetrical layouts. A header can be left-aligned while a primary stat card is slightly offset to the right.
*   **Do** use `display-lg` typography for single-digit numbers to make progress feel monumental.
*   **Do** embrace "Wasted Space." High-end editorial design requires room for the eyes to rest.

### Don't:
*   **Don't** use a 1px divider to separate list items. Use a 12px (`spacing-3.5`) gap and a subtle background shift instead.
*   **Don't** use pure black (#000000). Always use `on-surface` (#2f342e) to maintain the soft, organic tone.
*   **Don't** use sharp corners. If an element has a radius smaller than `lg` (2rem), it better be a micro-component like a checkbox.

---

## 7. Token Reference Summaries

**Key Spacing Units:**
*   **Micro:** `spacing-1` (0.35rem)
*   **Standard Gutters:** `spacing-4` (1.4rem)
*   **Editorial Breathing Room:** `spacing-10` (3.5rem)

**Corner Radius Scale:**
*   **Cards:** `xl` (3rem)
*   **Buttons/Chips:** `full` (9999px)
*   **Inputs:** `md` (1.5rem)