"use client";

import { useRef, type CSSProperties } from "react";
import TownPlaceCard from "./TownPlaces";
import { TOWN_HEIGHT, TOWN_PLACES, TOWN_WIDTH, WORLD_PLOTS, type DemoProgress, type TownPlaceId, type WorldPlotId } from "@/lib/demo";

type Props = { ownedPlots: DemoProgress["ownedPlots"]; selectedPlot: WorldPlotId | null; selectedPlace: TownPlaceId | null; onSelect: (id: WorldPlotId) => void; onSelectPlace: (id: TownPlaceId) => void };
const mapScale = 0.8;

function PlotHome({ roof = "#E8806A" }: { roof?: string }) {
  return <svg viewBox="0 0 74 62" fill="none" aria-hidden="true">
    <path d="M10 25 37 5l27 20v32H10V25Z" fill="#FFF6E8" stroke="#3A2A1E" strokeWidth="2.5" strokeLinejoin="round" />
    <path d="m6 27 31-23 31 23" stroke={roof} strokeWidth="6" strokeLinecap="round" strokeLinejoin="round" />
    <path d="M30 36h14v21H30z" fill="#5FA8A0" stroke="#3A2A1E" strokeWidth="2" />
    <path d="M15 31h10v11H15zM49 31h10v11H49z" fill="#DDEFEA" stroke="#3A2A1E" strokeWidth="2" />
  </svg>;
}

function CafeArt() {
  return <svg viewBox="0 0 74 62" fill="none" aria-hidden="true">
    <rect x="9" y="24" width="56" height="32" rx="3" fill="#FFF6E8" stroke="#3A2A1E" strokeWidth="2.5" />
    <path d="M5 24h64l-6-16H11z" fill="#E8806A" stroke="#3A2A1E" strokeWidth="2.5" />
    <path d="M15 24v12m11-12v12m11-12v12m11-12v12m11-12v12" stroke="#E8806A" strokeWidth="8" />
    <path d="M21 39h20v17H21zM49 41h10v15H49z" fill="#DDEFEA" stroke="#3A2A1E" strokeWidth="2" />
  </svg>;
}

function StoreArt({ accent }: { accent: string }) {
  return <svg viewBox="0 0 74 62" fill="none" aria-hidden="true">
    <rect x="9" y="23" width="56" height="34" rx="3" fill="#FFF6E8" stroke="#3A2A1E" strokeWidth="2.5" />
    <path d="M6 24h62l-6-15H12z" fill={accent} stroke="#3A2A1E" strokeWidth="2.5" />
    <path d="M15 24v13m11-13v13m11-13v13m11-13v13m11-13v13" stroke={accent} strokeWidth="8" />
    <rect x="18" y="39" width="21" height="18" fill="#DDEFEA" stroke="#3A2A1E" strokeWidth="2" />
    <path d="M47 43h11v14H47z" fill="#5FA8A0" stroke="#3A2A1E" strokeWidth="2" />
  </svg>;
}

function RoadsideTree({ x, y, size = 1 }: { x: number; y: number; size?: number }) {
  return <g transform={`translate(${x} ${y}) scale(${size})`}>
    <path d="M0 4v25" stroke="#7A6552" strokeWidth="5" strokeLinecap="round" />
    <circle cx="-8" cy="-5" r="12" fill="#5FA8A0" />
    <circle cx="8" cy="-5" r="12" fill="#5FA8A0" />
    <circle cy="-15" r="15" fill="#5FA8A0" />
    <path d="M-9-8c5 3 12 3 17 0" stroke="#2A726B" strokeWidth="2" opacity=".55" />
  </g>;
}

function TownArt() {
  const verticalRoads = Array.from({ length: 9 }, (_, column) => {
    const left = WORLD_PLOTS[column];
    const right = WORLD_PLOTS[column + 1];
    return (left.x + left.width + right.x) / 2;
  });
  const horizontalRoads = Array.from({ length: 9 }, (_, row) => {
    const top = WORLD_PLOTS[row * 10];
    const bottom = WORLD_PLOTS[(row + 1) * 10];
    return (top.y + top.height + bottom.y) / 2;
  });

  return <svg className="town-map-art" viewBox={`0 0 ${TOWN_WIDTH} ${TOWN_HEIGHT}`} fill="none" aria-hidden="true" xmlns="http://www.w3.org/2000/svg">
    <rect width={TOWN_WIDTH} height={TOWN_HEIGHT} fill="#7A6552" />
    <rect x="2605" width="435" height="2050" fill="#F6E7CF" />
    <path d="M0 2050h3040v110H0z" fill="#7A6552" />
    <path d="M0 2105h3040" stroke="#FFF6E8" strokeWidth="5" strokeDasharray="32 25" />
    <rect y="2160" width="3040" height="310" fill="#5FA8A0" />
    <path d="M0 2180h3040" stroke="#FFF6E8" strokeWidth="13" />
    {WORLD_PLOTS.map((plot) => <rect key={plot.id} x={plot.x - 16} y={plot.y - 13} width={plot.width + 32} height={plot.height + 26} rx="17" fill="#DDEFEA" />)}
    {verticalRoads.map((x) => <path key={`v-${x}`} d={`M${x} 0v2050`} stroke="#FFF6E8" strokeWidth="3" strokeDasharray="19 25" opacity=".85" />)}
    {horizontalRoads.map((y) => <path key={`h-${y}`} d={`M0 ${y}h2600`} stroke="#FFF6E8" strokeWidth="3" strokeDasharray="19 25" opacity=".85" />)}
    {WORLD_PLOTS.filter((_, index) => index % 3 === 0).map((plot, index) => <RoadsideTree key={`tree-${plot.id}`} x={plot.x + plot.width + 14} y={plot.y + 44 + index % 2 * 48} size={index % 4 === 0 ? 1.15 : 1} />)}
    <RoadsideTree x={1210} y={1017} size={1.5} /><RoadsideTree x={1390} y={1017} size={1.5} />
    <g transform="translate(1300 1030)">
      <circle r="60" fill="#F2C14E" stroke="#3A2A1E" strokeWidth="4" />
      <circle r="43" fill="#FFF6E8" stroke="#3A2A1E" strokeWidth="3" />
      <path d="M-27 0h54M0-27v54" stroke="#5FA8A0" strokeWidth="8" strokeLinecap="round" />
      <text y="82" fill="#FFF6E8" textAnchor="middle" fontSize="18" fontWeight="700">Town square</text>
    </g>
  </svg>;
}

export default function TownMap({ ownedPlots, selectedPlot, selectedPlace, onSelect, onSelectPlace }: Props) {
  const viewportRef = useRef<HTMLDivElement>(null);

  function pan(left: number, top: number) {
    viewportRef.current?.scrollBy({ left, top, behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "instant" : "smooth" });
  }

  function goToSquare() {
    const viewport = viewportRef.current;
    if (!viewport) return;
    viewport.scrollTo({ left: 1300 * mapScale - viewport.clientWidth / 2, top: 1030 * mapScale - viewport.clientHeight / 2, behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "instant" : "smooth" });
  }

  function goToPlace(id: TownPlaceId) {
    const place = TOWN_PLACES.find((item) => item.id === id);
    const viewport = viewportRef.current;
    if (!place || !viewport) return;
    viewport.scrollTo({ left: (place.x + place.width / 2) * mapScale - viewport.clientWidth / 2, top: (place.y + place.height / 2) * mapScale - viewport.clientHeight / 2, behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "instant" : "smooth" });
  }

  return <div className="town-map">
    <div className="town-map-toolbar">
      <div className="town-map-heading"><h1>Your world</h1><span>Explore 100 plots and town places.</span></div>
      <div className="town-map-tools">
        <select aria-label="Jump to a town place" defaultValue="" onChange={(event) => goToPlace(event.target.value as TownPlaceId)}>
          <option value="" disabled>Visit a place</option>
          {TOWN_PLACES.map((place) => <option key={place.id} value={place.id}>{place.name}</option>)}
        </select>
      </div>
    </div>
    <div className="town-map-directions" aria-label="Move around the town">
      <button className="town-direction-up" type="button" aria-label="Move map up" onClick={() => pan(0, -360)}>↑</button>
      <button className="town-direction-left" type="button" aria-label="Move map left" onClick={() => pan(-460, 0)}>←</button>
      <button className="town-direction-center" type="button" aria-label="Go to town square" onClick={goToSquare}>⌖</button>
      <button className="town-direction-right" type="button" aria-label="Move map right" onClick={() => pan(460, 0)}>→</button>
      <button className="town-direction-down" type="button" aria-label="Move map down" onClick={() => pan(0, 360)}>↓</button>
    </div>
    <div ref={viewportRef} className="town-map-viewport" role="region" aria-label="Scrollable town map with 100 plots" tabIndex={0}>
      <div className="town-map-canvas" style={{ width: TOWN_WIDTH * mapScale, height: TOWN_HEIGHT * mapScale }}>
        <TownArt />
        {WORLD_PLOTS.map((plot, index) => {
          const owned = ownedPlots[plot.id];
          const kind = owned ? "owned" : plot.kind;
          const status = owned?.listedForRent ? "For rent" : owned?.homeBuilt ? "Your home" : owned ? "Your land" : plot.kind === "rental" ? "For rent" : plot.kind === "neighbor" ? "Neighbor’s home" : plot.kind === "cafe" ? "Town café" : plot.kind === "store" ? "Store" : `${plot.price} coins`;
          const style: CSSProperties = { left: `${plot.x / TOWN_WIDTH * 100}%`, top: `${plot.y / TOWN_HEIGHT * 100}%`, width: `${plot.width / TOWN_WIDTH * 100}%`, height: `${plot.height / TOWN_HEIGHT * 100}%` };
          return <button key={plot.id} className={`town-plot is-${kind} ${owned?.homeBuilt ? "has-home" : ""} ${selectedPlot === plot.id ? "is-selected" : ""}`} type="button" style={style} aria-label={`${plot.name}, ${status}`} aria-pressed={selectedPlot === plot.id} onClick={() => onSelect(plot.id)}>
            {owned?.homeBuilt || plot.kind === "neighbor" || plot.kind === "rental" ? <span className="town-plot-home"><PlotHome roof={index % 2 === 0 ? "#5FA8A0" : "#E8806A"} /></span> : plot.kind === "cafe" ? <span className="town-plot-home"><CafeArt /></span> : plot.kind === "store" ? <span className="town-plot-home"><StoreArt accent={index % 2 === 0 ? "#E8806A" : "#F2C14E"} /></span> : <span className="town-plot-symbol" aria-hidden="true">✦</span>}
            <span className="town-plot-name">{plot.name}</span>
            <span className="town-plot-price">{status}</span>
          </button>;
        })}
        {TOWN_PLACES.map((place) => <TownPlaceCard key={place.id} place={place} selected={selectedPlace === place.id} onSelect={onSelectPlace} />)}
      </div>
    </div>
  </div>;
}
