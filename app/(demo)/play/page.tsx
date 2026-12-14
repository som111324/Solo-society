"use client";

import { useEffect, useLayoutEffect, useRef, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Chess, type Move, type Square } from "chess.js";
import { useDemo } from "@/components/demo/DemoProvider";
import ChessBoard from "@/components/demo/ChessBoard";
import BrandLogo from "@/components/BrandLogo";
import { rewards } from "@/lib/rewards";
import { saveBotGame, type BotStyle, type SavedGameResult } from "@/lib/saved-games";

const initialFen = new Chess().fen();
const rewardPerGame = rewards[0].coins;
type GameMode = "bot" | "online" | "friend";
type GameOutcome = { title: string; detail: string; earnedCoins: boolean; result: SavedGameResult };
const onlineTimeOptions = [2, 10, 20] as const;
type OnlineMinutes = (typeof onlineTimeOptions)[number];

function chooseBotMove(game: Chess, style: BotStyle): Move | undefined {
  const moves = game.moves({ verbose: true });
  if (style === "focused") {
    const captures = moves.filter((move) => move.captured);
    if (captures.length > 0) return captures[Math.floor(Math.random() * captures.length)];
  }
  return moves[Math.floor(Math.random() * moves.length)];
}

function getCompletedOutcome(game: Chess): GameOutcome {
  if (game.isCheckmate()) {
    return game.turn() === "b"
      ? { title: "You won", detail: "Checkmate.", earnedCoins: true, result: "win" }
      : { title: "Bot won", detail: "Checkmate.", earnedCoins: true, result: "loss" };
  }
  const reason = game.isStalemate() ? "Stalemate." : game.isThreefoldRepetition() ? "Threefold repetition." : game.isInsufficientMaterial() ? "Insufficient material." : "Game drawn.";
  return { title: "Draw", detail: reason, earnedCoins: true, result: "draw" };
}

export default function ChessPage() {
  const [game] = useState(() => new Chess());
  const [fen, setFen] = useState(game.fen());
  const [mode, setMode] = useState<GameMode>("bot");
  const [botStyle, setBotStyle] = useState<BotStyle>("relaxed");
  const [onlineMinutes, setOnlineMinutes] = useState<OnlineMinutes>(10);
  const [started, setStarted] = useState(false);
  const [selected, setSelected] = useState<Square | null>(null);
  const [thinking, setThinking] = useState(false);
  const [finished, setFinished] = useState(false);
  const [outcome, setOutcome] = useState<GameOutcome | null>(null);
  const [confirmResign, setConfirmResign] = useState(false);
  const [soundEnabled, setSoundEnabled] = useState(true);
  const [lastMove, setLastMove] = useState<{ from: Square; to: Square } | null>(null);
  const [reviewPly, setReviewPly] = useState<number | null>(null);
  const [pairingCode, setPairingCode] = useState<string | null>(null);
  const [enteredCode, setEnteredCode] = useState("");
  const [pairingStatus, setPairingStatus] = useState("");
  const [savedGameId, setSavedGameId] = useState<string | null>(null);
  const [saveFailed, setSaveFailed] = useState(false);
  const boardRef = useRef<HTMLDivElement | null>(null);
  const timer = useRef<number | null>(null);
  const audioContext = useRef<AudioContext | null>(null);
  const soundEnabledRef = useRef(true);
  const awarded = useRef(false);
  const { earnCoins, progress, signOut } = useDemo();
  const router = useRouter();

  useEffect(() => {
    router.prefetch("/world");
    return () => {
      if (timer.current !== null) window.clearTimeout(timer.current);
      void audioContext.current?.close();
    };
  }, [router]);

  function playMoveSound(capture: boolean) {
    if (!soundEnabledRef.current) return;
    try {
      const context = audioContext.current ?? new AudioContext();
      audioContext.current = context;
      if (context.state === "suspended") void context.resume().catch(() => {});
      const now = context.currentTime;
      const tone = context.createOscillator();
      const volume = context.createGain();
      tone.type = "sine";
      tone.frequency.setValueAtTime(capture ? 390 : 520, now);
      tone.frequency.exponentialRampToValueAtTime(capture ? 175 : 260, now + 0.09);
      volume.gain.setValueAtTime(0.045, now);
      volume.gain.exponentialRampToValueAtTime(0.001, now + 0.11);
      tone.connect(volume);
      volume.connect(context.destination);
      tone.start(now);
      tone.stop(now + 0.12);
    } catch {
      // Audio may be unavailable or blocked; chess remains playable.
    }
  }

  function toggleSound() {
    soundEnabledRef.current = !soundEnabledRef.current;
    setSoundEnabled(soundEnabledRef.current);
  }

  useLayoutEffect(() => {
    if (!lastMove || reviewPly !== null || !boardRef.current || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const from = boardRef.current.querySelector<HTMLElement>(`[data-square="${lastMove.from}"]`);
    const to = boardRef.current.querySelector<HTMLElement>(`[data-square="${lastMove.to}"]`);
    const piece = to?.querySelector<HTMLElement>(".chess-piece");
    if (!from || !to || !piece) return;

    const start = from.getBoundingClientRect();
    const end = to.getBoundingClientRect();
    const animation = piece.animate(
      [
        { transform: `translate(${start.left - end.left}px, ${start.top - end.top}px)` },
        { transform: "translate(0, 0)" },
      ],
      { duration: 260, easing: "cubic-bezier(0.22, 1, 0.36, 1)" },
    );
    return () => animation.cancel();
  }, [fen, lastMove, reviewPly]);

  function resetBoard() {
    if (timer.current !== null) window.clearTimeout(timer.current);
    game.reset();
    awarded.current = false;
    setFen(game.fen());
    setSelected(null);
    setThinking(false);
    setFinished(false);
    setOutcome(null);
    setConfirmResign(false);
    setLastMove(null);
    setReviewPly(null);
    setSavedGameId(null);
    setSaveFailed(false);
    setStarted(false);
  }

  function archiveGame(nextOutcome: GameOutcome) {
    const saved = saveBotGame({
      botStyle,
      result: nextOutcome.result,
      reason: nextOutcome.detail,
      moves: game.history(),
      coinsEarned: nextOutcome.earnedCoins ? rewardPerGame : 0,
    });
    setSavedGameId(saved?.id ?? null);
    setSaveFailed(saved === null);
  }

  function undoLastTurn() {
    if (!started || finished || game.history().length === 0) return;
    if (timer.current !== null) window.clearTimeout(timer.current);
    timer.current = null;
    const botHasMoved = game.turn() === "w";
    game.undo();
    if (botHasMoved) game.undo();
    setFen(game.fen());
    setSelected(null);
    setThinking(false);
    setLastMove(null);
    setReviewPly(null);
    setConfirmResign(false);
  }

  function showPosition(ply: number) {
    setSelected(null);
    setReviewPly(Math.max(0, Math.min(ply, game.history().length)));
  }

  function selectMode(nextMode: GameMode) {
    resetBoard();
    setMode(nextMode);
    setPairingStatus("");
  }

  function createPairingCode() {
    const alphabet = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";
    const values = new Uint8Array(6);
    window.crypto.getRandomValues(values);
    setPairingCode(Array.from(values, (value) => alphabet[value % alphabet.length]).join(""));
    setPairingStatus("Demo code created. Live pairing needs the multiplayer backend.");
  }

  async function copyPairingCode() {
    if (!pairingCode) return;
    try {
      await navigator.clipboard.writeText(pairingCode);
      setPairingStatus("Demo code copied. Live pairing is not connected yet.");
    } catch {
      setPairingStatus("Copy is unavailable here. You can select the code manually.");
    }
  }

  function startGame() {
    resetBoard();
    setStarted(true);
  }

  function finishCompletedGame() {
    if (awarded.current || !game.isGameOver()) return;
    awarded.current = true;
    if (timer.current !== null) window.clearTimeout(timer.current);
    setThinking(false);
    setFinished(true);
    const nextOutcome = getCompletedOutcome(game);
    setOutcome(nextOutcome);
    archiveGame(nextOutcome);
    earnCoins(rewardPerGame);
  }

  function resignGame() {
    if (!started || finished) return;
    if (timer.current !== null) window.clearTimeout(timer.current);
    setThinking(false);
    setSelected(null);
    setConfirmResign(false);
    setFinished(true);
    const nextOutcome: GameOutcome = { title: "You resigned", detail: "This game ended without a coin reward.", earnedCoins: false, result: "resigned" };
    setOutcome(nextOutcome);
    archiveGame(nextOutcome);
  }

  function handleSquareClick(square: Square) {
    if (mode !== "bot" || !started || finished || thinking || reviewPly !== null || game.turn() !== "w") return;
    const piece = game.get(square);
    if (piece?.color === "w") {
      setSelected(square);
      return;
    }
    if (!selected) return;

    try {
      const move = game.move({ from: selected, to: square, promotion: "q" });
      setLastMove({ from: move.from, to: move.to });
      playMoveSound(Boolean(move.captured));
    } catch {
      setSelected(null);
      return;
    }

    setSelected(null);
    setFen(game.fen());
    if (game.isGameOver()) {
      finishCompletedGame();
      return;
    }

    setThinking(true);
    timer.current = window.setTimeout(() => {
      const botMove = chooseBotMove(game, botStyle);
      if (botMove) {
        const move = game.move(botMove);
        setLastMove({ from: move.from, to: move.to });
        playMoveSound(Boolean(move.captured));
      }
      setFen(game.fen());
      setThinking(false);
      if (game.isGameOver()) finishCompletedGame();
    }, 520);
  }

  const moveHistory = game.history({ verbose: true });
  const visibleFen = reviewPly === null ? fen : reviewPly === 0 ? initialFen : moveHistory[reviewPly - 1]?.after ?? fen;
  const visibleGame = reviewPly === null ? game : new Chess(visibleFen);
  const visibleLastMove = reviewPly === null ? lastMove : reviewPly > 0 ? moveHistory[reviewPly - 1] : null;
  const legalMoves = selected && started && !finished && reviewPly === null
    ? new Set(game.moves({ square: selected, verbose: true }).map((move) => move.to))
    : new Set<Square>();
  const status = reviewPly !== null
    ? `Reviewing move ${reviewPly} of ${moveHistory.length}. Choose Latest to return to the current position.`
    : outcome
      ? `${outcome.detail}${outcome.earnedCoins ? ` ${rewardPerGame} Solo Coins added.` : ""}`
      : thinking
        ? "The bot is thinking…"
        : game.isCheck()
          ? "Your king is in check. Your move."
          : "Your move. Select a cream piece, then choose a square.";

  return (
    <div className="chess-page play-workspace">
      <aside className="play-rail">
        <Link href="/hub" className="play-rail-brand" aria-label="The Solo Society, home"><BrandLogo /></Link>
        <nav className="play-rail-nav" aria-label="App navigation">
          <Link href="/play" aria-current="page"><span aria-hidden="true">♟</span>Play</Link>
          <Link href="/world"><span aria-hidden="true">⌂</span>Your world</Link>
          <Link href="/games"><span aria-hidden="true">♜</span>Past games</Link>
          <Link href="/chat"><span aria-hidden="true">✉</span>Chat</Link>
          <Link href="/hub"><span aria-hidden="true">✦</span>Home</Link>
        </nav>
        <div className="play-rail-bottom">
          <span className="play-rail-balance"><span aria-hidden="true">✦</span>{progress.coins} Solo Coins</span>
          <button type="button" onClick={signOut}>Sign out</button>
        </div>
      </aside>
      <div className="play-main">
      <div className={`match-layout ${started ? "is-playing" : "is-pre-game"}`}>
        <div className="chess-stage">
          <div className="player-strip">
            <span className="player-avatar" aria-hidden="true">♟</span>
            <span className="player-name"><strong>{mode === "friend" ? "Friend or partner" : mode === "online" ? "Online opponent" : botStyle === "focused" ? "Focused bot" : "Relaxed bot"}</strong><small>{mode === "bot" ? "Computer opponent" : "Waiting for multiplayer"}</small></span>
            <span className="player-clock">Untimed</span>
          </div>
          <div className={`chess-board-wrap ${reviewPly !== null ? "is-reviewing" : ""}`}>
            <ChessBoard boardRef={boardRef} position={visibleGame} label={reviewPly === null ? "Chess board, cream pieces at the bottom" : `Chess board review, move ${reviewPly} of ${moveHistory.length}`} lastMove={visibleLastMove} selected={selected} legalMoves={legalMoves} interactive={started && !finished && !thinking && mode === "bot" && reviewPly === null} onSquareClick={handleSquareClick} />
          </div>
          <div className="player-strip player-strip-self">
            <span className="player-avatar" aria-hidden="true">♙</span>
            <span className="player-name"><strong>You</strong><small>Cream pieces</small></span>
            <button className="chess-sound-toggle" type="button" aria-label={soundEnabled ? "Mute chess sounds" : "Turn on chess sounds"} aria-pressed={soundEnabled} onClick={toggleSound} title={soundEnabled ? "Mute chess sounds" : "Turn on chess sounds"}>
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M11 5 6.5 9H3v6h3.5L11 19V5Z" />
                {soundEnabled ? <><path d="M15 9a4 4 0 0 1 0 6" /><path d="M18 6a8 8 0 0 1 0 12" /></> : <path d="m16 9 5 6m0-6-5 6" />}
              </svg>
            </button>
            <span className="player-clock">Untimed</span>
          </div>
        </div>

        <aside className="match-sidebar">
          <div className="match-mode-switch" aria-label="Choose opponent">
            <button type="button" aria-pressed={mode === "bot"} onClick={() => selectMode("bot")}>Play bot</button>
            <button type="button" aria-pressed={mode === "online"} onClick={() => selectMode("online")}>Play online</button>
            <button type="button" aria-pressed={mode === "friend"} onClick={() => selectMode("friend")}>Invite friend</button>
          </div>
          <div className="match-panel-content">
            {mode === "friend" ? (
              <>
                <h1>Invite a friend or partner</h1>
                <p>Create a pairing code to preview how a private match will work.</p>
                <div className="match-notice">This is a demo code. It cannot connect another device until multiplayer is built.</div>
                {pairingCode ? (
                  <div className="pairing-code-box"><span>Your pairing code</span><code>{pairingCode}</code></div>
                ) : null}
                <button className="button button-primary match-primary" type="button" onClick={createPairingCode}>{pairingCode ? "Create a new code" : "Create pairing code"}</button>
                {pairingCode && <button className="button button-outline match-secondary" type="button" onClick={copyPairingCode}>Copy code</button>}
                <form className="pairing-join-form" onSubmit={(event) => { event.preventDefault(); setPairingStatus("Joining with a code needs the multiplayer backend."); }}>
                  <label htmlFor="friend-code">Have a code from someone else?</label>
                  <input id="friend-code" value={enteredCode} onChange={(event) => setEnteredCode(event.target.value.toUpperCase())} maxLength={6} placeholder="Enter code" autoComplete="off" />
                  <button className="button button-outline match-secondary" type="submit" disabled={enteredCode.length !== 6}>Join with code</button>
                </form>
                <p className="pairing-status" role="status" aria-live="polite">{pairingStatus}</p>
              </>
            ) : mode === "online" ? (
              <>
                <h1>Play online</h1>
                <p>Play with another person when accounts and matchmaking are connected.</p>
                <div className="online-time-control" role="group" aria-label="Choose online game time per player">
                  <p>Choose game time <span>Per player</span></p>
                  <div className="online-time-options">
                    {onlineTimeOptions.map((minutes) => (
                      <button
                        key={minutes}
                        type="button"
                        aria-pressed={onlineMinutes === minutes}
                        onClick={() => setOnlineMinutes(minutes)}
                      >
                        <strong>{minutes} min</strong>
                      </button>
                    ))}
                  </div>
                </div>
                <div className="match-notice">Online matches are not available in this front-end demo yet.</div>
                <button className="button button-primary match-primary" type="button" onClick={() => selectMode("bot")}>Play with a bot now</button>
              </>
            ) : !started ? (
              <>
                <h1>Play with a bot</h1>
                <p>Choose how the bot makes moves, then start your game.</p>
                <div className="bot-list" role="group" aria-label="Choose a bot">
                  <button className="bot-choice" type="button" aria-pressed={botStyle === "relaxed"} onClick={() => setBotStyle("relaxed")}>
                    <span className="bot-choice-icon" aria-hidden="true">♟</span>
                    <span><strong>Relaxed bot</strong><small>Random legal moves</small></span>
                    <span className="bot-choice-check" aria-hidden="true">✓</span>
                  </button>
                  <button className="bot-choice" type="button" aria-pressed={botStyle === "focused"} onClick={() => setBotStyle("focused")}>
                    <span className="bot-choice-icon" aria-hidden="true">♞</span>
                    <span><strong>Focused bot</strong><small>Looks for captures</small></span>
                    <span className="bot-choice-check" aria-hidden="true">✓</span>
                  </button>
                </div>
                <div className="match-time-control"><span aria-hidden="true">◷</span> Untimed game</div>
                <button className="button button-primary match-primary" type="button" onClick={startGame}>Start game</button>
              </>
            ) : (
              <>
                <h1>{finished ? outcome?.title : "Game in progress"}</h1>
                <p>{finished ? outcome?.earnedCoins ? "Your Solo Coins are ready for the virtual world." : "Play another game whenever you’re ready." : "Move the cream pieces. The bot will answer each move."}</p>
                <p className="match-status" role="status" aria-live="polite">{status}</p>
                {finished ? <>
                  <button className="button button-primary match-primary" type="button" onClick={startGame}>Rematch</button>
                  <button className="button button-outline match-secondary" type="button" onClick={() => showPosition(0)} disabled={moveHistory.length === 0}>Review game</button>
                  {savedGameId && <Link href={`/games/${savedGameId}`} className="button button-outline match-secondary">Open saved game</Link>}
                  <Link href="/world" className="button button-outline match-secondary">Enter your world <span aria-hidden="true">↗</span></Link>
                  <p className="game-save-note" role="status">{saveFailed ? "This game couldn’t be saved on this device." : "Saved to Past games on this device."}</p>
                </> : confirmResign ? <div className="resign-confirm">
                  <p>Resign this game? You won’t earn Solo Coins.</p>
                  <button className="button button-primary" type="button" onClick={() => setConfirmResign(false)}>Keep playing</button>
                  <button className="button button-outline match-secondary" type="button" onClick={resignGame}>Confirm resignation</button>
                </div> : <>
                  <button className="button button-outline match-secondary" type="button" onClick={undoLastTurn} disabled={moveHistory.length === 0}>Undo last turn</button>
                  <button className="button button-outline match-secondary" type="button" onClick={() => setConfirmResign(true)}>Resign game</button>
                </>}
                {moveHistory.length > 0 && <div className="move-review" role="group" aria-label="Move history and game review">
                  <div className="move-review-heading"><strong>Moves</strong><span>{reviewPly === null ? "Live board" : `${reviewPly} of ${moveHistory.length}`}</span></div>
                  <div className="move-review-controls">
                    <button type="button" onClick={() => showPosition(0)} disabled={reviewPly === 0}>Start</button>
                    <button type="button" onClick={() => showPosition(reviewPly === null ? moveHistory.length - 1 : reviewPly - 1)} disabled={reviewPly === 0}>Back</button>
                    <button type="button" onClick={() => showPosition((reviewPly ?? moveHistory.length) + 1)} disabled={reviewPly === null || reviewPly === moveHistory.length}>Next</button>
                    <button type="button" onClick={() => { setReviewPly(null); setSelected(null); }} disabled={reviewPly === null}>Latest</button>
                  </div>
                  <div className="move-review-list" aria-label="Recorded chess moves">
                    {Array.from({ length: Math.ceil(moveHistory.length / 2) }, (_, index) => <div className="move-review-row" key={index}>
                      <span>{index + 1}.</span>
                      {[0, 1].map((side) => {
                        const ply = index * 2 + side;
                        const move = moveHistory[ply];
                        return move ? <button key={ply} type="button" aria-label={`Move ${index + 1}, ${side === 0 ? "cream" : "brown"} ${move.san}`} aria-current={reviewPly === ply + 1 ? "step" : undefined} onClick={() => showPosition(ply + 1)}>{move.san}</button> : null;
                      })}
                    </div>)}
                  </div>
                  <p>Reviewing moves won’t change the game.</p>
                </div>}
                <p className="demo-fine-print">Solo Coins are added when a bot game reaches a chess result.</p>
              </>
            )}
          </div>
        </aside>
        <aside className="play-ad-slot" aria-label="Advertisement space"><span>Advertisement</span></aside>
      </div>
      </div>
    </div>
  );
}
