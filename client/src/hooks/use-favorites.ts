import { useCallback, useSyncExternalStore } from "react";

// Favourite font ids, kept in this browser and shared by every page and tab.
const KEY = "xfontat-favorites";
const EMPTY: ReadonlySet<string> = new Set();
const listeners = new Set<() => void>();
let current: Set<string> | null = null;

function read(): Set<string> {
  try {
    const parsed: unknown = JSON.parse(localStorage.getItem(KEY) ?? "[]");
    return new Set(Array.isArray(parsed) ? parsed.filter((id): id is string => typeof id === "string") : []);
  } catch {
    return new Set();
  }
}

function snapshot(): Set<string> {
  current ??= read();
  return current;
}

function onStorage(event: StorageEvent) {
  if (event.key !== KEY && event.key !== null) return;
  current = null;
  listeners.forEach((notify) => notify());
}

function subscribe(notify: () => void) {
  if (listeners.size === 0) window.addEventListener("storage", onStorage);
  listeners.add(notify);
  return () => {
    listeners.delete(notify);
    if (listeners.size === 0) window.removeEventListener("storage", onStorage);
  };
}

type Update = (previous: Set<string>) => Set<string>;

export function useFavorites(): [Set<string>, (update: Update) => void] {
  const favorites = useSyncExternalStore(subscribe, snapshot, () => EMPTY as Set<string>);
  const setFavorites = useCallback((update: Update) => {
    current = update(snapshot());
    try {
      localStorage.setItem(KEY, JSON.stringify(Array.from(current)));
    } catch {
      // Storage is full or blocked: the choice still holds until the page closes.
    }
    listeners.forEach((notify) => notify());
  }, []);
  return [favorites, setFavorites];
}
