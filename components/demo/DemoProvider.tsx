"use client";

import { createContext, useContext, useEffect, useState, useSyncExternalStore, type ReactNode } from "react";
import { useRouter } from "next/navigation";
import { DEMO_AUTH_EVENT, DEMO_AUTH_KEY, DEMO_PROGRESS_KEY, HOME_COST, WORLD_PLOTS, initialProgress, type DemoProgress, type OwnedPlot, type WorldPlotId } from "@/lib/demo";

type DemoContextValue = {
  progress: DemoProgress;
  earnCoins: (amount: number) => void;
  claimPlot: (id: WorldPlotId) => void;
  buildHome: (id: WorldPlotId) => void;
  setRentListed: (id: WorldPlotId, listed: boolean) => void;
  signOut: () => void;
};

const DemoContext = createContext<DemoContextValue | null>(null);
function subscribeAuth(callback: () => void) {
  window.addEventListener("storage", callback);
  window.addEventListener(DEMO_AUTH_EVENT, callback);
  return () => {
    window.removeEventListener("storage", callback);
    window.removeEventListener(DEMO_AUTH_EVENT, callback);
  };
}

function getClientAuth(): boolean | null {
  try {
    return localStorage.getItem(DEMO_AUTH_KEY) === "true";
  } catch {
    return false;
  }
}

const getServerAuth = (): boolean | null => null;

function readProgress(): DemoProgress {
  try {
    const saved = JSON.parse(localStorage.getItem(DEMO_PROGRESS_KEY) ?? "null") as (Partial<DemoProgress> & { plotOwned?: boolean; homeBuilt?: boolean }) | null;
    if (!saved) return initialProgress;
    const ownedPlots: DemoProgress["ownedPlots"] = {};
    for (const plot of WORLD_PLOTS) {
      const record = saved.ownedPlots?.[plot.id] as Partial<OwnedPlot> | undefined;
      if (plot.kind === "available" && record && typeof record === "object") {
        ownedPlots[plot.id] = { homeBuilt: record.homeBuilt === true, listedForRent: record.homeBuilt === true && record.listedForRent === true };
      }
    }
    // Carry the original single-plot demo purchase into the new map.
    if (saved.plotOwned === true && !ownedPlots.willow) {
      ownedPlots.willow = { homeBuilt: saved.homeBuilt === true, listedForRent: false };
    }
    return {
      coins: typeof saved.coins === "number" && Number.isFinite(saved.coins) ? Math.max(0, saved.coins) : 0,
      gamesCompleted: typeof saved.gamesCompleted === "number" && Number.isFinite(saved.gamesCompleted) ? Math.max(0, saved.gamesCompleted) : 0,
      ownedPlots,
    };
  } catch {
    return initialProgress;
  }
}

export function DemoProvider({ children }: { children: ReactNode }) {
  const router = useRouter();
  const signedIn = useSyncExternalStore(subscribeAuth, getClientAuth, getServerAuth);
  const [progress, setProgress] = useState<DemoProgress>(() => typeof window === "undefined" ? initialProgress : readProgress());

  useEffect(() => {
    if (signedIn === false) router.replace("/sign-in");
  }, [router, signedIn]);

  useEffect(() => {
    if (signedIn) localStorage.setItem(DEMO_PROGRESS_KEY, JSON.stringify(progress));
  }, [progress, signedIn]);

  function earnCoins(amount: number) {
    if (!Number.isFinite(amount) || amount <= 0) return;
    setProgress((current) => ({
      ...current,
      coins: current.coins + amount,
      gamesCompleted: current.gamesCompleted + 1,
    }));
  }

  function claimPlot(id: WorldPlotId) {
    const plot = WORLD_PLOTS.find((item) => item.id === id);
    if (!plot) return;
    setProgress((current) => plot.kind !== "available" || current.ownedPlots[id] || current.coins < plot.price
      ? current
      : { ...current, coins: current.coins - plot.price, ownedPlots: { ...current.ownedPlots, [id]: { homeBuilt: false, listedForRent: false } } });
  }

  function buildHome(id: WorldPlotId) {
    setProgress((current) => !current.ownedPlots[id] || current.ownedPlots[id].homeBuilt || current.coins < HOME_COST
      ? current
      : { ...current, coins: current.coins - HOME_COST, ownedPlots: { ...current.ownedPlots, [id]: { homeBuilt: true, listedForRent: false } } });
  }

  function setRentListed(id: WorldPlotId, listed: boolean) {
    setProgress((current) => !current.ownedPlots[id]?.homeBuilt
      ? current
      : { ...current, ownedPlots: { ...current.ownedPlots, [id]: { homeBuilt: true, listedForRent: listed } } });
  }

  function signOut() {
    localStorage.removeItem(DEMO_AUTH_KEY);
    window.dispatchEvent(new Event(DEMO_AUTH_EVENT));
    router.replace("/sign-in");
  }

  if (!signedIn) return <div className="demo-loading" role="status">Opening your world…</div>;

  return <DemoContext.Provider value={{ progress, earnCoins, claimPlot, buildHome, setRentListed, signOut }}>{children}</DemoContext.Provider>;
}

export function useDemo() {
  const context = useContext(DemoContext);
  if (!context) throw new Error("useDemo must be used inside DemoProvider");
  return context;
}
