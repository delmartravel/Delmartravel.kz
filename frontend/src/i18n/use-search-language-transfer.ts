"use client";

import { useEffect, type Dispatch, type SetStateAction } from "react";
import type { TourSearchState } from "@/features/search/types";

const storageKey = "delmar:search-language-transfer";
export const transferSearchEvent = "delmar:transfer-search";

export function useSearchLanguageTransfer(state: TourSearchState, setState: Dispatch<SetStateAction<TourSearchState>>) {
  useEffect(() => {
    try {
      const saved = sessionStorage.getItem(storageKey);
      if (!saved) return;
      sessionStorage.removeItem(storageKey);
      const { at, state: restored } = JSON.parse(saved, (key, value) =>
        (key === "from" || key === "to") && typeof value === "string" ? new Date(value) : value,
      ) as { at: number; state: TourSearchState };
      if (Date.now() - at < 60_000 && restored?.departureDates && restored?.tourists && Array.isArray(restored.hotelIds)) {
        setState(restored);
      }
    } catch {
      // The form remains usable if session storage is disabled or unreadable.
    }
  }, [setState]);

  useEffect(() => {
    const save = () => {
      try {
        sessionStorage.setItem(storageKey, JSON.stringify({ at: Date.now(), state }));
      } catch {
        // A language switch still works without restoring filters.
      }
    };
    window.addEventListener(transferSearchEvent, save);
    return () => window.removeEventListener(transferSearchEvent, save);
  }, [state]);
}
