# Design System Documentation: The Academic Authority

## 1. Overview & Creative North Star
### Creative North Star: "The Architectural Scholar"
This design system moves away from the "template" look of traditional ed-tech platforms to embrace an editorial, high-end academic experience. We are not just building an interface; we are building a digital institution. 

The "Architectural Scholar" ethos balances the rigid discipline of IIT preparation with the fluid support of a mentorship program. We achieve this through **Asymmetric Precision**: using a strict grid but breaking it with overlapping imagery and "floating" content blocks. By leaning into white space as a functional element rather than a void, we convey a sense of calm focus—essential for high-stakes academic environments.

---

## 2. Colors
Our palette is rooted in the heritage of 'Oxford Blue' but modernized for digital-first clarity.

### The Palette
- **Primary Focus:** `primary` (#002a58) and `primary_container` (#004080) represent the core of our authority.
- **The Golden Accent:** `secondary` (#7b5800) and its variants provide the "seal of excellence." Use these sparingly for achievement badges, high-level CTAs, or "success" states.
- **Atmospheric Tones:** `tertiary` (#002c54) offers a cooler, deeper alternative to the primary blue for deep-tier navigation or footer surfaces.

### The "No-Line" Rule
**Explicit Instruction:** Designers are prohibited from using 1px solid borders to section content. Visual boundaries must be defined solely through background color shifts.
*   *Example:* A `surface_container_low` section sitting against a `background` (white) defines the area without the visual "noise" of a line.

### Surface Hierarchy & Nesting
Treat the UI as physical layers. 
1.  **Base:** `surface` (#f9f9ff) - The canvas.
2.  **Level 1:** `surface_container_low` (#f3f3f9) - Use for large background sections (e.g., a "Testimonials" strip).
3.  **Level 2:** `surface_container_highest` (#e2e2e8) - Use for interactive cards or secondary navigation.
4.  **Level 3:** `surface_container_lowest` (#ffffff) - Use for high-priority input fields or primary content cards to make them "pop" against darker containers.

### The "Glass & Gradient" Rule
To prevent the design from feeling "flat," use **Glassmorphism** for floating headers or modal overlays. 
*   **Token Application:** Use `surface_container` with 80% opacity and a 20px `backdrop-blur`.
*   **Signature Textures:** Apply a subtle linear gradient from `primary` to `primary_container` (at a 135-degree angle) for Hero CTAs to add "soul" and depth.

---

## 3. Typography
The system utilizes a dual-sans serif approach to separate **Instructional Content** from **Brand Authority**.

*   **Display & Headline (Manrope):** Our "Voice of Authority." Manrope’s geometric yet warm proportions feel modern and established. 
    *   *Scale:* `display-lg` (3.5rem) should be used for hero statements with tight letter-spacing (-0.02em).
*   **Title, Body, & Label (Inter):** Our "Voice of Clarity." Inter is engineered for screen readability. 
    *   *Scale:* `body-lg` (1rem) for course descriptions; `label-md` (0.75rem) for metadata and micro-copy.

**Editorial Hierarchy:** Use high contrast in scale. A `display-md` headline paired with a `body-sm` caption creates an "Editorial" feel that signifies high-end curation.

---

## 4. Elevation & Depth
We define hierarchy through **Tonal Layering** rather than traditional structural lines or heavy shadows.

### The Layering Principle
Depth is achieved by "stacking" surface tokens.
*   **Action:** Place a `surface_container_lowest` (Pure White) card on a `surface_container_low` (Pale Blue-Grey) background. This creates a soft, natural lift that mimics fine paper on a desk.

### Ambient Shadows
When a card must "float" (e.g., a hovered course card), use an **Ambient Shadow**:
*   **X: 0, Y: 12, Blur: 32, Spread: -4**
*   **Color:** `on_surface` at 6% opacity. Never use pure black or grey shadows; the shadow must be a tinted version of the surface it sits upon.

### The "Ghost Border" Fallback
If a border is required for accessibility in forms, use a **Ghost Border**:
*   **Token:** `outline_variant` at 20% opacity. 
*   **Rule:** 100% opaque, high-contrast borders are strictly forbidden.

---

## 5. Components

### Buttons: The "Solid Link"
*   **Primary:** `primary` background with `on_primary` text. Use `xl` (0.75rem) roundedness. No shadow.
*   **Secondary:** `surface_container_highest` background. Subtle, understated, and professional.
*   **Signature Interaction:** On hover, the button should shift from `primary` to `primary_container` with a 200ms ease-in-out transition.

### Cards: The "Container"
*   **Rules:** Forbid the use of divider lines inside cards. 
*   **Spacing:** Use a minimum of 2rem (32px) internal padding to ensure "Breathing Room."
*   **Separation:** Use vertical white space or a slight background shift (`surface_variant`) to separate the card header from the body.

### Course Progress Chips
*   Use `secondary_container` (#fdc34d) for "In Progress" states to provide a warm, encouraging accent against the cool blue environment.
*   Shape: `full` (9999px) pill shape for a friendly, supportive feel.

### Input Fields
*   Background: `surface_container_lowest`.
*   Border: `outline_variant` at 20% (Ghost Border).
*   Focus State: `primary` border at 1px (the only time a 1px line is permitted).

---

## 6. Do's and Don'ts

### Do
*   **DO** use intentional asymmetry. Align a headline to the left and a CTA to the right with 20% overlapping images to create a premium feel.
*   **DO** use "Super-Margins." Increase your standard margins by 1.5x to convey a luxury academic experience.
*   **DO** use `secondary_fixed` (Gold) for moments of student delight (badges, "Exam Passed" states).

### Don't
*   **DON'T** use black (#000000). Use `on_surface` (#1a1c20) for all text to maintain a softer, high-end look.
*   **DON'T** use dividers. If you feel the need to add a line, add 24px of whitespace instead.
*   **DON'T** use standard "Drop Shadows." Only use the Ambient Shadow formula specified in Section 4.