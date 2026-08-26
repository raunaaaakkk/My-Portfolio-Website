import { useCallback, useEffect, useState } from "react";

const STORAGE_KEY = "raunak-portfolio-theme"; // "dark" | "light" | "system"

function getSystemTheme() {
  return window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
}

function resolveTheme(pref) {
  return pref === "system" ? getSystemTheme() : pref;
}

export function useTheme() {
  const [preference, setPreference] = useState(() => {
    if (typeof window === "undefined") return "dark";
    return localStorage.getItem(STORAGE_KEY) || "dark";
  });

  const applyTheme = useCallback((pref) => {
    const resolved = resolveTheme(pref);
    const root = document.documentElement;
    root.classList.remove("dark", "light");
    root.classList.add(resolved);
  }, []);

  useEffect(() => {
    applyTheme(preference);
    localStorage.setItem(STORAGE_KEY, preference);
  }, [preference, applyTheme]);

  useEffect(() => {
    if (preference !== "system") return undefined;
    const mq = window.matchMedia("(prefers-color-scheme: dark)");
    const listener = () => applyTheme("system");
    mq.addEventListener("change", listener);
    return () => mq.removeEventListener("change", listener);
  }, [preference, applyTheme]);

  const cycleTheme = useCallback(() => {
    setPreference((prev) => {
      if (prev === "dark") return "light";
      if (prev === "light") return "system";
      return "dark";
    });
  }, []);

  return {
    preference,
    resolved: resolveTheme(preference),
    setPreference,
    cycleTheme,
  };
}

export default useTheme;
