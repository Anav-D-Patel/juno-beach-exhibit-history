# Juno Beach Museum Exhibit Design Brainstorm

## Design Approach: Immersive Historical Archive

The website will function as a **living museum** that transports visitors into the historical moment of D-Day through carefully curated primary sources. Rather than a traditional slideshow, this will be an **archival experience** where each slide reveals layers of history—visual, textual, and emotional.

### Design Philosophy

**Core Principle:** *Authenticity through Restraint*

The design will honor the gravity of the subject matter by creating a sophisticated, document-like interface that emphasizes primary sources rather than decorative elements. The aesthetic draws from archival design—think museum plaques, historical document presentation, and exhibition curation.

### Design Movement
**Historical Modernism with Archival Sensibility** — A blend of mid-century museum design and contemporary web accessibility, where typography and whitespace carry the narrative weight.

### Core Principles

1. **Reverence for Primary Sources:** Each primary source (photo, letter, document) is presented as a museum artifact—elevated, contextualized, and never overshadowed by UI chrome.

2. **Chronological Clarity:** The 20 slides follow the arc of D-Day from pre-dawn to consolidation, creating a narrative journey rather than isolated facts.

3. **Layered Information:** Each slide contains a primary source, contextual analysis, and interpretive text—allowing viewers to engage at multiple depths.

4. **Emotional Authenticity:** Subtle use of period-appropriate color palettes and typography that evoke 1940s documentation without becoming kitschy.

### Color Philosophy

**Palette:**
- **Background:** Cream/Off-white (`#F8F6F1`) — evokes aged paper and museum walls
- **Primary Text:** Deep charcoal (`#1A1A1A`) — high contrast, readable
- **Accent (Military Blue):** `#1B3A6B` — Canadian military heritage
- **Secondary (Sand):** `#C9B8A8` — Juno Beach sand, subtle warmth
- **Highlight (Gold):** `#D4A574` — memorial/remembrance tone

**Reasoning:** The palette avoids bright, modern colors. Instead, it grounds the experience in historical authenticity while maintaining accessibility. The cream background reduces eye strain during long reading sessions, and the military blue anchors the Canadian identity.

### Layout Paradigm

**Asymmetric Archive Grid**

Rather than centered, symmetric layouts, the design uses an **offset grid** where:
- Primary sources occupy the dominant visual space (60-70% width)
- Analysis and context sit alongside or below in a narrower column
- Navigation is subtle—a timeline indicator on the left edge shows progress through the 20 slides
- Each slide has breathing room; no cramped information density

This creates a **museum placard aesthetic** where the artifact is the hero, and supporting text contextualizes it.

### Signature Elements

1. **Archival Card Frame:** Each primary source is presented in a subtle card with a thin border and soft shadow, mimicking museum glass or archival storage.

2. **Timeline Spine:** A vertical timeline runs along the left edge, showing the progression from pre-dawn (Slide 1) to consolidation (Slide 20). The current slide is highlighted in military blue.

3. **Metadata Callouts:** Source citations, dates, and photographer credits appear as small, elegant callouts—similar to museum labels. Font size is smaller but still readable, emphasizing authenticity.

### Interaction Philosophy

**Respectful, Purposeful Motion**

- **Slide Transitions:** Smooth fade (250ms) rather than flashy animations. The focus is on the content, not the transition.
- **Hover States:** Subtle underline on clickable elements; no aggressive color changes.
- **Primary Source Interactions:** Clicking a photo or document reveals a modal with a larger view and full citation. This mimics opening a museum catalog or archival box.
- **Navigation:** Large, clear "Previous / Next" buttons at the bottom. A progress indicator shows "Slide X of 20."

### Animation Guidelines

- **Entrance:** Slides fade in over 300ms with a slight upward motion (transform: translateY(8px) → translateY(0)). This is subtle and respectful.
- **Hover:** Text links gain a thin underline (border-bottom) with a 150ms ease-out transition. No color flash.
- **Modal:** When a primary source is enlarged, it scales up from its original position with a 250ms ease-out. The background dims with a semi-transparent overlay.
- **Timeline Progress:** As the user scrolls through slides, the timeline indicator smoothly moves down the spine, creating a sense of progression through time.
- **Respect for Motion Preferences:** All animations are gated behind `@media (prefers-reduced-motion: no-preference)`.

### Typography System

**Font Pairing: Serif + Sans-Serif**

- **Display/Headings:** *Crimson Text* (serif, elegant, historical) — used for slide titles and section headers. Weight: 400 (regular) for subtlety, 600 (semibold) for emphasis.
- **Body Text:** *Inter* (sans-serif, modern, readable) — used for analysis, context, and metadata. Weight: 400 (regular) for body, 500 (medium) for emphasis.
- **Accent/Callouts:** *IBM Plex Mono* (monospace) — used sparingly for dates, archive references, and citations. Adds authenticity and technical precision.

**Hierarchy:**
- H1 (Slide Title): Crimson Text, 2.5rem, 600 weight
- H2 (Section): Crimson Text, 1.75rem, 400 weight
- Body: Inter, 1rem, 400 weight, line-height 1.6
- Metadata/Citations: IBM Plex Mono, 0.875rem, 400 weight

**Reasoning:** The serif font (Crimson Text) evokes historical documents and museum plaques, while Inter ensures modern readability. The monospace font adds a layer of authenticity—it mimics typewritten archival labels.

### Visual Aesthetic

- **Imagery:** Black-and-white primary source photos are presented without filters or overlays. Color photos (if any) are presented as-is, with historical accuracy prioritized.
- **Backgrounds:** Subtle, almost imperceptible texture (a faint paper grain) on the cream background to add depth without distraction.
- **Borders & Dividers:** Thin, subtle lines (1px, light gray) separate sections. No heavy borders.
- **Whitespace:** Generous margins and padding. The design breathes—no cramped layouts.

### Accessibility & Responsiveness

- **Mobile:** The asymmetric layout adapts to a single-column layout on mobile. The timeline spine moves to a horizontal progress bar at the top.
- **Contrast:** All text meets WCAG AA standards (4.5:1 ratio for body text).
- **Focus States:** Clear, visible focus rings (2px, military blue) for keyboard navigation.
- **Alt Text:** Every primary source image has descriptive alt text for screen readers.

---

## Selected Design Approach

**I am proceeding with the "Immersive Historical Archive" design.** This approach honors the gravity of the subject matter while creating a sophisticated, accessible experience that prioritizes primary sources and historical authenticity. The design will feel like a curated museum exhibition, not a generic slideshow.

**Key Decisions:**
- Cream/off-white background with military blue accents
- Asymmetric layout with dominant primary source space
- Serif + sans-serif typography pairing
- Subtle animations and respectful interactions
- Timeline spine for navigation and progress
- Archival card frames for each primary source
