---
name: Sorting Algorithm Visualizer
description: A dark algorithm console for presenting Python sorting logic through React animation.
colors:
  page: "#090d14"
  page-strong: "#101722"
  surface: "#141c29"
  surface-soft: "#192233"
  surface-raised: "#1f2a3b"
  canvas: "#070a10"
  divider: "#2b3a50"
  divider-strong: "#3d516d"
  text-primary: "#eef4fb"
  text-muted: "#91a0b5"
  accent-mint: "#2dd4bf"
  accent-deep: "#14b8a6"
  compare-pink: "#fb4d8d"
  swap-amber: "#f59e0b"
  pivot-purple: "#a78bfa"
  sorted-green: "#22c55e"
  minimum-lime: "#a3e635"
  current-ice: "#67e8f9"
typography:
  display:
    fontFamily: "Inter, ui-sans-serif, system-ui, -apple-system, BlinkMacSystemFont, Segoe UI, sans-serif"
    fontSize: "2.7rem"
    fontWeight: 800
    lineHeight: 1
    letterSpacing: "0"
  title:
    fontFamily: "Inter, ui-sans-serif, system-ui, -apple-system, BlinkMacSystemFont, Segoe UI, sans-serif"
    fontSize: "1rem"
    fontWeight: 800
    lineHeight: 1.2
    letterSpacing: "0"
  body:
    fontFamily: "Inter, ui-sans-serif, system-ui, -apple-system, BlinkMacSystemFont, Segoe UI, sans-serif"
    fontSize: "1rem"
    fontWeight: 400
    lineHeight: 1.62
    letterSpacing: "0"
  label:
    fontFamily: "Inter, ui-sans-serif, system-ui, -apple-system, BlinkMacSystemFont, Segoe UI, sans-serif"
    fontSize: "0.76rem"
    fontWeight: 800
    lineHeight: 1.2
    letterSpacing: "0"
rounded:
  sm: "5px"
  md: "8px"
  pill: "999px"
spacing:
  xs: "8px"
  sm: "10px"
  md: "16px"
  lg: "18px"
  xl: "24px"
components:
  button-default:
    backgroundColor: "{colors.surface-soft}"
    textColor: "{colors.text-primary}"
    rounded: "{rounded.md}"
    padding: "0.75rem 0.95rem"
    height: "44px"
  button-primary:
    backgroundColor: "{colors.accent-mint}"
    textColor: "#062b27"
    rounded: "{rounded.md}"
    padding: "0.75rem 0.95rem"
    height: "44px"
  panel:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.text-primary}"
    rounded: "{rounded.md}"
    padding: "18px"
  input-select:
    backgroundColor: "#0f1621"
    textColor: "{colors.text-primary}"
    rounded: "{rounded.md}"
    padding: "0.72rem 0.85rem"
    height: "44px"
  status-pill:
    backgroundColor: "#122a2a"
    textColor: "{colors.accent-mint}"
    rounded: "{rounded.pill}"
    padding: "0.7rem 1rem"
  step-panel:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.text-primary}"
    rounded: "{rounded.md}"
    padding: "16px"
---

# Design System: Sorting Algorithm Visualizer

## 1. Overview

**Creative North Star: "Algorithm Console"**

This interface should feel like a serious dark-mode console for presenting algorithm behavior. The structure is still familiar product UI: a control rail, a central visualization workspace, stats beside the animation, and a right information rail.

The product personality remains visual, modern, and simple. The dark theme should feel focused and academic, not cyberpunk. The visualization carries the visual energy; the surrounding UI stays matte, readable, and controlled.

The system explicitly rejects anything from PRODUCT.md that feels like "a toy app, a basic tutorial page, or an overly neon demo."

**Key Characteristics:**
- Matte dark surfaces with a restrained mint accent.
- Stats placed directly above the visualization to make the run state obvious.
- A step explanation panel translates backend events into presentation-friendly language.
- Comparison mode uses paired lanes so two algorithms can be evaluated on the same array.
- Timers show elapsed playback time for each active algorithm lane.
- Right rail combines algorithm explanation and legend.
- Strong semantic colors reserved for sorting states.
- Crisp 8px product components with visible borders and focus states.

## 2. Colors

The palette is a restrained dark console palette. Mint is the product accent; vivid colors are reserved for sorting state feedback.

### Primary
- **Accent Mint**: Primary action, focus, ready status, and stat icons.
- **Accent Deep**: Supporting mint tone for hover and secondary emphasis.

### Secondary
- **Compare Pink**: Comparison state for bars.
- **Swap Amber**: Swap state and active sorting status.
- **Pivot Purple**: Quick sort pivot marker.

### Tertiary
- **Sorted Green**: Confirmed sorted bars and completion state.
- **Minimum Lime**: Selection sort minimum marker.
- **Current Ice**: Overwrite and current-value marker.

### Neutral
- **Page**: Main dark background.
- **Page Strong**: Secondary background depth.
- **Surface**: Panels and rails.
- **Surface Soft**: Buttons and low-emphasis controls.
- **Surface Raised**: Hovered controls and emphasis cells.
- **Canvas**: Central visualization stage.
- **Divider**: Standard borders.
- **Text Primary**: Main text.
- **Text Muted**: Secondary descriptions and labels.

### Named Rules

**The Matte Console Rule.** Use dark surfaces, borders, and soft shadows. Do not bring back decorative blur or glass panels.

**The State Color Rule.** Pink, amber, purple, green, lime, and ice are semantic bar states. Do not use them as decorative panel colors.

## 3. Typography

**Display Font:** Inter with system sans fallbacks  
**Body Font:** Inter with system sans fallbacks  
**Label/Mono Font:** No separate mono family is used.

**Character:** Typography is compact, direct, and product-native. It should support a professor or TA quickly scanning the project.

### Hierarchy
- **Display** (800, 2.7rem, 1): Used for the page title on desktop.
- **Headline** (800, 1.08rem, 1.15): Used for stat values.
- **Title** (800, 1rem, 1.2): Used for panel titles and section headings.
- **Body** (400, 1rem, 1.62): Used for descriptions, subtitles, and status text.
- **Label** (800, 0.76rem, uppercase where useful): Used for stat labels, control labels, and compact metadata.

### Named Rules

**The Dense Review Rule.** Keep text readable and compact. Avoid oversized marketing typography inside the tool surface.

## 4. Elevation

This system uses matte dark elevation. Depth comes from tonal contrast, one-pixel borders, and low shadows. The visualization canvas is the deepest surface.

### Shadow Vocabulary
- **Panel Shadow** (`0 12px 32px rgba(0, 0, 0, 0.24)`): Panels, stat cards, and status rows.
- **Canvas Shadow** (`0 24px 64px rgba(0, 0, 0, 0.36)`): Central visualization area.
- **Mint Lift** (`0 16px 34px rgba(45, 212, 191, 0.24)`): Primary action only.
- **Bar State Glow** (`0 0 20px` to `0 0 24px` with the active state color): Used only on animated bars.

### Named Rules

**The Glow Budget Rule.** Glow belongs to bars and the primary action. Panels do not glow.

## 5. Components

### Buttons

Buttons are compact and tool-like.

- **Shape:** Gently squared controls with consistent corners (8px).
- **Primary:** Solid mint, dark text, 44px minimum height, compact padding.
- **Hover / Focus:** Lift by 1px, strengthen the border, and show a visible mint focus ring.
- **Secondary:** Dark raised surface with pale border.
- **Toggle Controls:** Comparison Mode uses a compact dark toggle. It should explain its impact in one short helper line.

### Chips

Status pills are compact readouts.

- **Style:** Pill radius (999px), dark tinted background, thin border, and color tied to state.
- **State:** Ready uses mint, sorting uses amber, complete uses green, backend error uses pink.

### Cards / Containers

Panels are dark rail surfaces.

- **Corner Style:** Gently squared panels (8px).
- **Background:** Standard panels use Surface. Buttons and low-emphasis controls use Surface Soft.
- **Shadow Strategy:** Use Panel Shadow from the Elevation section.
- **Border:** One-pixel Divider border.
- **Internal Padding:** Panels use 18px. Visualization uses 16px on desktop and 12px on mobile.

### Inputs / Fields

Inputs should feel native to the console.

- **Style:** Dark fields, 8px radius, full-width selects, and mint range accents.
- **Focus:** Use a visible mint outline. Never remove focus visibility.
- **Error / Disabled:** Disabled states reduce opacity and remove shadow.

### Navigation

There is no persistent navigation. The app is a single-screen product layout with a header, left controls, central visualization, stats, status, and a right information rail.

### Step Explanation

The step explanation panel sits below the visualization status row. It should describe the current backend event in plain language, show the active playback mode, and display the current step count. Keep the copy factual and compact.

### Comparison Mode

Comparison mode displays two matched lanes using the same starting array. Each lane owns its own stats, visualization, and step explanation. The mode should make differences in comparisons, swaps, and step counts visible without making the controls more complex.

### Timer Stats

Timers show elapsed visualization playback time, not raw backend execution time. In comparison mode, each lane shows its own timer so algorithms with different step counts can finish independently.

### Signature Component

The bar visualization is the signature component. Normal bars use ice, comparisons use pink, swaps use amber, overwrites use ice, pivots use purple, minimum markers use lime, current markers use pale blue, and sorted bars use green. Bar colors are semantic and must match backend step types.

## 6. Do's and Don'ts

### Do:
- **Do** keep the sorting bars and stats as the clearest visual elements on the screen.
- **Do** use 8px corners for cards, panels, buttons, inputs, and stat cards.
- **Do** keep mint focused on primary actions, focus rings, status, and stat icons.
- **Do** preserve clear professor-review affordances: readable labels, obvious controls, visible stats, and direct status text.
- **Do** keep animation smooth and short, using transitions around 150ms to 250ms for state changes.
- **Do** label the timer as playback elapsed time when explaining the project.

### Don't:
- **Don't** make it look like an "overly neon" demo. Vivid color is allowed only as semantic state feedback.
- **Don't** make it look like a "toy app." Avoid playful typography, cartoon styling, or novelty interactions.
- **Don't** make it look "basic." Avoid bare unstyled controls, default browser layout, and tutorial-page spacing.
- **Don't** use colored side-stripe borders, gradient text, or identical decorative card grids.
- **Don't** reintroduce decorative glassmorphism. The dark mode should be matte and controlled.
