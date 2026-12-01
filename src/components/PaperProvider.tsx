"use client";

import React, { createContext, useCallback, useContext, useEffect, useSyncExternalStore } from "react";

export type PaperStock = "newsprint" | "white" | "evening";

const ORDER: PaperStock[] = ["newsprint", "white", "evening"];
const STORAGE_KEY = "daily-staff-paper-v3";
const CHANGE_EVENT = "daily-staff-paper-change";

interface PaperContextValue {
  paper: PaperStock;
  cyclePaper: () => void;
  setPaper: (next: PaperStock) => void;
}

const PaperContext = createContext<PaperContextValue>({
  paper: "newsprint",
  cyclePaper: () => {},
  setPaper: () => {},
});

function subscribePaper(callback: () => void) {
  window.addEventListener("storage", callback);
  window.addEventListener(CHANGE_EVENT, callback);
  return () => {
    window.removeEventListener("storage", callback);
    window.removeEventListener(CHANGE_EVENT, callback);
  };
}

function getPaperSnapshot(): PaperStock {
  try {
    const val = window.localStorage.getItem(STORAGE_KEY);
    if (val === "newsprint" || val === "white" || val === "evening") {
      return val;
    }
  } catch {
    // Ignore storage read errors
  }
  return "newsprint";
}

function getServerPaperSnapshot(): PaperStock {
  return "newsprint";
}

export function PaperProvider({ children }: { children: React.ReactNode }) {
  const paper = useSyncExternalStore(
    subscribePaper,
    getPaperSnapshot,
    getServerPaperSnapshot
  );

  useEffect(() => {
    document.documentElement.dataset.paper = paper;
  }, [paper]);

  const setPaper = useCallback((next: PaperStock) => {
    try {
      window.localStorage.setItem(STORAGE_KEY, next);
      document.documentElement.dataset.paper = next;
      window.dispatchEvent(new Event(CHANGE_EVENT));
    } catch {
      // Ignore storage write errors
    }
  }, []);

  const cyclePaper = useCallback(() => {
    const idx = ORDER.indexOf(paper);
    const next = ORDER[(idx + 1) % ORDER.length];
    setPaper(next);
  }, [paper, setPaper]);

  return (
    <PaperContext.Provider value={{ paper, cyclePaper, setPaper }}>
      {children}
    </PaperContext.Provider>
  );
}

export function usePaper() {
  return useContext(PaperContext);
}
