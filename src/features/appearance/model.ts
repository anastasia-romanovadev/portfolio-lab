export type Theme = "system" | "light" | "dark";
export type Accent = "teal" | "graphite";
export type Detail = "ochre" | "teal";
export type Appearance = { theme: Theme; accent: Accent; detail: Detail };

export const storageKey = "portfolio-appearance";
export const defaultAppearance: Appearance = {
  theme: "system",
  accent: "teal",
  detail: "ochre",
};

export function readAppearance(): Appearance {
  try {
    const value: unknown = JSON.parse(
      localStorage.getItem(storageKey) ?? "null",
    );
    if (!value || typeof value !== "object") return defaultAppearance;
    return {
      theme:
        "theme" in value && (value.theme === "light" || value.theme === "dark")
          ? value.theme
          : "system",
      accent:
        "accent" in value && value.accent === "graphite" ? "graphite" : "teal",
      detail: "detail" in value && value.detail === "teal" ? "teal" : "ochre",
    };
  } catch {
    // Invalid JSON or blocked browser storage must not prevent the page from opening.
    return defaultAppearance;
  }
}
