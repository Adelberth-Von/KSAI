"use client";

import type { SimulationSession } from "@/types/simulation";

export const CURRENT_SESSION_KEY = "bizlab_current_session";
export const HISTORY_KEY = "bizlab_simulation_history";
export const SKIP_TUTORIAL_KEY = "bizlab_skip_tutorial";

function readJson<T>(key: string, fallback: T): T {
  if (typeof window === "undefined") return fallback;
  try {
    const raw = localStorage.getItem(key);
    if (!raw) return fallback;
    return JSON.parse(raw) as T;
  } catch {
    localStorage.removeItem(key);
    return fallback;
  }
}

export const getCurrentSession = () =>
  readJson<SimulationSession | null>(CURRENT_SESSION_KEY, null);

export const saveCurrentSession = (session: SimulationSession) => {
  if (typeof window === "undefined") return;
  localStorage.setItem(CURRENT_SESSION_KEY, JSON.stringify(session));
};

export const clearCurrentSession = () => {
  if (typeof window === "undefined") return;
  localStorage.removeItem(CURRENT_SESSION_KEY);
};

export const getHistory = () => readJson<SimulationSession[]>(HISTORY_KEY, []);

export const saveToHistory = (session: SimulationSession) => {
  if (typeof window === "undefined") return;
  const next = [session, ...getHistory().filter((item) => item.id !== session.id)];
  localStorage.setItem(HISTORY_KEY, JSON.stringify(next));
};

export const deleteHistoryItem = (id: string) => {
  if (typeof window === "undefined") return;
  localStorage.setItem(HISTORY_KEY, JSON.stringify(getHistory().filter((item) => item.id !== id)));
};

export const clearHistory = () => {
  if (typeof window === "undefined") return;
  localStorage.removeItem(HISTORY_KEY);
};

export const getSkipTutorial = () => readJson<boolean>(SKIP_TUTORIAL_KEY, false);

export const setSkipTutorial = (value: boolean) => {
  if (typeof window === "undefined") return;
  localStorage.setItem(SKIP_TUTORIAL_KEY, JSON.stringify(value));
};
