import { useEffect, useState } from "react";
import {
  defaultAppearance,
  readAppearance,
  storageKey,
  type Appearance,
} from "./model";

export function useAppearance() {
  const [appearance, setAppearance] = useState(readAppearance);
  const [storageError, setStorageError] = useState(false);

  useEffect(() => {
    const root = document.documentElement;
    root.dataset.theme = appearance.theme;
    root.dataset.accent = appearance.accent;
    root.dataset.detail = appearance.detail;
  }, [appearance]);

  function updateAppearance(next: Appearance) {
    setAppearance(next);
    try {
      localStorage.setItem(storageKey, JSON.stringify(next));
      setStorageError(false);
    } catch {
      setStorageError(true);
    }
  }

  return {
    appearance,
    updateAppearance,
    resetAppearance: () => updateAppearance(defaultAppearance),
    storageError,
  };
}
