"use client";

import {
  createContext,
  useContext,
  useEffect,
  useMemo,
  useState,
  ReactNode,
} from "react";
import { ShowroomItem } from "@/type/showroom";

type ShowroomContextType = {
  savedLooks: ShowroomItem[];
  saveLook: (item: ShowroomItem) => void;
  removeLook: (id: number) => void;
  isSaved: (id: number) => boolean;
};

const ShowroomContext = createContext<ShowroomContextType | null>(null);

type Props = {
  children: ReactNode;
};

export function ShowroomProvider({ children }: Props) {
  const [savedLooks, setSavedLooks] = useState<ShowroomItem[]>([]);

  useEffect(() => {
    const stored = localStorage.getItem("showroom_saved_looks");
    if (stored) {
      try {
        setSavedLooks(JSON.parse(stored));
      } catch {
        setSavedLooks([]);
      }
    }
  }, []);

  useEffect(() => {
    localStorage.setItem("showroom_saved_looks", JSON.stringify(savedLooks));
  }, [savedLooks]);

  const saveLook = (item: ShowroomItem) => {
    setSavedLooks((prev) => {
      const exists = prev.some((look) => look.id === item.id);
      if (exists) return prev;
      return [item, ...prev];
    });
  };

  const removeLook = (id: number) => {
    setSavedLooks((prev) => prev.filter((item) => item.id !== id));
  };

  const isSaved = (id: number) => {
    return savedLooks.some((item) => item.id === id);
  };

  const value = useMemo(
    () => ({
      savedLooks,
      saveLook,
      removeLook,
      isSaved,
    }),
    [savedLooks]
  );

  return (
    <ShowroomContext.Provider value={value}>
      {children}
    </ShowroomContext.Provider>
  );
}

export function useShowroom() {
  const context = useContext(ShowroomContext);

  if (!context) {
    throw new Error("useShowroom must be used within ShowroomProvider");
  }

  return context;
}