import { rewards } from "@/lib/rewards";
import Button from "./Button";

function ChessIcon() {
  return (
    <svg viewBox="0 0 120 120" fill="none" aria-hidden="true">
      <path d="M44 31a16 16 0 1 1 32 0 16 16 0 0 1-32 0Z" fill="#F2C14E" stroke="#3A2A1E" strokeWidth="3" />
      <path d="M47 46h26l-5 30H52l-5-30ZM43 76h34v11H43zM36 88h48v8H36z" fill="#FFF6E8" stroke="#3A2A1E" strokeWidth="3" strokeLinejoin="round" />
      <path d="M48 56h24" stroke="#3A2A1E" strokeWidth="2.5" />
    </svg>
  );
}

export default function PlaySection() {
  return (
    <section id="play" className="section play-section" aria-labelledby="play-title">
      <div className="container">
        <div className="section-heading centered">
          <h2 id="play-title">Play your way into the virtual world</h2>
          <p>Play chess to earn Solo Coins, then enter the virtual world to build your home.</p>
        </div>
        <div className="play-grid">
          {rewards.map((reward) => (
            <article className="play-card" key={reward.activity}>
              <div className="play-art"><ChessIcon /></div>
              <div className="play-card-bottom">
                <h3>{reward.activity}</h3>
                <span className="coin-pill"><span className="coin-symbol" aria-hidden="true">✦</span>+{reward.coins} Solo Coins {reward.unit}</span>
              </div>
            </article>
          ))}
        </div>
        <div className="play-cta"><Button href="/sign-in">Play chess <span aria-hidden="true">↗</span></Button></div>
      </div>
    </section>
  );
}
