"use client";

import type { GameSession } from "@/game/types/game";

const CURRENT_KEY = "bizlab_pixel_current_session";
const HISTORY_KEY = "bizlab_pixel_history";
const SEEN_KEY = "bizlab_seen_scenario_signatures";
const TUTORIAL_KEY = "bizlab_tutorial_completed";
const SETTINGS_KEY = "bizlab_pixel_settings";

type GameSettings = {
  animations: boolean;
  sound: boolean;
};

function canUseStorage() {
  return typeof window !== "undefined" && typeof window.localStorage !== "undefined";
}

function readJson<T>(key: string, fallback: T): T {
  if (!canUseStorage()) return fallback;
  try {
    const raw = localStorage.getItem(key);
    if (!raw) return fallback;
    return JSON.parse(raw) as T;
  } catch {
    localStorage.removeItem(key);
    return fallback;
  }
}

function isGameSession(value: unknown): value is GameSession {
  if (!value || typeof value !== "object") return false;
  const session = value as Partial<GameSession>;
  return session.schemaVersion === 2 && typeof session.seed === "string" && Array.isArray(session.generatedScenarios);
}

export function loadCurrentSession() {
  const session = readJson<GameSession | null>(CURRENT_KEY, null);
  return isGameSession(session) ? session : null;
}

export function saveCurrentSession(session: GameSession) {
  if (!canUseStorage()) return;
  localStorage.setItem(CURRENT_KEY, JSON.stringify({ ...session, updatedAt: new Date().toISOString() }));
}

export function clearCurrentGameSession() {
  if (!canUseStorage()) return;
  localStorage.removeItem(CURRENT_KEY);
}

export function loadGameHistory() {
  return readJson<GameSession[]>(HISTORY_KEY, []).filter(isGameSession);
}

export function saveCompletedSession(session: GameSession) {
  if (!canUseStorage()) return;
  const history = loadGameHistory().filter((item) => item.sessionId !== session.sessionId);
  localStorage.setItem(HISTORY_KEY, JSON.stringify([session, ...history].slice(0, 20)));
  saveSeenScenarioSignatures([...loadSeenScenarioSignatures(), ...session.generatedScenarioSignatures].slice(-250));
}

export function deleteHistorySession(sessionId: string) {
  if (!canUseStorage()) return;
  localStorage.setItem(HISTORY_KEY, JSON.stringify(loadGameHistory().filter((item) => item.sessionId !== sessionId)));
}

export function clearGameHistory() {
  if (!canUseStorage()) return;
  localStorage.removeItem(HISTORY_KEY);
}

export function loadSeenScenarioSignatures() {
  return readJson<string[]>(SEEN_KEY, []);
}

export function saveSeenScenarioSignatures(signatures: string[]) {
  if (!canUseStorage()) return;
  localStorage.setItem(SEEN_KEY, JSON.stringify([...new Set(signatures)].slice(-250)));
}

export function loadTutorialCompleted() {
  return readJson<boolean>(TUTORIAL_KEY, false);
}

export function saveTutorialCompleted(value: boolean) {
  if (!canUseStorage()) return;
  localStorage.setItem(TUTORIAL_KEY, JSON.stringify(value));
}

export function loadGameSettings(): GameSettings {
  return readJson<GameSettings>(SETTINGS_KEY, { animations: true, sound: false });
}

export function saveGameSettings(settings: GameSettings) {
  if (!canUseStorage()) return;
  localStorage.setItem(SETTINGS_KEY, JSON.stringify(settings));
}
