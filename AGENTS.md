# AI Agent Instructions: Landor Website Clone

## 1. Project Overview
**Objective:** Build a high-fidelity, interactive clone of the Landor.com homepage. 
**Key Features:** Stark minimalist aesthetics, massive typography, seamless smooth scrolling, and multi-speed staggered parallax image containers.

---

## 2. Tech Stack & Dependencies
Ensure the project is initialized and maintained using the following technologies:
*   **Core:** Vite, React (Functional Components + Hooks)
*   **Styling:** Tailwind CSS
*   **Scroll Management:** `@studio-freight/lenis` (Mandatory for smooth scroll physics)
*   **Animations:** `framer-motion` (Mandatory for scroll-linked parallax and reveal effects)
*   **Routing:** `react-router-dom` (If expanding beyond single page, otherwise optional)
*   **Icons:** `lucide-react`

**Installation Command:**
```bash
npm create vite@latest landor-clone -- --template react
npm install tailwindcss @tailwindcss/vite framer-motion @studio-freight/lenis lucide-react
```

---

## 3. AI Coding Directives & Rules
When executing code generation or refactoring for this project, the AI must adhere strictly to these rules:

### A. Architectural Rules
1.  **Component Modularity:** Break down the UI into small, reusable components (e.g., `SmoothScroll.jsx`, `ParallaxImage.jsx`, `HeroSection.jsx`, `WorkGrid.jsx`).
2.  **No Native Scroll:** Do not rely on standard browser scrolling for the main body. The entire app must be wrapped in the Lenis `SmoothScroll` component.
3.  **Performance:** Memoize heavy components if necessary. Ensure Framer Motion uses hardware-accelerated properties (transform, opacity).

### B. Styling & UI Rules (Tailwind)
1.  **Typography:** Use a geometric sans-serif (e.g., Inter, Helvetica Now). Headers should be massive (`text-7xl` to `text-9xl`), uppercase, tightly kerned (`tracking-tighter`), and bold (`font-black`).
2.  **Color Palette:** Strictly adhere to a high-contrast theme. 
    *   Backgrounds: Deep Black (`#000000`) or Off-Black (`#0a0a0a`).
    *   Foreground/Text: Stark White (`#ffffff`).
    *   Accents: Deep Ultramarine (`#0027D7`).
3.  **Layout:** Utilize full-bleed sections. Portfolio grids should intentionally lack perfect alignment to create an organic, staggered feel. No rounded corners (`rounded-none`) on images to maintain brutalist elegance.

### C. Animation Rules (Framer Motion)
1.  **Parallax:** Use `useScroll` and `useTransform` to map the scroll position to the `y` translation of image containers.
2.  **Multi-speed:** Different columns in the grid must move at different speeds. Apply a multiplier prop to the Parallax component.
3.  **Hover States:** All interactive images must have a slow, dramatic scale-up effect on hover (e.g., `transition-transform duration-700 hover:scale-105`).

---

## 4. Recommended Folder Structure
```text
src/
├── assets/            # Static assets, fonts, global CSS
├── components/        
│   ├── layout/        # Navbar, Footer, SmoothScroll wrapper
│   ├── ui/            # Buttons, Custom Cursors
│   └── animation/     # FloatingContainer, RevealText
├── sections/          # Hero, PortfolioGrid, About, Contact
├── hooks/             # Custom hooks (e.g., useWindowSize)
├── utils/             # Helper functions
├── App.jsx            # Main assembly
└── main.jsx           # Entry point
```

---

## 5. Step-by-Step Implementation Plan

### Phase 1: Environment & Base Setup
- Initialize Vite + React project.
- Configure Tailwind CSS.
- Set up global CSS (`index.css`) with custom fonts, deep black background, white text, and hide default scrollbars.

### Phase 2: Smooth Scrolling Infrastructure
- Create `SmoothScroll.jsx` using `@studio-freight/lenis`.
- Wrap the `<App />` component inside `main.jsx` with the smooth scroll context.
- Verify that scrolling feels buttery and native scrollbars are bypassed.

### Phase 3: The Hero Section
- Build `HeroSection.jsx` with full viewport height (`h-screen`).
- Implement massive typography for the headline ("BRANDS DESIGNED TO TRANSFORM").
- Add subtle entrance animations (fade up / stagger text reveal) on mount using Framer Motion.

### Phase 4: The Parallax Portfolio Grid (Core Feature)
- Create `FloatingContainer.jsx` that accepts a `speed` or `multiplier` prop.
- Inside `FloatingContainer`, use Framer Motion's `useScroll` (tracking the element's intersection with the viewport) and `useTransform` to output a dynamic `y` value.
- Build `PortfolioGrid.jsx` utilizing CSS Grid or Flexbox to create two unequal columns (e.g., `w-5/12` and `w-7/12`).
- Stagger `FloatingContainer` instances with different speed multipliers to achieve the Landor effect.

### Phase 5: Polish & Interactions
- Add image hover states (slow zoom).
- Build the persistent Header/Nav bar that changes background opacity on scroll.
- Ensure fully responsive behavior (disable extreme parallax on mobile devices to save performance and UX).
