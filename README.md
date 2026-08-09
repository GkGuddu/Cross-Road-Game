# 🐔 Cross-Road 3D — Web Game

![Next.js](https://img.shields.io/badge/Next.js-14-black?style=for-the-badge&logo=next.js)
![React Three Fiber](https://img.shields.io/badge/React_Three_Fiber-8.16-blue?style=for-the-badge&logo=three.js)
![Three.js](https://img.shields.io/badge/Three.js-0.167-black?style=for-the-badge&logo=three.js)
![Framer Motion](https://img.shields.io/badge/Framer_Motion-11.3-purple?style=for-the-badge&logo=framer)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-3.4-38bdf8?style=for-the-badge&logo=tailwind-css)
![Zustand](https://img.shields.io/badge/Zustand-4.5-brown?style=for-the-badge)

A modern, responsive **3D endless-runner web game** built with **Next.js (App Router)**, **React Three Fiber**, **Three.js**, **Framer Motion**, and **Tailwind CSS**. Inspired by arcade classics, it features procedural infinite terrain generation, dynamic 3D voxel character selection, real-time collision detection, synthesized Web Audio sound FX, and glassmorphic UI overlays.

---

## ✨ Features

- **🎮 3D WebGL Rendering**: Built with **React Three Fiber** and **Three.js** featuring orthographic camera views, directional shadow mapping, and lerped hop animations.
- **🛣️ Infinite Procedural Terrain**: Procedural generation of grass/forest rows (randomized 3D trees) and high-speed multi-lane traffic (cars and trucks).
- **🐣 4 Playable 3D Voxel Characters**: Switch in real-time between **Chick** (🐣), **Ducky** (🐥), **Froggo** (🐸), and **Foxy** (🦊), each with distinct 3D voxel geometries.
- **💥 Real-Time Collision Detection**: Scoped `THREE.Box3` bounding-box intersection checks in the `useFrame` render loop.
- **🔊 Synthesized Web Audio Sound FX**: Zero-dependency procedural Web Audio API synthesizer for hopping, vehicle collisions, level scoring, and game over chimes.
- **📱 Responsive Touch & Keyboard Controls**: Full support for desktop keyboard navigation (`Arrow Keys` / `WASD`) plus interactive on-screen touch D-Pad controls for mobile.
- **🏆 High Score Persistence & Celebrations**: Local storage high-score tracking with interactive `canvas-confetti` celebrations on beating previous distance records.
- **🎨 Glassmorphic Retro Overlay**: Custom Tailwind CSS styling featuring glassmorphism cards, ambient background glows, and retro arcade scanline overlays.

---

## 🛠️ Technology Stack

| Layer | Technology | Description |
| :--- | :--- | :--- |
| **Framework** | **Next.js 14 (App Router)** | Client-side dynamic WebGL rendering, SEO metadata, page routing |
| **3D Graphics** | **Three.js & React Three Fiber** | Declarative WebGL canvas, lighting, shadow casting, voxel meshes |
| **Animation** | **Framer Motion** | Spring-animated UI overlays, landing screens, Game Over modals |
| **State Management** | **Zustand** | Global game state (`start` / `running` / `over`), player movement queue, map rows |
| **Styling** | **Tailwind CSS** | Responsive layouts, glassmorphism, retro scanlines, custom color tokens |
| **Audio Synthesizer** | **Web Audio API** | Procedural sound synthesis for zero external audio asset dependencies |
| **Celebrations** | **canvas-confetti** | High score celebration particle effects |

---

## 📁 Project Structure

```text
Cross Road Game/
├── src/
│   ├── app/
│   │   ├── globals.css        # Tailwind directives, glassmorphism & scanlines
│   │   ├── layout.jsx         # Root layout with Google Fonts & SEO metadata
│   │   ├── page.jsx           # Main application entry point
│   │   ├── icon.svg           # Custom SVG favicon icon
│   │   └── not-found.jsx      # Custom 404 route component
│   ├── components/
│   │   ├── game/
│   │   │   ├── GameCanvas.jsx # WebGL canvas wrapper with SSR fallback
│   │   │   ├── Scene.jsx      # Scene camera, ambient/directional lights
│   │   │   ├── Player.jsx     # 3D Voxel player meshes (Chick, Ducky, Froggo, Foxy)
│   │   │   ├── Map.jsx        # Terrain row renderer (Grass, Forest, Car & Truck lanes)
│   │   │   ├── Vehicles.jsx   # Animated 3D vehicle meshes & collision detection
│   │   │   └── Trees.jsx      # Procedural 3D tree obstacle meshes
│   │   └── ui/
│   │       ├── StartScreen.jsx# Landing menu & character selector
│   │       ├── HUD.jsx        # Live score, best score badge & touch D-Pad
│   │       └── GameOverModal.jsx # Game Over modal with score breakdown & confetti
│   ├── store/
│   │   ├── useGameStore.js    # Game status, score, character select & sound toggles
│   │   └── useMapStore.js     # Infinite procedural terrain generator
│   └── utils/
│       └── audio.js           # Web Audio API sound FX synthesizer
├── PORTFOLIO_RESUME.md        # Professional resume bullet points & showcase writeup
├── package.json               # Project dependencies and scripts
├── tailwind.config.js         # Tailwind CSS configuration
└── next.config.mjs            # Next.js configuration
```

---

## 🚀 Getting Started

### Prerequisites

- **Node.js**: `v18.18.0` or higher
- **npm**: `v9.0.0` or higher

### Installation

1. Clone the repository:
   ```bash
   git clone https://github.com/your-username/cross-road-3d-game.git
   cd cross-road-3d-game
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Run the development server:
   ```bash
   npm run dev
   ```

4. Open [http://localhost:3000](http://localhost:3000) in your browser.

---

## 📦 Production Build

To build the project for production deployment:

```bash
npm run build
npm run start
```

---

## 📄 Portfolio & Resume Resource

Check out [`PORTFOLIO_RESUME.md`](PORTFOLIO_RESUME.md) for pre-written **resume bullet points**, **STAR-method interview talking points**, and a comprehensive project showcase description suitable for portfolios and LinkedIn.

---

## 📜 License

Distributed under the **MIT License**. See `LICENSE` for more information.
