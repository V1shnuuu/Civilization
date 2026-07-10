# Project Genesis

**Project Genesis** is the world's first self-evolving digital civilization where AI organisms are born, evolve, collaborate, and disappear while solving human goals.

This project is a premium, futuristic web application built to simulate and visualize a living digital ecosystem. 

*(Note: Currently in Phase 1 - Frontend UI only. Backend/AI logic is mocked for visual simulation).*

---

## 🌌 Features

- **Cinematic Boot Sequence**: Starts with a visual particle sequence simulating digital matter organizing into consciousness.
- **Living Ecosystem Dashboard**:
  - **Civilization Graph**: An interactive nodal network of 100 glowing, pulsing organisms using `React Flow`. Nodes drift, change states, and pulse based on their roles.
  - **Organism Inspector**: Click on any entity in the network to inspect its Vitals, DNA Profile (Curiosity, Creativity, Leadership, Memory, Logic), and current tasks.
  - **Live Timeline & Event Log**: Auto-scrolling event feeds mimicking real-time civilization events and mutations.
  - **Evolution Metrics**: Dynamic count-up statistics tracking Population, Births, Deaths, Colonies, and Evolution percentages.
- **Premium Design System**: Glassmorphism, aurora gradients, glowing particle systems, dark mode aesthetics, and Framer Motion animations. 

## 🛠️ Technology Stack

- **Framework**: Next.js 15 (App Router)
- **Styling**: TailwindCSS v4
- **Components**: shadcn/ui
- **Animations**: Framer Motion
- **Visualizations**: @xyflow/react (React Flow)
- **Typography**: Inter (UI) & JetBrains Mono (Terminal)

## 🚀 Getting Started

1. **Install dependencies:**
   ```bash
   npm install
   ```

2. **Run the development server:**
   ```bash
   npm run dev
   ```

3. **Open the application:**
   Navigate to [http://localhost:3000](http://localhost:3000) in your browser. 
   Wait for the boot sequence to finish, and click **Begin Evolution** to enter the dashboard.

## 📁 Repository Structure

```text
├── src/
│   ├── app/                # Next.js App Router (Landing & Dashboard pages)
│   ├── components/         # React Components
│   │   ├── landing/        # Boot Sequence and Hero UI
│   │   ├── dashboard/      # Dashboard Panels, Nodes, and Timelines
│   │   └── ui/             # Reusable UI (Buttons, Particle Fields, Cards)
│   ├── data/               # Mock data generators (Organisms, Events)
│   ├── hooks/              # Custom React Hooks (useSimulation, useCountAnimation)
│   ├── lib/                # Utilities and Constants (Colors, Configs)
│   └── types/              # TypeScript Type Definitions
```

## 📜 License

MIT License
