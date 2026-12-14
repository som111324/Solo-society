"use client";

import Link from "next/link";
import { useState } from "react";
import { botLabel, gameResultLabel, readSavedGames } from "@/lib/saved-games";

export default function GameHistory() {
  const [games] = useState(() => typeof window === "undefined" ? [] : readSavedGames());

  return <section className="game-history-page" aria-labelledby="game-history-heading">
    <div className="demo-page-heading">
      <h1 id="game-history-heading">Past games</h1>
      <p>Revisit your bot games, replay each move and see how the board changed.</p>
    </div>
    <p className="game-history-note">These games are saved on this device. They are not connected to an account yet.</p>
    {games.length === 0 ? <div className="game-history-empty">
      <span aria-hidden="true">♟</span>
      <h2>No games saved yet</h2>
      <p>Finish a game against a bot, or resign after starting one, to see it here.</p>
      <Link className="button button-primary" href="/play">Play chess</Link>
    </div> : <>
      <p className="game-history-count">{games.length} {games.length === 1 ? "game" : "games"} saved on this device</p>
      <ol className="game-history-list">
        {games.map((game) => <li key={game.id}>
          <article className="game-history-card">
            <div className="game-history-card-main">
              <span className={`game-result game-result-${game.result}`}>{gameResultLabel(game.result)}</span>
              <h2>Against the {botLabel(game.botStyle).toLowerCase()}</h2>
              <p>{new Intl.DateTimeFormat("en", { dateStyle: "medium", timeStyle: "short" }).format(new Date(game.playedAt))} · {game.reason}</p>
              <small>{game.moves.length} {game.moves.length === 1 ? "move" : "moves"} · {game.coinsEarned} Solo Coins earned</small>
            </div>
            <Link className="button button-outline" href={`/games/${game.id}`}>Review game</Link>
          </article>
        </li>)}
      </ol>
    </>}
  </section>;
}
