import { create } from "zustand";
import type { SectionName } from "./types";

type ActiveSectionStore = {
  activeSection: SectionName;
  setActiveSection: (section: SectionName) => void;
  timeOfLastClick: number;
  setTimeOfLastClick: (time: number) => void;
};

export const useActiveSectionStore = create<ActiveSectionStore>()((set) => ({
  activeSection: "Home",
  setActiveSection: (activeSection) => set(() => ({ activeSection })),
  timeOfLastClick: 0,
  setTimeOfLastClick: (time) => set(() => ({ timeOfLastClick: time })),
}));

export type Theme = "light" | "dark";

type ThemeStore = {
  theme: Theme;
  setTheme: (theme: Theme) => void;
};

export const useThemeStore = create<ThemeStore>()((set) => ({
  theme: "light",
  setTheme: (theme) => set(() => ({ theme })),
}));
