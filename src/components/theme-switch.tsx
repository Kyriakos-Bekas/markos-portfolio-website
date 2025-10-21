"use client";

import { useEffect } from "react";
import { BsMoon, BsSun } from "react-icons/bs";
import { type Theme, useThemeStore } from "~/src/lib/stores";

export default function ThemeSwitch() {
  const { theme, setTheme } = useThemeStore();

  const handleToggleTheme = (theme: Theme) => {
    setTheme(theme);
    window.localStorage.setItem("theme", theme);
    document.documentElement.classList.toggle("dark");
  };

  useEffect(() => {
    const localTheme = window.localStorage.getItem("theme") as Theme | null;

    if (localTheme) {
      setTheme(localTheme);

      if (localTheme === "dark") {
        document.documentElement.classList.add("dark");
      }
    } else if (window.matchMedia("(prefers-color-scheme: dark)").matches) {
      setTheme("dark");
      document.documentElement.classList.add("dark");
    }
  }, []);

  return (
    <button
      className='fixed bottom-5 right-5 bg-white size-12 bg-opacity-80 backdrop-blur-[0.5rem] border border-white border-opacity-40 shadow-2xl rounded-full flex items-center justify-center hover:scale-[1.15] active:scale-105 transition-all dark:bg-gray-950 cursor-pointer'
      onClick={() => handleToggleTheme(theme === "light" ? "dark" : "light")}>
      {theme === "light" ? <BsSun /> : <BsMoon />}
    </button>
  );
}
