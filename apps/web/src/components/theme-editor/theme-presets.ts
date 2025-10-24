import type { Theme } from "@deco/sdk";

export interface ThemePreset {
  id: string;
  name: string;
  colors: string[]; // Array of 3 colors for preview dots
  theme: Theme;
}

export const THEME_PRESETS: ThemePreset[] = [
  {
    id: "modern-minimal",
    name: "Modern Minimal",
    colors: ["#3b82f6", "#60a5fa", "#93c5fd"],
    theme: {
      variables: {
        "--background": "oklch(1 0 0)",
        "--foreground": "oklch(0.15 0 0)",
        "--primary": "oklch(0.55 0.25 250)",
        "--primary-foreground": "oklch(1 0 0)",
        "--secondary": "oklch(0.96 0 0)",
        "--secondary-foreground": "oklch(0.15 0 0)",
        "--accent": "oklch(0.96 0 0)",
        "--accent-foreground": "oklch(0.15 0 0)",
        "--muted": "oklch(0.96 0 0)",
        "--muted-foreground": "oklch(0.45 0 0)",
      },
    },
  },
  {
    id: "twitter",
    name: "Twitter",
    colors: ["#1d9bf0", "#7856ff", "#ff6c44"],
    theme: {
      variables: {
        "--background": "oklch(1 0 0)",
        "--foreground": "oklch(0.15 0 0)",
        "--primary": "oklch(0.62 0.25 233)",
        "--primary-foreground": "oklch(1 0 0)",
        "--secondary": "oklch(0.96 0 0)",
        "--secondary-foreground": "oklch(0.15 0 0)",
      },
    },
  },
  {
    id: "amethyst-haze",
    name: "Amethyst Haze",
    colors: ["#9333ea", "#a855f7", "#c084fc"],
    theme: {
      variables: {
        "--background": "oklch(0.98 0.01 300)",
        "--foreground": "oklch(0.15 0 0)",
        "--primary": "oklch(0.55 0.25 300)",
        "--primary-foreground": "oklch(1 0 0)",
        "--secondary": "oklch(0.95 0.02 300)",
        "--secondary-foreground": "oklch(0.15 0 0)",
        "--accent": "oklch(0.95 0.02 300)",
        "--accent-foreground": "oklch(0.15 0 0)",
      },
    },
  },
  {
    id: "catppuccin",
    name: "Catppuccin",
    colors: ["#89b4fa", "#f5c2e7", "#cba6f7"],
    theme: {
      variables: {
        "--background": "oklch(0.23 0.02 265)",
        "--foreground": "oklch(0.93 0.01 265)",
        "--primary": "oklch(0.75 0.15 235)",
        "--primary-foreground": "oklch(0.23 0.02 265)",
        "--secondary": "oklch(0.30 0.02 265)",
        "--secondary-foreground": "oklch(0.93 0.01 265)",
      },
    },
  },
  {
    id: "kodama-grove",
    name: "Kodama Grove",
    colors: ["#84cc16", "#a3e635", "#bef264"],
    theme: {
      variables: {
        "--background": "oklch(0.98 0.01 140)",
        "--foreground": "oklch(0.15 0 0)",
        "--primary": "oklch(0.65 0.20 130)",
        "--primary-foreground": "oklch(0.98 0.01 140)",
        "--secondary": "oklch(0.96 0.01 140)",
        "--secondary-foreground": "oklch(0.15 0 0)",
      },
    },
  },
  {
    id: "quantum-rose",
    name: "Quantum Rose",
    colors: ["#f43f5e", "#ec4899", "#a855f7"],
    theme: {
      variables: {
        "--background": "oklch(0.98 0.01 350)",
        "--foreground": "oklch(0.15 0 0)",
        "--primary": "oklch(0.60 0.25 350)",
        "--primary-foreground": "oklch(1 0 0)",
        "--secondary": "oklch(0.95 0.02 350)",
        "--secondary-foreground": "oklch(0.15 0 0)",
      },
    },
  },
  {
    id: "elegant-luxury",
    name: "Elegant Luxury",
    colors: ["#d97706", "#f59e0b", "#fbbf24"],
    theme: {
      variables: {
        "--background": "oklch(0.15 0.01 30)",
        "--foreground": "oklch(0.95 0.01 30)",
        "--primary": "oklch(0.65 0.20 40)",
        "--primary-foreground": "oklch(0.15 0.01 30)",
        "--secondary": "oklch(0.25 0.02 30)",
        "--secondary-foreground": "oklch(0.95 0.01 30)",
      },
    },
  },
  {
    id: "mocha-mousse",
    name: "Mocha Mousse",
    colors: ["#a16207", "#ca8a04", "#eab308"],
    theme: {
      variables: {
        "--background": "oklch(0.97 0.01 40)",
        "--foreground": "oklch(0.20 0 0)",
        "--primary": "oklch(0.50 0.15 50)",
        "--primary-foreground": "oklch(0.97 0.01 40)",
        "--secondary": "oklch(0.93 0.01 40)",
        "--secondary-foreground": "oklch(0.20 0 0)",
      },
    },
  },
  {
    id: "notebook",
    name: "Notebook",
    colors: ["#475569", "#64748b", "#94a3b8"],
    theme: {
      variables: {
        "--background": "oklch(0.98 0 0)",
        "--foreground": "oklch(0.25 0 0)",
        "--primary": "oklch(0.40 0.05 250)",
        "--primary-foreground": "oklch(0.98 0 0)",
        "--secondary": "oklch(0.95 0 0)",
        "--secondary-foreground": "oklch(0.25 0 0)",
      },
    },
  },
  {
    id: "graphite",
    name: "Graphite",
    colors: ["#18181b", "#52525b", "#a1a1aa"],
    theme: {
      variables: {
        "--background": "oklch(0.12 0 0)",
        "--foreground": "oklch(0.95 0 0)",
        "--primary": "oklch(0.55 0 0)",
        "--primary-foreground": "oklch(0.12 0 0)",
        "--secondary": "oklch(0.20 0 0)",
        "--secondary-foreground": "oklch(0.95 0 0)",
      },
    },
  },
  {
    id: "cosmic-night",
    name: "Cosmic Night",
    colors: ["#6366f1", "#8b5cf6", "#a78bfa"],
    theme: {
      variables: {
        "--background": "oklch(0.15 0.02 280)",
        "--foreground": "oklch(0.95 0.01 280)",
        "--primary": "oklch(0.60 0.25 280)",
        "--primary-foreground": "oklch(0.95 0.01 280)",
        "--secondary": "oklch(0.25 0.02 280)",
        "--secondary-foreground": "oklch(0.95 0.01 280)",
      },
    },
  },
  {
    id: "nature",
    name: "Nature",
    colors: ["#059669", "#10b981", "#34d399"],
    theme: {
      variables: {
        "--background": "oklch(0.98 0.01 160)",
        "--foreground": "oklch(0.15 0 0)",
        "--primary": "oklch(0.55 0.20 160)",
        "--primary-foreground": "oklch(1 0 0)",
        "--secondary": "oklch(0.95 0.01 160)",
        "--secondary-foreground": "oklch(0.15 0 0)",
      },
    },
  },
  {
    id: "amber-minimal",
    name: "Amber Minimal",
    colors: ["#f59e0b", "#fbbf24", "#fcd34d"],
    theme: {
      variables: {
        "--background": "oklch(0.98 0.01 60)",
        "--foreground": "oklch(0.15 0 0)",
        "--primary": "oklch(0.70 0.18 60)",
        "--primary-foreground": "oklch(0.15 0 0)",
        "--secondary": "oklch(0.95 0.01 60)",
        "--secondary-foreground": "oklch(0.15 0 0)",
      },
    },
  },
  {
    id: "solar-dusk",
    name: "Solar Dusk",
    colors: ["#ea580c", "#f97316", "#fb923c"],
    theme: {
      variables: {
        "--background": "oklch(0.97 0.02 30)",
        "--foreground": "oklch(0.15 0 0)",
        "--primary": "oklch(0.62 0.22 30)",
        "--primary-foreground": "oklch(1 0 0)",
        "--secondary": "oklch(0.94 0.02 30)",
        "--secondary-foreground": "oklch(0.15 0 0)",
      },
    },
  },
  {
    id: "perpetuity",
    name: "Perpetuity",
    colors: ["#06b6d4", "#0891b2", "#0e7490"],
    theme: {
      variables: {
        "--background": "oklch(0.98 0.01 200)",
        "--foreground": "oklch(0.15 0 0)",
        "--primary": "oklch(0.65 0.18 200)",
        "--primary-foreground": "oklch(1 0 0)",
        "--secondary": "oklch(0.95 0.01 200)",
        "--secondary-foreground": "oklch(0.15 0 0)",
      },
    },
  },
  {
    id: "tangerine",
    name: "Tangerine",
    colors: ["#f97316", "#fb923c", "#fdba74"],
    theme: {
      variables: {
        "--background": "oklch(0.98 0.02 40)",
        "--foreground": "oklch(0.15 0 0)",
        "--primary": "oklch(0.68 0.20 40)",
        "--primary-foreground": "oklch(1 0 0)",
        "--secondary": "oklch(0.94 0.02 40)",
        "--secondary-foreground": "oklch(0.15 0 0)",
      },
    },
  },
  {
    id: "bold-tech",
    name: "Bold Tech",
    colors: ["#7c3aed", "#8b5cf6", "#a78bfa"],
    theme: {
      variables: {
        "--background": "oklch(0.12 0.02 280)",
        "--foreground": "oklch(0.95 0.01 280)",
        "--primary": "oklch(0.58 0.25 280)",
        "--primary-foreground": "oklch(1 0 0)",
        "--secondary": "oklch(0.22 0.02 280)",
        "--secondary-foreground": "oklch(0.95 0.01 280)",
      },
    },
  },
  {
    id: "supabase",
    name: "Supabase",
    colors: ["#3ecf8e", "#10b981", "#06b6d4"],
    theme: {
      variables: {
        "--background": "oklch(0.15 0.01 180)",
        "--foreground": "oklch(0.95 0.01 180)",
        "--primary": "oklch(0.70 0.18 165)",
        "--primary-foreground": "oklch(0.15 0.01 180)",
        "--secondary": "oklch(0.25 0.02 180)",
        "--secondary-foreground": "oklch(0.95 0.01 180)",
      },
    },
  },
  {
    id: "claymorphism",
    name: "Claymorphism",
    colors: ["#6366f1", "#8b5cf6", "#ec4899"],
    theme: {
      variables: {
        "--background": "oklch(0.96 0.01 280)",
        "--foreground": "oklch(0.20 0 0)",
        "--primary": "oklch(0.58 0.22 280)",
        "--primary-foreground": "oklch(1 0 0)",
        "--secondary": "oklch(0.92 0.01 280)",
        "--secondary-foreground": "oklch(0.20 0 0)",
      },
    },
  },
];

