"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { Chess } from "chess.js";
import ChessBoard from "@/components/demo/ChessBoard";
import { botLabel, gameResultLabel, getSavedGame } from "@/lib/saved-games";

export default function SavedGameReview({ gameId }: { gameId: string }) {
  const [saved] = useState(() => typeof window === "undefined" ? undefined : getSavedGame(gameId));
  const [ply, setPly] = useState(() => saved?.moves.length ?? 0);
  const review = useMemo(() => {
    const position = new Chess();
    const positions = [position.fen()];
    const moves = saved?.moves.map((san) => {
      const move = position.move(san);
      positions.push(position.fen());
      return move;
    }) ?? [];
    return { positions, moves };
  }, [saved]);

  if (!saved) return <section className="saved-review-missing">
    <h1>Game not found</h1>
    <p>This game may have been removed from this browser.</p>
    <Link className="button button-primary" href="/games">Back to past games</Link>
  </section>;

  const position = new Chess(review.positions[ply]);
  const lastMove = ply > 0 ? review.moves[ply - 1] : null;
  const moveCount = review.moves.length;

  return <section className="saved-review-page" aria-labelledby="saved-review-heading">
    <Link className="saved-review-back" href="/games">← Past games</Link>
    <div className="demo-page-heading saved-review-heading">
      <h1 id="saved-review-heading">Game review</h1>
      <p>Step through the moves you played against the {botLabel(saved.botStyle).toLowerCase()}.</p>
    </div>
    <div className="saved-review-layout">
      <div className="saved-review-board">
        <div className="saved-review-player"><span aria-hidden="true">♟</span>{botLabel(saved.botStyle)}</div>
        <div className="chess-board-wrap"><ChessBoard position={position} label={`Saved chess game, move ${ply} of ${moveCount}`} lastMove={lastMove} /></div>
        <div className="saved-review-player"><span aria-hidden="true">♙</span>You · Cream pieces</div>
      </div>
      <div className="saved-review-panel">
        <span className={`game-result game-result-${saved.result}`}>{gameResultLabel(saved.result)}</span>
        <h2>{saved.reason}</h2>
        <p>{new Intl.DateTimeFormat("en", { dateStyle: "medium", timeStyle: "short" }).format(new Date(saved.playedAt))}</p>
        <p>{saved.coinsEarned} Solo Coins earned</p>
        <div className="saved-review-nav" role="group" aria-label="Step through game moves">
          <button type="button" onClick={() => setPly(0)} disabled={ply === 0}>Start</button>
          <button type="button" onClick={() => setPly((current) => Math.max(0, current - 1))} disabled={ply === 0}>Back</button>
          <button type="button" onClick={() => setPly((current) => Math.min(moveCount, current + 1))} disabled={ply === moveCount}>Next</button>
          <button type="button" onClick={() => setPly(moveCount)} disabled={ply === moveCount}>End</button>
        </div>
        <p className="saved-review-position" role="status">{ply === 0 ? "Starting position" : `Move ${ply} of ${moveCount}`}</p>
        {moveCount === 0 ? <p>No moves were played before this game ended.</p> : <div className="saved-review-moves" aria-label="Recorded chess moves">
          {Array.from({ length: Math.ceil(moveCount / 2) }, (_, index) => <div className="saved-review-move-row" key={index}>
            <span>{index + 1}.</span>
            {[0, 1].map((side) => {
              const moveIndex = index * 2 + side;
              const move = review.moves[moveIndex];
              return move ? <button key={moveIndex} type="button" aria-label={`Move ${index + 1}, ${side === 0 ? "cream" : "brown"} ${move.san}`} aria-current={ply === moveIndex + 1 ? "step" : undefined} onClick={() => setPly(moveIndex + 1)}>{move.san}</button> : null;
            })}
          </div>)}
        </div>}
        <Link className="button button-primary saved-review-play" href="/play">Play another game</Link>
        <p className="saved-review-disclosure">Saved on this device. This review does not change coins or the game result.</p>
      </div>
    </div>
  </section>;
}
