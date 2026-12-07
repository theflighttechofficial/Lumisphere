<div align="center">

# 💡 LumiSphere

**An immersive, interactive 3D WebGL developer portfolio — pull the chain to begin.**

[![Live Demo](https://img.shields.io/badge/Live%20Demo-lumisphere--nine.vercel.app-amber?style=for-the-badge&logo=vercel&logoColor=white)](https://lumisphere-nine.vercel.app)
[![GitHub](https://img.shields.io/badge/GitHub-theflighttechofficial-181717?style=for-the-badge&logo=github)](https://github.com/theflighttechofficial)
[![React](https://img.shields.io/badge/React-19-61DAFB?style=for-the-badge&logo=react&logoColor=black)](https://react.dev)
[![Three.js](https://img.shields.io/badge/Three.js-r185-black?style=for-the-badge&logo=threedotjs)](https://threejs.org)
[![Vite](https://img.shields.io/badge/Vite-8-646CFF?style=for-the-badge&logo=vite&logoColor=white)](https://vitejs.dev)
[![Vercel](https://img.shields.io/badge/Deployed-Vercel-black?style=for-the-badge&logo=vercel)](https://lumisphere-nine.vercel.app)

---

*A retro-futuristic halogen desk lamp powers a living developer portfolio. Flip the chain — the room comes alive.*

</div>

---

## ✨ What Is LumiSphere?

**LumiSphere** is a high-performance, interactive 3D web application and developer portfolio built by **S. Varun Vaibhav** (The Flight Tech Labs). Rather than a conventional webpage, it's a fully interactive environment: a retro-futuristic desk workspace rendered in WebGL, with every desk object clickable, a live atmospheric shader backdrop, synthesized audio with zero audio files, and an entire portfolio accessed through the act of turning on a lamp.

> **The concept:** You enter a dark room. A halogen lamp hangs overhead, its pull chain waiting. You pull it — and everything awakens: volumetric light floods the scene, dust particles catch the beam, the ambient audio shifts, and a login portal appears beneath the light cone. Sign in, and the whole desk transforms into an interactive portfolio interface.

---

## 🌐 Live Demo

> **[→ lumisphere-nine.vercel.app](https://lumisphere-nine.vercel.app)**

| Platform | Link |
|---|---|
| 🌍 Portfolio Live | [lumisphere-nine.vercel.app](https://lumisphere-nine.vercel.app) |
| 🐙 GitHub Source | [github.com/theflighttechofficial/Lumisphere](https://github.com/theflighttechofficial/Lumisphere) |
| ✍️ Dev Blog | [theflighttechlabs.hashnode.dev](https://theflighttechlabs.hashnode.dev) |
| 🧪 Flight Tech Labs | [theflighttechlabs.vercel.app](https://theflighttechlabs.vercel.app) |

---

## 🎬 User Journey

```
  Open URL
      │
      ▼
  ┌─────────────────────────────────┐
  │   🌃 Dark Room — Lamp OFF       │
  │   • GPU particle backdrop       │
  │   • Stars, nebula, moon, aurora │
  │   • Pull-chain hint pulses      │
  │   • "Are you a recruiter?" ─────┼──► straight to the Portfolio
  └─────────────────┬───────────────┘    (no sign-in, no showreel)
                    │  Pull chain / press Enter / tap hint
                    ▼
  ┌─────────────────────────────────┐
  │   💡 Lamp ON                    │
  │   • Volumetric GLSL spotlight   │
  │   • Bulb hum audio begins       │
  │   • Dust particles light up     │
  │   • Shockwave ripples outward   │
  │   • Interactive Desk appears ←┐ │
  │   • Login Card rises up         │
  └─────────────────┬───────────────┘
                    │  Enter name (or guest)
                    ▼
  ┌─────────────────────────────────┐
  │   🎥 Showreel                   │  (once per session; "Skip to main content",
  └─────────────────┬───────────────┘   Esc, or ?skipintro to bypass)
                    │
                    ▼
  ┌─────────────────────────────────┐
  │   🖥️ Portfolio (AboutPage)      │
  │   7 sections + hologram sidebar │
  │   Ask Me chat • Résumé Room     │
  └─────────────────────────────────┘
```

---

## 🖼️ Feature Walkthrough

### 1. 🌌 Full-Screen GLSL Atmospheric Backdrop

A full-screen `ShaderMaterial` quad rendered via React Three Fiber drives the entire background, with zero canvas 2D drawing:

| Shader Feature | Description |
|---|---|
| **Day/Night Cycle** | Morning (sunrise golds), Evening (twilight magenta), Night (deep void) |
| **Procedural Stars** | FBM-based star field with per-star twinkling |
| **Moving Nebula** | GLSL domain-warped nebula clouds with deep purple/teal hues |
| **Aurora Borealis** | Undulating sine-wave light curtains in cyan/violet |
| **Moon + Phases** | Procedurally rendered crescent moon with crater texture |
| **Shooting Stars** | Animated meteor streaks across the sky |
| **Satellite & Aircraft** | High-orbit beacon and strobing aircraft navigation light |
| **Drifting Clouds** | FBM-based cloud layer that slowly drifts |
| **Rain Tinting** | Full sky darkens and shifts cool-blue in rainstorm mode |
| **Frost Crystals** | Viewport edges crystallize during snowfall |
| **Lightning Flash** | Random flash bursts during rain (7–18s intervals, with thunder SFX) |
| **Lamp Halo** | Volumetric radiant glow blooms outward from bulb position in UV space |

The shader reads the lamp's exact position in UV space every frame and projects a physically accurate glow halo, keeping the GLSL layer perfectly synchronized with the HTML/CSS lamp element.

```glsl
// Lamp Halo in the background fragment shader
float lightGlow = smoothstep(1.2, 0.0, length(uv - uLampPos2D)) * uLightIntensity;
vec3 lampGlowColor = vec3(0.28, 0.21, 0.07);
skyColor += lampGlowColor * lightGlow * lampWeight;
```

---

### 2. 🔦 Volumetric Spotlight Cone (GLSL)

When the lamp is on, a 3D cone mesh sits at the lamp's pivot point and uses a custom `ShaderMaterial` that renders the volumetric light beam — not an image, but a live shader:

- **Cone geometry** drawn with `CylinderGeometry` (open-ended, inverted) pointing downward
- **Volumetric density** calculated from distance to the cone's central axis + height falloff
- **Animated smoke/particulate** via layered 3D noise functions moving upward
- **Flicker on start**: 0.45 seconds of rapid stochastic flickering simulating a cold halogen lamp warming up
- **Lamp color shifts** by time of day: warm white (night) → cool daylight (morning) → amber-orange (evening)
- **Rotation tracking**: the cone's Z-rotation follows the mouse X position with smooth lerp

```glsl
// Volumetric cone density with smoke turbulence
float smokePattern = mix(noise(noiseCoords1), noise(noiseCoords2), 0.35);
float finalVolume = density * (0.2 + 0.8 * smokePattern) * uLightIntensity * 0.46;
gl_FragColor = vec4(uColor, finalVolume);
```

---

### 3. ✨ GPU Particle Simulation (3,000+ Particles)

Three separate GPU particle systems run simultaneously on the WebGL canvas:

| Particle System | Count | Behavior |
|---|---|---|
| **Atmospheric Dust** | 3,000 (1,200 on mobile) | Languid Brownian drift; warm golden hue inside light cone, cool blue-grey outside |
| **Star Flares** | 220 | High-sparkle gold points that flicker only inside the light beam |
| **Rain Drops** | 1,200 (500 mobile) | Angled streaks falling under gravity with per-drop speed variation |
| **Snow Flakes** | 700 (300 mobile) | Soft circular flakes drifting laterally with sinusoidal sway |

**Interactive mouse vortex**: the dust particles react to cursor position with a vortex field — particles swirl tangentially around the cursor at up to 2.5× speed when an input field is focused.

**Login shockwave**: entering the site triggers a radial pressure wave expanding at 8.5 units/second from the lamp bulb, pushing every nearby particle outward before it dissipates.

```glsl
// Vortex particle physics
vec3 tangent = vec3(-toParticle.y, toParticle.x, 0.0);
float attraction = mix(-0.15, -0.75, uInputFocused);
vec3 vortexForce = (tangent * speedCoeff + normalize(toParticle) * attraction) * force;
pos += vortexForce;
```

---

### 4. 🔊 100% Procedural Web Audio Engine

**Zero audio files.** Every sound is synthesized from first principles using the native Web Audio API in `AudioEngine.js`:

| Sound Event | Synthesis Method |
|---|---|
| **Lamp chain pull** | Triangle oscillator (150 Hz → 1200 Hz glide) + filtered white noise burst |
| **Bulb hum** | Warm oscillator at 60 Hz + 120 Hz harmonic + BiquadFilter (bandpass) |
| **Keyboard click** | Layered noise burst with high-pass filter + exponential decay |
| **Mouse click** | Sharp impulse with filter envelope |
| **USB plug** | Pitched click + rattle noise envelope |
| **Monitor power-on** | Low rumble sweep + high-pitched ping |
| **Coffee clink** | Bell-like triangle with reverb tail |
| **UI hover** | Subtle high-frequency chirp |
| **Rain soundscape** | Filtered noise source with rolling rain rhythm LFO |
| **Snow wind** | Low-pass filtered noise with LFO flutter |
| **Thunder** | Low-frequency rumble with exponential decay |

The audio engine persists mute preference in `localStorage` and resumes the `AudioContext` on first user interaction (browser policy compliance).

---

### 5. 🖥️ Interactive Desk (9 Clickable Objects)

A collapsible vertical toolbar on the left edge contains nine fully interactive desk objects:

| Object | Icon | Interaction |
|---|---|---|
| 📔 **Notebook** | BookOpen | Opens a project notes modal with custom markdown-style content |
| ☕ **Coffee Mug** | Coffee | Toggles animated CSS steam particles; plays a ceramic clink sound; tracks sip count |
| ⌨️ **Mechanical Keyboard** | Keyboard | Opens keyboard modal with mechanical switch audio demo and key tester |
| 🖱️ **Mouse** | Mouse | Toggles an RGB laser pointer glow effect with DPI indicator |
| 📝 **Sticky Notes** | StickyNote | A live sticky-note app — write, pin and delete notes |
| ✒️ **Pen / Doodle** | Edit3 | Opens a full HTML5 canvas sketchpad with color picker and brush size |
| 💾 **USB Drive** | HardDrive | Opens a "USB projects" modal browsing all GitHub projects with status badges |
| 📚 **Books** | Bookmark | Opens a bookshelf modal showing tech books with key takeaways |
| 🖥️ **Monitor** | Monitor | Opens an interactive simulated OS/terminal with custom commands |

The desk panel collapses off-screen on mobile devices and can be toggled with a chevron handle. Each object uses `Framer Motion` for smooth entrance animations.

---

### 6. 🕹️ Hidden Easter Eggs & Achievement System

LumiSphere includes a full **achievement system** backed by `localStorage`, with 8 unlockable achievements and 4 collectable desk relics:

#### Achievements
| ID | Name | How to Unlock |
|---|---|---|
| `konami` | 🕹️ Konami Master | Type ↑ ↑ ↓ ↓ ← → ← → B A on keyboard |
| `morse` | ⚡ Morse Decoder | Pull the lamp chain in S.O.S rhythm (3 fast, 3 slow, 3 fast) |
| `hacker` | 💻 Terminal Hacker | Execute a secret command in the desk monitor terminal |
| `arcade` | 👾 Arcade Champion | Play the hidden Retro Cyberpunk Arcade mini-game |
| `devroom` | 🚪 Key to the Vault | Discover the Hidden Developer Room |
| `historian` | 📜 Developer Historian | Read the secret Developer Diary |
| `collector` | 💎 Relic Hunter | Find all 4 hidden desk collectibles |
| `stylist` | 🎨 Master Stylist | Unlock a secret UI color theme |

#### Secret Collectibles
| Relic | Location |
|---|---|
| ⌨️ Golden Mech Keycap | Mechanical Keyboard modal |
| 💾 Cyber Floppy Disk 1.44MB | USB Drive modal |
| 🔮 Quantum Core Relic | Hidden Dev Room |
| 🪙 Retro Arcade Token | Retro Arcade game |

#### Terminal Commands (Monitor)
Type these in the desk monitor terminal:
```
arcade    → Opens the Retro Cyberpunk Arcade
devroom   → Opens the Hidden Developer Room
matrix    → Easter egg
diary     → Developer diary
help      → Lists all commands
```

---

### 7. 🌦️ Environment Control Panel

A draggable floating widget (bottom-left on desktop, top-left on mobile) lets visitors configure the entire scene in real time:

| Control | Options |
|---|---|
| **Time of Day** | 🌅 Morning · 🌆 Evening · 🌙 Night · 🕐 Auto (syncs to system clock) |
| **Weather** | ☀️ Clear · 🌧️ Rain (with lightning) · ❄️ Snow |
| **Weather Volume** | Slider (0–100%) |
| **Audio** | Global mute toggle |

Auto mode reads `new Date().getHours()` and sets the sky accordingly — visit at 9 AM and you get a sunrise; visit at midnight and the starfield is out.

---

### 8. 🎯 Portfolio Sections (Post-Login)

After entering a name and signing in, the lamp desk transitions into the full portfolio interface. The layout has three columns on desktop: a hologram sidebar (left), navigation + content (center), and an "Ask Me" chat (right).

#### Sections

| Section | Contents |
|---|---|
| **Overview** | Impact stats, featured projects hero cards, live terminal with `help` / `projects` / `about` commands |
| **Experience** | Detailed internship cards for L&T Construction and Neoshaan Technologies, with bullet-point metrics |
| **Projects** | 25 projects, filterable by category (AI/ML · Data · Products · Interactive), searchable, with per-project detail sheets and GitHub links |
| **Skills** | Categorized skill badge cloud: Languages, Data & ML, NLP & LLMs, Computer Vision & OCR, Frontend, Backend, Tools |
| **Awards & Research** | Hackathon achievements, research presentations, Kaggle results, publications |
| **Journey** | Interactive timeline from 2024 to Fall 2029 (done / now / next milestones) |
| **Contact** | Email, socials, availability status |

#### Three.js Hologram (Desktop Only)
A **216-point particle cloud** morphs smoothly between four topologies based on the active section:

| Section | Hologram Shape |
|---|---|
| Overview / Experience | 🌀 Reactor (double helix spiral) |
| Projects | 🟥 Matrix (3D grid) |
| Skills | 🧠 Neural (Fibonacci sphere) |
| Achievements / Journey | 🧬 Helix (double-strand) |
| Contact | 🧠 Neural |

The morphing is done by lerping every vertex position each frame, with connecting line segments drawn between nearby particles — a fully custom Three.js scene, not a library component.

```js
// Morph hologram between topologies each frame
useFrame((_, delta) => {
  const target = shapes[shapeOverride || sectionShape[section]];
  const pos = pointsRef.current.geometry.attributes.position.array;
  for (let i = 0; i < pos.length; i++) {
    pos[i] += (target[i] - pos[i]) * 0.08; // ease toward next topology
  }
  pointsRef.current.geometry.attributes.position.needsUpdate = true;
});
```

The hologram is **desktop-only** — it is lazy-loaded and never sent to mobile browsers, keeping the mobile bundle lean.

#### Résumé Room
A dedicated résumé view with three modes:
- 📄 **Document view** — printable, formatted (Save as PDF via browser print)
- 📋 **Plain text copy** — one-click clipboard copy of a plain-text résumé
- 🖼️ **Gallery view** — certificate wall with award badges and bookshelf with technical book takeaways

#### "Ask Me" Sidebar Chat
An offline first-person chat interface (`AskMe.jsx` + `askMe.js`) that answers questions *in Varun's own voice*, sourced from `src/data/profile.js`:
- Typewriter character-by-character animation
- Tappable follow-up question chips
- Inline project cards with links
- Section navigation jumps
- Optional read-aloud via browser `SpeechSynthesis`
- Fully offline — no AI API calls, no backend

---

### 9. 🧲 Magnetic Custom Cursor

A custom cursor replaces the browser default on desktop. It features:
- A magnetic attraction field — snaps to interactive elements
- Spring physics with damping (tracks mouse with lag and overshoot)
- Color shifts on hover state

---

## 🏗️ Architecture

```
lumisphere/
├── public/
│   ├── favicon.svg
│   └── icons.svg
└── src/
    ├── App.jsx                    # Root — LoginPage + post-sign-in showreel overlay
    ├── main.jsx
    │
    ├── context/
    │   ├── LightContext.jsx       # Global state: lamp, login, weather, time, audio
    │   └── SceneContext.jsx
    │
    ├── data/
    │   └── profile.js             # ⭐ Single source of truth — all personal data
    │
    ├── hooks/
    │   ├── UseCamera.js
    │   ├── useMobile.js           # Breakpoint detection
    │   ├── useMousePosition.js
    │   └── useSceneStartup.js     # Scene ready signal
    │
    ├── pages/
    │   └── LoginPage.jsx          # Main scene orchestrator
    │
    ├── utils/
    │   ├── AudioEngine.js         # 100% procedural Web Audio synthesis
    │   ├── askMe.js               # Offline Q&A logic (first-person answers)
    │   └── SecretsManager.js      # Easter egg system: achievements, collectibles, Konami
    │
    ├── components/
    │   ├── Effects/
    │   │   ├── SimulationCanvas.jsx   # WebGL canvas: backdrop + spotlight + particles
    │   │   └── GodRays.jsx
    │   │
    │   ├── Lamp/
    │   │   ├── Lamp.jsx               # CSS-animated retro halogen lamp
    │   │   ├── BulbGlow.jsx           # Bulb glow halo
    │   │   └── PullChain.jsx          # Clickable pull chain (spring physics)
    │   │
    │   ├── Login/
    │   │   └── LoginCard.jsx          # Glassmorphic sign-in card
    │   │
    │   ├── InteractiveDesk/           # 9 desk objects + modals
    │   │   ├── InteractiveDesk.jsx    # Vertical toolbar dock
    │   │   ├── DeskObject.jsx         # Reusable object button with glow
    │   │   ├── CoffeeMugSteam.jsx     # CSS particle steam animation
    │   │   ├── NotebookModal.jsx
    │   │   ├── MechKeyboardModal.jsx
    │   │   ├── StickyNotesApp.jsx
    │   │   ├── ScribbleCanvas.jsx     # HTML5 canvas doodle pad
    │   │   ├── USBProjectsModal.jsx
    │   │   ├── BookshelfModal.jsx
    │   │   ├── MonitorDisplayModal.jsx # Simulated OS terminal
    │   │   ├── RetroArcadeModal.jsx   # Hidden arcade mini-game
    │   │   ├── HiddenDevRoomModal.jsx # Secret developer room
    │   │   └── AchievementsModal.jsx
    │   │
    │   ├── About/                     # Portfolio (post-login)
    │   │   ├── AboutPage.jsx          # Main layout + navigation
    │   │   ├── Hologram.jsx           # Three.js morphing particle hologram
    │   │   ├── AskMe.jsx              # Offline first-person chat
    │   │   ├── ResumeRoom.jsx         # Résumé document + gallery view
    │   │   ├── ResumeModal.jsx
    │   │   ├── ProjectCard.jsx
    │   │   ├── ProjectModal.jsx
    │   │   ├── Terminal.jsx           # In-portfolio CLI terminal
    │   │   ├── BrandIcons.jsx
    │   │   ├── Modal.jsx
    │   │   ├── motion.js
    │   │   ├── themes.js              # Color theme palettes (amber, vaporwave, matrix…)
    │   │   ├── ui.jsx
    │   │   └── sections/
    │   │       ├── OverviewSection.jsx
    │   │       ├── ExperienceSection.jsx
    │   │       ├── ProjectsSection.jsx
    │   │       ├── SkillsSection.jsx
    │   │       ├── AchievementsSection.jsx
    │   │       ├── JourneySection.jsx
    │   │       └── ContactSection.jsx
    │   │
    │   └── UI/
    │       ├── AudioToggle.jsx           # Ambient audio mute toggle
    │       ├── EnvironmentControlPanel.jsx # Time & weather panel
    │       ├── FloorReflection.jsx
    │       ├── GlassBorder.jsx
    │       ├── GlassTiltCard.jsx
    │       ├── InputField.jsx
    │       ├── IntroVideo.jsx            # Showreel after sign-in (once per session)
    │       ├── LampReflection.jsx
    │       ├── MagneticCustomCursor.jsx  # Spring-physics magnetic cursor
    │       ├── NoiseLayer.jsx
    │       ├── PremiumButton.jsx
    │       ├── PremiumInput.jsx
    │       └── SecretModalsHost.jsx      # Easter egg modal host
```

---

## 🔑 Single Source of Truth: `profile.js`

Every personal detail — projects, experience, skills, certifications, achievements, journey, contact — lives in a single file: **[`src/data/profile.js`](lumisphere/src/data/profile.js)**.

The portfolio sections, the résumé, the terminal, the "Ask Me" chat, and the desk props all import from it. Update it once, and the entire site updates everywhere.

```js
// src/data/profile.js (excerpt)
export const profile = {
  name: "S. Varun Vaibhav",
  role: "AI & Data Analytics Engineer",
  portfolio: "https://lumisphere-nine.vercel.app",
  // …
};

export const experience = [ /* L&T, Neoshaan */ ];
export const projects   = [ /* 25 projects */ ];
export const skills     = [ /* 7 categories */ ];
export const certifications = [ /* 8 certs */ ];
export const journey    = [ /* 2024 → 2029 */ ];
```

---

## ⚡ Tech Stack

| Layer | Technology |
|---|---|
| **Framework** | React 19 |
| **Build Tool** | Vite 8 |
| **3D / WebGL** | Three.js r185 · React Three Fiber 9 · React Three Drei |
| **Animation** | Framer Motion 12 · GSAP 3 · Lenis (smooth scroll) |
| **Styling** | Tailwind CSS v4 · clsx |
| **Audio** | Web Audio API (zero external files) |
| **Routing** | React Router DOM v7 |
| **Forms** | React Hook Form + Zod validation |
| **Icons** | Lucide React · React Icons |
| **Backend / Auth** | Firebase (optional login persistence) |
| **Analytics** | Vercel Analytics |
| **Deployment** | Vercel |
| **Linting** | ESLint 10 + React Hooks plugin |

---

## 🚀 Getting Started

### Prerequisites

- **Node.js** v18.0.0 or higher
- **npm** (or yarn / pnpm)

### Installation

```bash
# 1. Clone the repository
git clone https://github.com/theflighttechofficial/Lumisphere.git
cd Lumisphere

# 2. Navigate to the app directory
cd lumisphere

# 3. Install dependencies
npm install

# 4. Start the development server
npm run dev
```

The app will be available at **http://localhost:5173**.

### Build for Production

```bash
npm run build      # Outputs to lumisphere/dist/
npm run preview    # Preview production build locally
```

### Lint

```bash
npm run lint
```

---

## ♿ Responsiveness & Accessibility

| Breakpoint | Behavior |
|---|---|
| **Mobile** (< 1024px) | Desk toolbar collapsed by default; tap the chevron to expand. The Three.js hologram is **not loaded** on mobile (saves ~400 KB). The lamp parks off-screen once the portfolio is open. |
| **Tablet** | Environment panel moves to top-left corner icon. |
| **Desktop** | Full 3-column portfolio layout, draggable environment panel, interactive cursor. |

The showreel plays after sign-in, once per browser **session** (not per page load). Visitors can skip it with **Skip to main content** or Esc, and `?skipintro` in the URL bypasses it entirely. Recruiters can use the **Are you a recruiter?** button on the landing page to open the portfolio directly, without the sign-in card or the showreel.

---

## 🎨 Customization

All site-wide content is in **`src/data/profile.js`**. To use this as a template:

1. Update every exported constant in `profile.js` with your own details.
2. The portfolio, résumé, terminal, and chat will all update automatically.
3. To change the color themes, edit the palette objects in `src/components/About/themes.js`.
4. To add new desk objects, extend `InteractiveDesk.jsx` and create a new modal component.

---

## 📸 Screenshots

> *Screenshots of the live site — visit [lumisphere-nine.vercel.app](https://lumisphere-nine.vercel.app) for the full interactive experience.*

| View | Description |
|---|---|
| 🌃 **Dark Room** | The scene before the lamp is on — procedural night sky with stars, nebula and aurora |
| 💡 **Lamp On** | Volumetric light cone, glowing dust particles, login card rising, desk toolbar appearing |
| 🖥️ **Portfolio Overview** | Three-column layout with morphing hologram, section tabs, and "Ask Me" chat |
| 📄 **Résumé Room** | Certificate wall, trophy cabinet, downloadable résumé |
| 🕹️ **Easter Eggs** | Konami code activates Retro Arcade; Morse code opens Hidden Dev Room |

---

## 🗺️ What's Next

- [ ] Mobile hologram equivalent (CSS/SVG fallback)
- [ ] More terminal easter egg commands
- [ ] Project deep-dive code walkthrough modals

---

## 👤 Author

**S. Varun Vaibhav** — AI & Data Analytics Engineer

| | |
|---|---|
| 🌐 Portfolio | [lumisphere-nine.vercel.app](https://lumisphere-nine.vercel.app) |
| 🐙 GitHub | [@theflighttechofficial](https://github.com/theflighttechofficial) |
| 💼 LinkedIn | [varun-vaibhav-s-11b69a2ba](https://linkedin.com/in/varun-vaibhav-s-11b69a2ba) |
| 📊 Kaggle | [@theflighttechofficial](https://kaggle.com/theflighttechofficial) |
| ✍️ Blog | [theflighttechlabs.hashnode.dev](https://theflighttechlabs.hashnode.dev) |
| 🧪 Lab | [theflighttechlabs.vercel.app](https://theflighttechlabs.vercel.app) |

**Experience**: Data Analyst Intern at **Larsen & Toubro Construction** — built a hybrid RAG tender-spec extractor (3–4 days → ~15 min per run, $22 → $2 per run) and Scan2Sheet OCR for AutoCAD single-line diagrams. Both tools shipped to production.

**Target**: 1-year industry placement (2028) → MS in CS/Data Science at Arizona State University (Fall 2029).

---

## 📄 License

This project is open source and available under the [MIT License](LICENSE).

---

<div align="center">

*Built with React 19, Three.js, GLSL, and zero audio files.*
*Pull the chain. The room is waiting.*

**[→ Launch LumiSphere](https://lumisphere-nine.vercel.app)**

</div>
