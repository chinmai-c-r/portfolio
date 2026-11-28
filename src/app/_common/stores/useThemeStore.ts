import { create } from "zustand";
import { persist, createJSONStorage } from "zustand/middleware";

export const THEME_COLORS = [
  "zinc",
  "gray",
  "rose",
  "orange",
  "green",
  "blue",
  "cyan",
  "yellow",
  "violet",
] as const;

export type ThemeColor = (typeof THEME_COLORS)[number];

const REMOVED_THEME_COLORS = new Set([
  "slate",
  "stone",
  "red",
  "teal",
  "neutral",
]);

export function normalizeThemeColor(color: string): ThemeColor {
  if ((THEME_COLORS as readonly string[]).includes(color)) {
    return color as ThemeColor;
  }
  if (color === "neutral") {
    return "zinc";
  }
  if (REMOVED_THEME_COLORS.has(color)) {
    return "yellow";
  }
  return "yellow";
}

type ThemeConfig = {
  baseMode: "light" | "dark" | "system";
  baseColor: ThemeColor;
  baseRadius: number;
  setBaseColor: (baseColor: ThemeConfig["baseColor"]) => void;
  setBaseMode: (baseMode: ThemeConfig["baseMode"]) => void;
  setBaseRadius: (baseRadius: ThemeConfig["baseRadius"]) => void;
};

export const useThemeStore = create(
  persist<ThemeConfig>(
    (set) => ({
      baseColor: "yellow",
      baseMode: "dark",
      baseRadius: 0.5,
      setBaseColor: (baseColor: ThemeConfig["baseColor"]) => set({ baseColor }),
      setBaseMode: (baseMode: ThemeConfig["baseMode"]) => set({ baseMode }),
      setBaseRadius: (baseRadius: ThemeConfig["baseRadius"]) =>
        set({ baseRadius }),
    }),
    {
      name: "them-config",
      storage: createJSONStorage(() => sessionStorage),
    }
  )
);
