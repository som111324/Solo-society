import type { CSSProperties } from "react";
import { TOWN_HEIGHT, TOWN_WIDTH, type TOWN_PLACES, type TownPlaceId } from "@/lib/demo";

type TownPlace = (typeof TOWN_PLACES)[number];
type Props = { place: TownPlace; selected: boolean; onSelect: (id: TownPlaceId) => void };

function MandirArt() {
  return <svg viewBox="0 0 300 340" fill="none" aria-hidden="true">
    <path d="M15 314h270v18H15z" fill="#F6E7CF" stroke="#3A2A1E" strokeWidth="3" />
    <path d="M119 271c8-65 13-126 24-180l18-30h31l18 30c12 57 18 121 27 180z" fill="#3A2A1E" stroke="#7A6552" strokeWidth="4" />
    <path d="M146 263c9-82 10-139 21-184m18 0c11 45 14 112 19 184m-57-157h62m-69 38h77m-85 43h93m-101 43h107" stroke="#7A6552" strokeWidth="3" opacity=".8" />
    <path d="M136 75c7-9 20-16 40-16s34 7 42 16l-8 12h-66z" fill="#5FA8A0" stroke="#3A2A1E" strokeWidth="3" />
    <path d="M150 53c0-17 12-29 26-29s26 12 26 29" fill="#E8806A" stroke="#3A2A1E" strokeWidth="3" />
    <path d="M176 25V5" stroke="#3A2A1E" strokeWidth="3" />
    <path d="m177 7 40 7-40 12z" fill="#F2C14E" stroke="#3A2A1E" strokeWidth="2" />
    <path d="m168 44 25 5-25 8z" fill="#E8806A" stroke="#3A2A1E" strokeWidth="2" />
    <path d="M33 284c4-50 14-83 35-104 20 21 29 54 34 104z" fill="#FFF6E8" stroke="#7A6552" strokeWidth="3" />
    <path d="M47 227h43m-49 22h54m-59 20h64" stroke="#5FA8A0" strokeWidth="5" />
    <path d="M110 291c5-59 17-102 40-129 23 27 37 70 42 129z" fill="#FFF6E8" stroke="#7A6552" strokeWidth="3" />
    <path d="M126 205h48m-56 24h64m-69 24h75m-78 23h82" stroke="#5FA8A0" strokeWidth="5" />
    <path d="M199 286c5-47 15-79 35-100 19 21 28 53 34 100z" fill="#FFF6E8" stroke="#7A6552" strokeWidth="3" />
    <path d="M213 229h42m-48 23h54m-58 18h62" stroke="#5FA8A0" strokeWidth="5" />
    <path d="M20 286h260v30H20z" fill="#FFF6E8" stroke="#3A2A1E" strokeWidth="3" />
    <path d="M136 316v-23c0-8 6-14 14-14s14 6 14 14v23" fill="#3A2A1E" />
    <path d="M36 293h18m14 0h18m98 0h18m14 0h18m14 0h18" stroke="#F2C14E" strokeWidth="4" />
  </svg>;
}

function MallArt() {
  return <svg viewBox="0 0 260 220" fill="none" aria-hidden="true">
    <path d="M16 189h228v20H16z" fill="#F6E7CF" stroke="#3A2A1E" strokeWidth="4" />
    <rect x="29" y="43" width="202" height="148" rx="11" fill="#FFF6E8" stroke="#3A2A1E" strokeWidth="4" />
    <rect x="48" y="64" width="164" height="42" rx="5" fill="#5FA8A0" stroke="#3A2A1E" strokeWidth="3" />
    <path d="M48 126h164l-14-20H62z" fill="#E8806A" stroke="#3A2A1E" strokeWidth="3" />
    <path d="M58 126v28m29-28v28m29-28v28m29-28v28m29-28v28m29-28v28" stroke="#E8806A" strokeWidth="13" />
    <rect x="104" y="155" width="52" height="36" fill="#DDEFEA" stroke="#3A2A1E" strokeWidth="3" />
    <text x="130" y="33" textAnchor="middle" fill="#3A2A1E" fontSize="20" fontWeight="700">Shops</text>
  </svg>;
}

function CafesArt() {
  return <svg viewBox="0 0 260 300" fill="none" aria-hidden="true">
    {[0, 1, 2].map((item) => <g key={item} transform={`translate(${18 + item * 78} 60)`} stroke="#3A2A1E" strokeWidth="3">
      <rect x="2" y="40" width="68" height="78" rx="5" fill="#FFF6E8" />
      <path d="M0 43h72l-7-21H7z" fill={item === 1 ? "#5FA8A0" : "#E8806A"} />
      <path d="M8 43v22m18-22v22m18-22v22m18-22v22" stroke={item === 1 ? "#5FA8A0" : "#E8806A"} strokeWidth="9" />
      <path d="M16 76h19v42H16zM44 76h18v22H44z" fill="#DDEFEA" />
    </g>)}
    <path d="M34 238h192M53 221v18m154-18v18" stroke="#3A2A1E" strokeWidth="6" strokeLinecap="round" />
    <circle cx="53" cy="214" r="18" fill="#F2C14E" stroke="#3A2A1E" strokeWidth="3" />
    <circle cx="207" cy="214" r="18" fill="#F2C14E" stroke="#3A2A1E" strokeWidth="3" />
  </svg>;
}

function MarineArt() {
  return <svg viewBox="0 0 1200 180" preserveAspectRatio="none" fill="none" aria-hidden="true">
    <rect width="1200" height="180" fill="#5FA8A0" />
    <path d="M0 24c75-14 145-14 220 0s145 14 220 0 145-14 220 0 145 14 220 0 145-14 220 0 145 14 220 0M0 75c75-14 145-14 220 0s145 14 220 0 145-14 220 0 145 14 220 0 145-14 220 0 145 14 220 0M0 126c75-14 145-14 220 0s145 14 220 0 145-14 220 0 145 14 220 0 145-14 220 0 145 14 220 0" stroke="#DDEFEA" strokeWidth="6" strokeLinecap="round" opacity=".8" />
  </svg>;
}

export default function TownPlaceCard({ place, selected, onSelect }: Props) {
  const isBillboard = place.id.startsWith("billboard");
  const billboardText: Record<string, string> = {
    billboard: "The Solo Society",
    billboard_welcome: "Welcome home",
    billboard_market: "Meet at the mall",
    billboard_marine: "Marine Drive ahead",
  };
  const style: CSSProperties = {
    left: `${place.x / TOWN_WIDTH * 100}%`, top: `${place.y / TOWN_HEIGHT * 100}%`,
    width: `${place.width / TOWN_WIDTH * 100}%`, height: `${place.height / TOWN_HEIGHT * 100}%`,
  };
  return <button className={`town-place town-place-${place.id} ${isBillboard ? "is-billboard" : ""} ${selected ? "is-selected" : ""}`} type="button" style={style} aria-label={place.name} aria-pressed={selected} onClick={() => onSelect(place.id)}>
    {place.id === "mandir" ? <MandirArt /> : place.id === "mall" ? <MallArt /> : place.id === "cafes" ? <CafesArt /> : place.id === "marine" ? <MarineArt /> : <span className="town-billboard-face">{billboardText[place.id]}</span>}
    <strong>{place.name}</strong>
    {!isBillboard && place.id !== "marine" && <span className="town-place-detail">Explore this area</span>}
  </button>;
}
