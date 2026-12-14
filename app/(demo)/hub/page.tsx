"use client";

import Link from "next/link";
import { useDemo } from "@/components/demo/DemoProvider";

export default function HubPage() {
  const { progress } = useDemo();

  return (
    <div className="hub-page">
      <div className="demo-page-heading">
        <h1>Your world starts with a move.</h1>
        <p>Play chess to earn Solo Coins, then enter your world to choose land and build a home.</p>
      </div>
      <div className="hub-grid">
        <article className="hub-card hub-chess-card">
          <div className="hub-card-icon" aria-hidden="true">♟</div>
          <h2>Play chess</h2>
          <p>Make your move against the computer and earn Solo Coins when the game is complete.</p>
          <Link className="button button-primary" href="/play">Start a game <span aria-hidden="true">↗</span></Link>
        </article>
        <article className="hub-card hub-world-card">
          <div className="hub-card-icon" aria-hidden="true">⌂</div>
          <h2>Enter your world</h2>
          <p>See your progress, claim a plot and build a home with the Solo Coins you earn.</p>
          <Link className="button button-outline" href="/world">Visit your world <span aria-hidden="true">↗</span></Link>
        </article>
        <article className="hub-card hub-chat-card">
          <div className="hub-card-icon" aria-hidden="true">✉</div>
          <h2>Meet your neighbors</h2>
          <p>Find a home in the town and open a demo conversation from the chat section.</p>
          <Link className="button button-outline" href="/chat">Open chat <span aria-hidden="true">↗</span></Link>
        </article>
      </div>
      <p className="hub-progress">{progress.gamesCompleted} {progress.gamesCompleted === 1 ? "game" : "games"} completed · {progress.coins} Solo Coins ready to use</p>
      <Link className="hub-history-link" href="/games">Review past games →</Link>
    </div>
  );
}
