import { useEffect, useState } from "react";
import { useTheme } from "../components/theme-provider";

/**
 * Static fallbacks so charts still render before the stylesheet is parsed
 * (or in non-browser environments such as tests).
 */
export const THEME_COLOR_FALLBACKS = {
  "--chart-foreground": "#171717",
  "--chart-primary": "#15803d",
  "--chart-muted-foreground": "#5c5c5c",
  "--chart-border": "#d4d4d4",
  "--chart-1": "#f97316",
  "--chart-2": "#0d9488",
  "--chart-3": "#eab308",
  "--chart-4": "#a855f7",
  "--chart-5": "#3b82f6",
  "--chart-area": "rgba(21, 128, 61, 0.18)",
};

let canvasContext;

const getCanvasContext = () => {
  if (typeof document === "undefined") return null;
  if (!canvasContext) {
    canvasContext = document.createElement("canvas").getContext("2d");
  }
  return canvasContext;
};

/**
 * Canvas/Chart.js cannot interpolate modern CSS color functions like
 * `oklch()`, so normalize whatever the stylesheet resolved to a plain
 * rgb/rgba string using the browser's own color parser.
 */
export const normalizeColor = (value, fallback) => {
  if (!value) return fallback;
  try {
    const ctx = getCanvasContext();
    if (!ctx) return fallback;
    ctx.fillStyle = "#010203";
    ctx.fillStyle = value;
    const normalized = ctx.fillStyle;
    return normalized === "#010203" ? fallback : normalized;
  } catch {
    return fallback;
  }
};

export const getThemeColor = (token, fallback) => {
  const safeFallback = fallback || THEME_COLOR_FALLBACKS[token] || "#000000";
  if (typeof window === "undefined") return safeFallback;
  const raw = getComputedStyle(document.documentElement)
    .getPropertyValue(token)
    .trim();
  return normalizeColor(raw, safeFallback);
};

const readThemeColors = () => ({
  foreground: getThemeColor("--chart-foreground"),
  primary: getThemeColor("--chart-primary"),
  mutedForeground: getThemeColor("--chart-muted-foreground"),
  border: getThemeColor("--chart-border"),
  chartArea: getThemeColor("--chart-area"),
  chart: [
    getThemeColor("--chart-1"),
    getThemeColor("--chart-2"),
    getThemeColor("--chart-3"),
    getThemeColor("--chart-4"),
    getThemeColor("--chart-5"),
  ],
});

/**
 * Resolved theme colors for charting libraries. Recomputes whenever the
 * resolved theme changes so charts re-render with the correct palette.
 */
export const useThemeColors = () => {
  const { resolvedTheme } = useTheme();
  const [colors, setColors] = useState(readThemeColors);

  useEffect(() => {
    setColors(readThemeColors());
  }, [resolvedTheme]);

  return colors;
};
