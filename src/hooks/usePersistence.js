/**
 * usePersistence
 *
 * Thin wrapper around the localStorage read/write already in useStore.
 * Exported separately so components can call saveSystem() with feedback,
 * and so the restore logic is documented in one place.
 *
 * Storage key:  'bundle-builder:selections'
 * Shape stored: { [productId]: { [variantId | '__default']: qty } }
 *
 * Restore flow:
 *   1. useStore calls loadSelections() on first render (useState initialiser).
 *   2. If a saved blob exists in localStorage it is parsed and used as initial state.
 *   3. If nothing is saved, seedSelections from products.js is used instead.
 *   4. Every qty change calls saveSelections() automatically — no manual save needed
 *      for the auto-persist requirement.
 *   5. "Save my system for later" calls saveSystem() from useStore, which calls
 *      saveSelections() once more and triggers the toast here for user feedback.
 */

import { useState, useCallback } from "react";

export const STORAGE_KEY = "bundle-builder:selections";

/** Read raw selections from localStorage. Returns null if absent or corrupt. */
export function readFromStorage() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return null;
    return JSON.parse(raw);
  } catch (err) {
    console.log({err});
    return null;
  }
}

/** Write selections to localStorage. Silently swallows quota errors. */
export function writeToStorage(selections) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(selections));
  } catch (err) {
    console.log({err});
  }
}

/** Clear saved system from localStorage. */
export function clearStorage() {
  try {
    localStorage.removeItem(STORAGE_KEY);
  } catch (err) {
    console.log({err});
  }
}

/**
 * Hook that manages the "saved" toast state.
 * Returns { saved, triggerSave } — wire triggerSave to the button,
 * show a toast when saved === true.
 */
export function useSaveToast() {
  const [saved, setSaved] = useState(false);
  const [timerId, setTimerId] = useState(null);

  const triggerSave = useCallback(() => {
    setSaved(true);
    // Clear any existing timer so rapid clicks reset the timeout
    if (timerId) clearTimeout(timerId);
    const id = setTimeout(() => setSaved(false), 3000);
    setTimerId(id);
  }, [timerId]);

  return { saved, triggerSave };
}
