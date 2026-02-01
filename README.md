<div align="center">

# ⏳ Stagnation of Time

> *A cinematic, heavy, and procedural WebGL experience visualizing depression through organic metaphors.*

An immersive 3D web experience that explores the emotional landscape of depression through four distinct visual metaphors. Built with React Three Fiber and custom GLSL shaders, this project combines procedural graphics, interactive storytelling, and atmospheric sound design.

<br />

![React](https://img.shields.io/badge/React_19-20232A?style=for-the-badge&logo=react&logoColor=61DAFB)
![TypeScript](https://img.shields.io/badge/TypeScript-007ACC?style=for-the-badge&logo=typescript&logoColor=white)
![Vite](https://img.shields.io/badge/Vite-646CFF?style=for-the-badge&logo=vite&logoColor=white)
![Three.js](https://img.shields.io/badge/Three.js-000000?style=for-the-badge&logo=three.js&logoColor=white)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-38B2AC?style=for-the-badge&logo=tailwind-css&logoColor=white)

</div>

<br />

## ✨ Features

- **Four Distinct Scenes**: Each scene represents a different aspect of depression
  - 👁️ **Observation** - A melting eye that responds to user gaze
  - 🧶 **Entanglement** - A neural knot representing tangled thoughts
  - 💧 **Viscosity** - A fluid surface symbolizing time's resistance
  - 🌫️ **Dissolution** - A minimalist text-based finale

| Feature | Description |
| :--- | :--- |
| **Custom GLSL Shaders** | Hand-crafted vertex and fragment shaders for each scene |
| **Scroll-Based Navigation** | Smooth vertical scrolling through the experience |
| **Responsive Design** | Optimized for both desktop and mobile devices |
| **Interactive Elements** | Mouse/touch-based parallax and scene interactions |
| **Atmospheric Audio** | Ambient soundscape with smooth fade-in |
| **Post-Processing Effects** | Cinematic depth of field, chromatic aberration, film grain, and vignette |
| **Performance Optimized** | Mobile-specific optimizations, code splitting, and GPU memory monitoring |
| **Accessibility Features** | Keyboard navigation, reduced motion support, ARIA labels, and screen reader compatibility |

<br />

## 🛠 Tech Stack

### Core
![React](https://img.shields.io/badge/React_19-20232A?style=flat-square&logo=react&logoColor=61DAFB)
![TypeScript](https://img.shields.io/badge/TypeScript-007ACC?style=flat-square&logo=typescript&logoColor=white)
![Vite](https://img.shields.io/badge/Vite-646CFF?style=flat-square&logo=vite&logoColor=white)

### 3D Graphics
![Three.js](https://img.shields.io/badge/Three.js-000000?style=flat-square&logo=three.js&logoColor=white)
![R3F](https://img.shields.io/badge/@react--three/fiber-black?style=flat-square)
![Drei](https://img.shields.io/badge/@react--three/drei-black?style=flat-square)
![Postprocessing](https://img.shields.io/badge/@react--three/postprocessing-black?style=flat-square)

### Styling & Animation
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-38B2AC?style=flat-square&logo=tailwind-css&logoColor=white)
![Framer Motion](https://img.shields.io/badge/Framer_Motion-0055FF?style=flat-square&logo=framer&logoColor=white)
![Fonts](https://img.shields.io/badge/Custom_Fonts-Cinzel_&_Playfair-gray?style=flat-square)

### State & Utilities
![Zustand](https://img.shields.io/badge/Zustand-bear?style=flat-square)
![Maath](https://img.shields.io/badge/maath-math_util-red?style=flat-square)
![GLSL](https://img.shields.io/badge/GLSL-plugin-green?style=flat-square)

<br />

## 📁 Project Structure

```bash
stagnation-of-time/
├── components/
│   ├── effects/             # Post-processing effects
│   ├── scenes/              # Individual 3D scenes (Eye, Knot, Fluid, etc.)
│   ├── ui/                  # Overlays, UI, Loading screens
│   └── Experience.tsx       # Main 3D scene orchestrator
├── constants/               # Configuration & Settings
├── hooks/                   # Custom Hooks (Memory cleanup, etc.)
├── public/                  # Static Assets (Audio, Icons)
├── src/                     # Styles & Entry points
├── store/                   # Global State (Zustand)
├── types/                   # TypeScript Definitions
├── utils/                   # Shaders, GPU tools, Helpers
└── ... config files
```

<br />

## 🚀 Getting Started

### Prerequisites

- **Node.js 16+**
- **Modern Browser** with WebGL 2.0 support

### Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd stagnation-of-time
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start the development server**
   ```bash
   npm run dev
   ```

4. **Explore**
   Open `http://localhost:3000` to view the experience.

<br />

## 📜 Available Scripts

| Script | Description |
| :--- | :--- |
| `npm run dev` | Start development server on port 3000 |
| `npm run build` | Build for production |
| `npm run preview` | Preview production build locally |

<br />

## 🎮 Usage

1. **Loading**: Wait for assets and shaders to compile.
2. **Start**: Click "Gir" (Enter) to begin.
3. **Navigation**:
   - 🖱️ Scroll down to progress.
   - ⌨️ Use arrow keys (↑/↓).
   - 🖐️ Move mouse/touch for parallax.
4. **Audio**: 🎧 Experience is best enjoyed with sound enabled.

### Scene Breakdown

| Scene | Position | Theme | Visual Elements |
| :--- | :--- | :--- | :--- |
| **1. Observation** | Y = 0 | Being watched | Melting eye, tar ocean |
| **2. Entanglement** | Y = -18 | Tangled thoughts | Neural knot, red lighting |
| **3. Viscosity** | Y = -36 | Time resistance | Fluid surface, blue tones |
| **4. Dissolution** | Y = -54 | Emptiness | Pure text, minimal visuals |

<br />

## ⚙️ Configuration

<details>
<summary><strong>Scene Configuration</strong></summary>

Edit `constants/scene.ts` to adjust:
- Vertical spacing between scenes
- Camera positioning and distance
- Fog density range
- Parallax strength
- Animation parameters
</details>

<details>
<summary><strong>Performance Tuning</strong></summary>

The project automatically detects mobile devices and applies optimizations:
- Reduced DPR (Device Pixel Ratio)
- Disabled antialiasing on mobile
- Lower geometry complexity
- Simplified post-processing
</details>

<details>
<summary><strong>Build Optimization</strong></summary>

Vite configuration includes:
- Code splitting for vendor libraries
- Brotli compression
- Bundle size visualization
- Source map control
</details>

<br />

## 🎨 Customization

### Adding New Scenes
1. Create a new component in `components/scenes/`
2. Import and add to `Experience.tsx`
3. Position using `SCENE_CONFIG.VERTICAL_SPACING`
4. Add corresponding text overlay in `Overlay.tsx`

### Creating Custom Shaders
1. Create shader folder in `utils/shaders/`
2. Add `vertex.glsl`, `fragment.glsl`, and `index.ts`
3. Export from `utils/shaders.ts`
4. Use in scene component with `shaderMaterial`

<br />

## 🌐 Browser Support

| Browser | Version |
| :--- | :--- |
| Chrome | 90+ |
| Firefox | 88+ |
| Safari | 14+ |
| Edge | 90+ |

> **Note**: WebGL 2.0 is required. Includes fallback for unsupported browsers.

<br />

## 📱 Mobile Optimization

- Landscape orientation warning
- Touch event handling
- Reduced visual complexity
- Optimized shader calculations
- Lower resolution rendering

<br />

## ♿ Accessibility

- [x] Keyboard navigation support
- [x] ARIA labels and roles
- [x] Screen reader compatibility
- [x] Reduced motion support (`prefers-reduced-motion`)
- [x] Focus indicators
- [x] Semantic HTML structure

<br />

## 🔧 Development

**GPU Memory Monitoring**
```typescript
import { logGPUInfo } from './utils/gpuMemory';
logGPUInfo(); // Logs GPU renderer and vendor information
```

**WebGL Context Loss Handling**
Automatic recovery from WebGL context loss with user notification and page reload.

**Hot Module Replacement**
Vite provides instant HMR. Shaders are watched and reloaded automatically.

<br />

## 🏗 Build & Deployment

**Production Build**
```bash
npm run build
```
Output: `dist/` (Minified, Code-split, Compressed)

**Deployment**
Deploy `dist/` to Vercel, Netlify, GitHub Pages, or AWS S3.

<br />

## 📊 Performance Metrics

- **Initial load**: ~2-3 seconds
- **Target FPS**: 60fps (Desktop) / 30fps (Mobile)
- **Bundle size**: ~500KB (gzipped)
- **Lighthouse**: 90+ (Performance)

<br />

## 🐛 Known Issues

- Some mobile devices may experience reduced performance with complex shaders.
- Safari may require user interaction before audio playback.
- Very old GPUs may struggle with post-processing effects.

<br />

## 🤝 Contributing

Contributions are welcome!

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch
5. Open a Pull Request

<br />

## 📄 License

This project is private and not licensed for public use.

---

<div align="center">

**Acknowledgments**
<br>
Three.js Community • React Three Fiber Team • WebGL Artists
<br>
*Fonts: Cinzel & Playfair Display*

<br>

**Note**: This is an artistic project exploring themes of mental health through interactive media. It is intended as an emotional experience rather than a clinical representation.

</div>
