export const DEMO_AUTH_KEY = "solo-society-demo-auth";
export const DEMO_AUTH_EVENT = "solo-society-demo-auth-change";
export const DEMO_PROGRESS_KEY = "solo-society-demo-progress";

export const HOME_COST = 24;

export const TOWN_WIDTH = 3040;
export const TOWN_HEIGHT = 2470;

export const TOWN_PLACES = [
  { id: "billboard", name: "Town billboard", description: "A shared noticeboard beside the town square.", x: 1230, y: 1240, width: 140, height: 150 },
  { id: "billboard_welcome", name: "Welcome billboard", description: "A welcome sign along the north road.", x: 1230, y: 170, width: 140, height: 150 },
  { id: "billboard_market", name: "Market billboard", description: "A sign pointing toward the shopping and cafés area.", x: 1230, y: 1710, width: 140, height: 150 },
  { id: "billboard_marine", name: "Marine Drive billboard", description: "A sign leading toward the waterfront.", x: 2610, y: 1850, width: 140, height: 150 },
  { id: "mandir", name: "Jagannath Mandir", description: "A temple courtyard inspired by the layered towers and flags of Jagannath Temple.", x: 2645, y: 70, width: 345, height: 520 },
  { id: "mall", name: "Shopping mall", description: "A colorful shopping area where future stores can open.", x: 2645, y: 650, width: 345, height: 460 },
  { id: "cafes", name: "Cafés area", description: "A row of cafés and tables where neighbors can meet.", x: 2645, y: 1200, width: 345, height: 610 },
  { id: "marine", name: "Marine Drive", description: "A waterfront promenade with room to walk and enjoy the view.", x: 100, y: 2160, width: 2840, height: 250 },
] as const;
export type TownPlaceId = (typeof TOWN_PLACES)[number]["id"];

export type WorldPlotId = string;
export type WorldPlotKind = "available" | "neighbor" | "rental" | "cafe" | "store";
export type WorldPlot = {
  id: WorldPlotId;
  name: string;
  price: number;
  x: number;
  y: number;
  width: number;
  height: number;
  kind: WorldPlotKind;
};

const firstPlots = [
  { id: "willow", name: "Willow Corner", price: 16 },
  { id: "sunny", name: "Sunny Grove", price: 24 },
  { id: "garden", name: "Garden Lane", price: 32 },
  { id: "meadow", name: "Meadow Place", price: 40 },
  { id: "cafe", name: "Café View", price: 48 },
];
const streetNames = ["Willow", "Maple", "Birch", "Clover", "Rose", "Brook", "Meadow", "Orchard", "Pine", "Cedar"];
const neighborPlots = new Set([6, 8, 11, 17, 21, 22, 26, 31, 34, 36, 42, 44, 47, 52, 53, 56, 61, 64, 68, 72, 76, 82, 84, 86, 91, 94, 95, 99]);
const rentalPlots = new Set([13, 19, 29, 38, 48, 57, 74, 79, 89, 97]);
const stores: Record<number, string> = { 11: "Corner shop", 26: "Book nook", 44: "Flower stall", 68: "Market store", 84: "Tea shop", 95: "Seaside store" };

export const WORLD_PLOTS: readonly WorldPlot[] = Array.from({ length: 100 }, (_, index) => {
  const row = Math.floor(index / 10);
  const column = index % 10;
  const first = firstPlots[index];
  return {
    id: first?.id ?? `plot-${String(index + 1).padStart(3, "0")}`,
    name: first?.name ?? stores[index] ?? `${streetNames[row]} ${String(column + 1).padStart(2, "0")}`,
    price: first?.price ?? 16 + ((row + column) % 5) * 8,
    x: 65 + column * 245 + (column >= 5 ? 85 : 0),
    y: 60 + row * 190 + (row >= 5 ? 85 : 0),
    width: 180,
    height: 145,
    kind: index === 46 ? "cafe" : stores[index] ? "store" : rentalPlots.has(index) ? "rental" : neighborPlots.has(index) ? "neighbor" : "available",
  };
});

export const BUYABLE_PLOT_COUNT = WORLD_PLOTS.filter((plot) => plot.kind === "available").length;
export type OwnedPlot = { homeBuilt: boolean; listedForRent: boolean };

export type DemoProgress = {
  coins: number;
  gamesCompleted: number;
  ownedPlots: Partial<Record<WorldPlotId, OwnedPlot>>;
};

export const initialProgress: DemoProgress = {
  coins: 0,
  gamesCompleted: 0,
  ownedPlots: {},
};
