import { Chess } from "chess.js";

export const SAVED_GAMES_KEY = "solo-society-demo-games";
const MAX_SAVED_GAMES = 40;
const MAX_MOVES_PER_GAME = 500;

export type BotStyle = "relaxed" | "focused";
export type SavedGameResult = "win" | "loss" | "draw" | "resigned";

export type SavedBotGame = {
  id: string;
  playedAt: string;
  botStyle: BotStyle;
  result: SavedGameResult;
  reason: string;
  moves: string[];
  coinsEarned: number;
};

function isSavedBotGame(value: unknown): value is SavedBotGame {
  if (!value || typeof value !== "object") return false;
  const game = value as Partial<SavedBotGame>;
  if (typeof game.id !== "string" || !/^[a-zA-Z0-9-]{1,80}$/.test(game.id)) return false;
  if (typeof game.playedAt !== "string" || !Number.isFinite(Date.parse(game.playedAt))) return false;
  if (game.botStyle !== "relaxed" && game.botStyle !== "focused") return false;
  if (game.result !== "win" && game.result !== "loss" && game.result !== "draw" && game.result !== "resigned") return false;
  if (typeof game.reason !== "string" || game.reason.length > 100) return false;
  if (typeof game.coinsEarned !== "number" || !Number.isInteger(game.coinsEarned) || game.coinsEarned < 0) return false;
  if (!Array.isArray(game.moves) || game.moves.length > MAX_MOVES_PER_GAME || !game.moves.every((move) => typeof move === "string" && move.length <= 16)) return false;

  try {
    const position = new Chess();
    for (const move of game.moves) position.move(move);
    return true;
  } catch {
    return false;
  }
}

export function readSavedGames(): SavedBotGame[] {
  try {
    const stored: unknown = JSON.parse(localStorage.getItem(SAVED_GAMES_KEY) ?? "[]");
    return Array.isArray(stored) ? stored.slice(0, MAX_SAVED_GAMES).filter(isSavedBotGame) : [];
  } catch {
    return [];
  }
}

export function saveBotGame(game: Omit<SavedBotGame, "id" | "playedAt">): SavedBotGame | null {
  try {
    const saved: SavedBotGame = {
      ...game,
      id: crypto.randomUUID(),
      playedAt: new Date().toISOString(),
    };
    localStorage.setItem(SAVED_GAMES_KEY, JSON.stringify([saved, ...readSavedGames()].slice(0, MAX_SAVED_GAMES)));
    return saved;
  } catch {
    return null;
  }
}

export function getSavedGame(id: string): SavedBotGame | undefined {
  return readSavedGames().find((game) => game.id === id);
}

export function gameResultLabel(result: SavedGameResult): string {
  return result === "win" ? "You won" : result === "loss" ? "Bot won" : result === "draw" ? "Draw" : "You resigned";
}

export function botLabel(style: BotStyle): string {
  return style === "focused" ? "Focused bot" : "Relaxed bot";
}
