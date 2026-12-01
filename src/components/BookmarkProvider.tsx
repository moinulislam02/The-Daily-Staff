"use client";

import React, { createContext, useContext, useCallback, useMemo, useSyncExternalStore } from "react";

interface BookmarkContextValue {
  savedSlugs: string[];
  toggleBookmark: (slug: string) => void;
  isBookmarked: (slug: string) => boolean;
  hydrated: boolean;
}

const BookmarkContext = createContext<BookmarkContextValue>({
  savedSlugs: [],
  toggleBookmark: () => {},
  isBookmarked: () => false,
  hydrated: false,
});

const STORAGE_KEY = "daily-staff-bookmarks";
const CHANGE_EVENT = "daily-staff-bookmarks-change";

function subscribeBookmarks(callback: () => void) {
  window.addEventListener("storage", callback);
  window.addEventListener(CHANGE_EVENT, callback);
  return () => {
    window.removeEventListener("storage", callback);
    window.removeEventListener(CHANGE_EVENT, callback);
  };
}

function getBookmarksSnapshot(): string {
  try {
    return window.localStorage.getItem(STORAGE_KEY) ?? "[]";
  } catch {
    return "[]";
  }
}

function getServerBookmarksSnapshot(): string {
  return "[]";
}

function subscribeHydrated() {
  return () => {};
}

export function BookmarkProvider({ children }: { children: React.ReactNode }) {
  const raw = useSyncExternalStore(
    subscribeBookmarks,
    getBookmarksSnapshot,
    getServerBookmarksSnapshot
  );
  const hydrated = useSyncExternalStore(
    subscribeHydrated,
    () => true,
    () => false
  );

  const savedSlugs = useMemo(() => {
    try {
      const parsed = JSON.parse(raw);
      if (Array.isArray(parsed)) {
        return parsed.filter((s): s is string => typeof s === "string");
      }
    } catch {
      // Ignore malformed storage
    }
    return [];
  }, [raw]);

  const toggleBookmark = useCallback((slug: string) => {
    let current: string[] = [];
    try {
      const existing = JSON.parse(window.localStorage.getItem(STORAGE_KEY) ?? "[]");
      if (Array.isArray(existing)) {
        current = existing.filter((s): s is string => typeof s === "string");
      }
    } catch {
      current = [];
    }
    const next = current.includes(slug)
      ? current.filter((s) => s !== slug)
      : [slug, ...current];
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
      window.dispatchEvent(new Event(CHANGE_EVENT));
    } catch {
      // Ignore storage quota errors
    }
  }, []);

  const isBookmarked = useCallback(
    (slug: string) => savedSlugs.includes(slug),
    [savedSlugs]
  );

  return (
    <BookmarkContext.Provider value={{ savedSlugs, toggleBookmark, isBookmarked, hydrated }}>
      {children}
    </BookmarkContext.Provider>
  );
}

export function useBookmarks() {
  return useContext(BookmarkContext);
}
