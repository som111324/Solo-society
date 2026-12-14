import Button from "./Button";

export default function Hero() {
  return (
    <section id="top" className="hero" aria-labelledby="hero-title">
      <div className="hero-media" aria-hidden="true">
        <video autoPlay muted loop playsInline preload="metadata" poster="/videos/hero-poster.jpg" aria-hidden="true">
          <source src="/videos/hero.mp4" type="video/mp4" />
        </video>
      </div>
      <div className="container hero-content">
        <div className="hero-copy">
          <h1 id="hero-title">Play chess.<br />Build your world.</h1>
          <p>Earn Solo Coins, then enter a virtual world to build and share your home.</p>

          <div className="hero-actions">
            <Button href="#join">Start building <span aria-hidden="true">↗</span></Button>
            <Button href="#how" variant="outline">See how it works <span aria-hidden="true">↓</span></Button>
          </div>
        </div>
      </div>
      <span className="hero-bottom-curve" aria-hidden="true" />
    </section>
  );
}
