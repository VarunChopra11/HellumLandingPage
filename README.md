# Hellum Hub Landing Page

Dark hardware landing page for Hellum Hub, built with Vite, React, TypeScript, Tailwind CSS, Three.js, React Three Fiber, Drei, GSAP, and Lenis.

## Fresh Scaffold Commands

```bash
npm create vite@latest hellum-hub -- --template react-ts
cd hellum-hub
npm install
npm install gsap lenis three @react-three/fiber @react-three/drei
npm install -D tailwindcss postcss autoprefixer
npx tailwindcss init -p
```

## Run This Project

```bash
npm install
npm run dev
```

Production build:

```bash
npm run build
npm run preview
```

## 3D Model Placement

Add the GLB files here before running the finished experience:

```text
public/models/hellum-pendant.glb
public/models/hellum-tabletop.glb
```

If those files are missing, the site automatically falls back to custom procedural placeholder geometry.

## Project Structure

```text
.
├── index.html
├── package.json
├── public/
│   └── models/
├── src/
│   ├── components/
│   ├── data/
│   ├── hooks/
│   ├── lib/
│   ├── three/
│   ├── App.tsx
│   ├── index.css
│   ├── main.tsx
│   └── vite-env.d.ts
├── tailwind.config.js
├── postcss.config.js
├── tsconfig.json
├── tsconfig.node.json
└── vite.config.ts
```

