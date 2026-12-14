"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import TownMap from "@/components/demo/TownMap";
import { useDemo } from "@/components/demo/DemoProvider";
import { BUYABLE_PLOT_COUNT, HOME_COST, TOWN_PLACES, WORLD_PLOTS, type TownPlaceId, type WorldPlotId } from "@/lib/demo";
import { rewards } from "@/lib/rewards";

type Selection = { kind: "plot"; id: WorldPlotId } | { kind: "place"; id: TownPlaceId };

export default function WorldPage() {
  const { progress, claimPlot, buildHome, setRentListed } = useDemo();
  const [selection, setSelection] = useState<Selection | null>(null);
  const detailsRef = useRef<HTMLElement>(null);
  const triggerRef = useRef<HTMLElement | null>(null);
  const plot = selection?.kind === "plot" ? WORLD_PLOTS.find((item) => item.id === selection.id) : undefined;
  const place = selection?.kind === "place" ? TOWN_PLACES.find((item) => item.id === selection.id) : undefined;
  const owned = plot ? progress.ownedPlots[plot.id] : undefined;
  const missingCoins = plot ? Math.max(0, (owned ? HOME_COST : plot.price) - progress.coins) : 0;
  const gamesNeeded = Math.ceil(missingCoins / rewards[0].coins);
  const name = place?.name ?? plot?.name;

  useEffect(() => {
    if (!selection) return;
    detailsRef.current?.focus();
    function handleEscape(event: KeyboardEvent) {
      if (event.key === "Escape") closeDetails();
    }
    window.addEventListener("keydown", handleEscape);
    return () => window.removeEventListener("keydown", handleEscape);
  }, [selection]);

  function selectPlot(id: WorldPlotId) {
    if (document.activeElement instanceof HTMLElement) triggerRef.current = document.activeElement;
    setSelection({ kind: "plot", id });
  }

  function selectPlace(id: TownPlaceId) {
    if (document.activeElement instanceof HTMLElement) triggerRef.current = document.activeElement;
    setSelection({ kind: "place", id });
  }

  function closeDetails() {
    setSelection(null);
    window.requestAnimationFrame(() => triggerRef.current?.focus());
  }

  return <div className="world-page">
    <TownMap
      ownedPlots={progress.ownedPlots}
      selectedPlot={selection?.kind === "plot" ? selection.id : null}
      selectedPlace={selection?.kind === "place" ? selection.id : null}
      onSelect={selectPlot}
      onSelectPlace={selectPlace}
    />
    <div className="world-map-status" aria-label={`${Object.keys(progress.ownedPlots).length} plots owned, ${BUYABLE_PLOT_COUNT} open plots`}>
      <span>Select a plot or town place</span>
      <strong>{Object.keys(progress.ownedPlots).length} owned · {BUYABLE_PLOT_COUNT} open</strong>
    </div>
    {selection && name && <aside ref={detailsRef} className="world-side-card" role="dialog" aria-modal="false" aria-label={`${name} details`} tabIndex={-1}>
      <div className="world-detail-head">
        <span>Town details</span>
        <button type="button" aria-label="Close details" onClick={closeDetails}>×</button>
      </div>
      <div className="world-detail-body">
        <div className="world-balance"><span aria-hidden="true">✦</span><strong>{progress.coins}</strong><span>Solo Coins</span></div>
        <p className="world-plot-kicker">{place ? "Town place" : "Selected plot"}</p>
        <h2>{name}</h2>
        {place ? <>
          <p>{place.description}</p>
          <div className="world-home-status"><span aria-hidden="true">✦</span>Explore the town</div>
          <p className="world-hint">This place is part of the world preview. More activities can open here later.</p>
        </> : plot && !owned && plot.kind === "rental" ? <>
          <p>This example home is available to rent. Rental bookings will open when the multiplayer backend is connected.</p>
          <div className="world-home-status"><span aria-hidden="true">⌂</span>Available for rent</div>
          <Link className="button button-primary" href={`/chat?neighbor=${encodeURIComponent(plot.id)}`}>Say hi to the host</Link>
          <p className="world-hint">Chat messages stay in this browser until real messaging is connected.</p>
        </> : plot && !owned && plot.kind === "neighbor" ? <>
          <p>Introduce yourself to this neighbor in the chat section.</p>
          <div className="world-home-status"><span aria-hidden="true">⌂</span>Neighbor’s home</div>
          <Link className="button button-primary" href={`/chat?neighbor=${encodeURIComponent(plot.id)}`}>Say hi in chat</Link>
          <p className="world-hint">This is a sample profile. No real person receives demo messages.</p>
        </> : plot && !owned && plot.kind === "cafe" ? <>
          <p>The town café is a shared place in this neighborhood. Look for an open plot nearby to make your own home.</p>
          <div className="world-home-status"><span aria-hidden="true">☕</span>Town café</div>
        </> : plot && !owned && plot.kind === "store" ? <>
          <p>A small store sits near the homes. Shopping here is part of the town preview.</p>
          <div className="world-home-status"><span aria-hidden="true">⌂</span>Neighborhood store</div>
        </> : plot && !owned ? <>
          <p>This open plot could be yours. Buy the land, then build a home when you have enough Solo Coins.</p>
          <div className="world-price-row"><span>Land price</span><strong>✦ {plot.price}</strong></div>
          <button className="button button-primary" type="button" onClick={() => claimPlot(plot.id)} disabled={missingCoins > 0}>{missingCoins > 0 ? `Need ${missingCoins} more Solo Coins` : "Buy this plot"}</button>
          {missingCoins > 0 && <p className="world-hint">You have {progress.coins} Solo Coins. Finish {gamesNeeded} chess {gamesNeeded === 1 ? "game" : "games"} to afford this plot.</p>}
        </> : plot && owned && !owned.homeBuilt ? <>
          <p>This land is yours. Build a home here to give your corner of town a place to stay.</p>
          <div className="world-price-row"><span>Home cost</span><strong>✦ {HOME_COST}</strong></div>
          <button className="button button-primary" type="button" onClick={() => buildHome(plot.id)} disabled={missingCoins > 0}>{missingCoins > 0 ? `Need ${missingCoins} more Solo Coins` : "Build your home"}</button>
          {missingCoins > 0 && <p className="world-hint">You have {progress.coins} Solo Coins. Finish {gamesNeeded} chess {gamesNeeded === 1 ? "game" : "games"} to build here.</p>}
        </> : plot && owned ? <>
          <p>Your home is part of the town. You can mark it as available for rent in this demo.</p>
          <div className="world-home-status"><span aria-hidden="true">⌂</span>{owned.listedForRent ? "Listed for rent" : "Your home is ready"}</div>
          <button className={`button ${owned.listedForRent ? "button-outline" : "button-primary"}`} type="button" onClick={() => setRentListed(plot.id, !owned.listedForRent)}>{owned.listedForRent ? "Remove rental listing" : "List home for rent"}</button>
          <p className="world-hint">Rental listings are a preview. Other people cannot book a home yet.</p>
        </> : null}
        <Link className="world-back-link" href="/play">← Play chess</Link>
        <p className="demo-fine-print">Demo progress is saved only in this browser.</p>
      </div>
    </aside>}
  </div>;
}
