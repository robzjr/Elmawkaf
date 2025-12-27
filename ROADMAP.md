# Al-Mawkef - Frontend Development Roadmap

## Phase 1: Environment & "The Garage" Setup
**Goal:** Initialize a robust Next.js environment capable of handling high-fidelity "dirty" aesthetics.
- [ ] **Project scaffolding:** Initialize Next.js 14+ (App Router), TypeScript, TailwindCSS.
- [ ] **Asset Pipeline:** Configure loader for heavy textures (grit, rust, oil stains) and custom fonts.
- [ ] **Linting & Code Quality:** Eslint + Prettier configuration to ensure code doesn't get "dirty" like the UI.
- [ ] **Dev Journal Verification:** Ensure the journal workflow is active.

## Phase 2: Design System - "Cairo Noir"
**Goal:** Define the visual language. It's not just colors; it's textures and lighting.
- [ ] **Color Palette:** Define CSS variables for:
    - *Rust Orange* (Primary Action)
    - *Asphalt Black* (Background/Surface)
    - *Neon Cyan/Green* (HUD/Digital elements)
    - *Oil Spill Purple* (Accents)
- [ ] **Typography:** Integrate fonts that scream "Street signage" and "Digital Dashboard" (e.g., 'Teko', 'Rajdhani', or distressed custom fonts).
- [ ] **Texture Layering:** Create utility classes for overlaying noise, scratches, and vignette effects globally.
- [ ] **Micro-animations:** Setup Tailwind config for flickering neons and shaking elements (engine vibration).

## Phase 3: The Dashboard (Core Layout)
**Goal:** The user isn't looking at a web page; they are sitting in the driver's seat.
- [ ] **Viewport Frame:** Build the static windshield/dashboard frame overlay.
- [ ] **The Steering Wheel (Nav):** A visual anchor, possibly serving as the main menu or status indicator.
- [ ] **The Rearview Mirror:** Dedicated area for notifications or game history logging.
- [ ] **Cassette Player:** Placeholder UI for sound controls.

## Phase 4: Gameplay Components
**Goal:** Build the interactive elements (Cards) that feel physical and used.
- [ ] **Card Archetype:** Create `CardComponent.tsx`.
    - styles: Worn edges, coffee stains, bold text.
    - states: Hover (lift), Active (slam), Disabled (greayed out).
- [ ] **The Hand (Fan):** Implement a layout mechanics to hold cards in a fanned arc at the bottom.
- [ ] **Opponent Slots:** Visual placeholders for the other 3 microbuses (Avatars + Card/Money counts).
- [ ] **The Fare "Money" Piles:** Draggable/Interactive currency representation.

## Phase 5: Interaction & Game Loop Simulation
**Goal:** Connect the pieces to feel like a game.
- [ ] **Drag & Drop System:** Implement basic Dnd (using `dnd-kit` or `framer-motion`) to play cards.
- [ ] **Turn Indication:** Visual cues (flashing headlights) to show whose turn it is.
- [ ] **Mock Game State:** Create a chaotic mock state (Start of game, Attack received) to verify UI resilience.

## Phase 6: Final Polish - "The Station"
**Goal:** Visual consistency and "WOW" factor.
- [ ] **Lighting Pass:** CSS shadows and blending modes to sell the depth.
- [ ] **Responsive Check:** Ensure the dashboard adapts to mobile (Vertical layout vs Horizontal).
- [ ] **Smoke & Mirrors:** Particle effects (optional CSS/Canvas smoke from cigarettes or exhaust).
