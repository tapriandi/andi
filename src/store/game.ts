"use client";

import { create } from "zustand";
import { act, initialGame, parseSave, serializeSave, SAVE_KEY, type Action, type GameData } from "../game/farming";

export type GameEffect = { id: number; kind: Action["type"]; label: string };
type Store = {
  data: GameData; ready: boolean; selected: string | null; message: string; saveBlocked: boolean; effect: GameEffect | null;
  hydrate: () => void; select: (id: string | null) => void; dispatch: (action: Action) => void; clearEffect: (id: number) => void; reset: () => boolean;
};
export const useGame = create<Store>((set, get) => ({
  data: initialGame(), ready: false, selected: null, message: "Welcome home. Choose a plot to start growing.", saveBlocked: false, effect: null,
  hydrate() {
    if (get().ready) return;
    try {
      const raw = localStorage.getItem(SAVE_KEY);
      set({ data: raw ? parseSave(raw) : initialGame(), ready: true });
    } catch {
      set({ ready: true, saveBlocked: true, message: "Save unavailable or invalid. Original data preserved; this session will not autosave." });
    }
  },
  select(selected) { set({ selected }); },
  dispatch(action) {
    if (!get().ready) return;
    try {
      const result = act(get().data, action, Date.now());
      set({ ...result, effect: { id: Date.now(), kind: action.type, label: result.message.split(".")[0] } });
      if (!get().saveBlocked) {
        try { localStorage.setItem(SAVE_KEY, serializeSave(result.data)); }
        catch { set({ saveBlocked: true, message: `${result.message} Saving failed; keep this tab open to retain progress.` }); }
      }
    } catch (error) { set({ message: error instanceof Error ? error.message : "Action failed." }); }
  },
  clearEffect(id) { if (get().effect?.id === id) set({ effect: null }); },
  reset() {
    try {
      localStorage.removeItem(SAVE_KEY);
      set({ data: initialGame(), selected: null, ready: true, saveBlocked: false, effect: null, message: "New game started. Previous save removed." });
      return true;
    } catch {
      set({ message: "Could not remove the saved game. Nothing was reset." });
      return false;
    }
  },
}));
