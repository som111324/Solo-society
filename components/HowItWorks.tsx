const steps = [
  {
    title: "Earn Solo Coins",
    icon: <svg viewBox="0 0 64 64" fill="none" aria-hidden="true"><circle cx="32" cy="32" r="23" fill="#F2C14E" stroke="#3A2A1E" strokeWidth="2.5" /><circle cx="32" cy="32" r="17" stroke="#3A2A1E" strokeWidth="1.5" strokeDasharray="3 4" /><path d="M37 25c-1.3-1.5-3-2.2-5-2.2-3.4 0-5.5 1.7-5.5 4.1 0 6 11 2.1 11 8.3 0 2.5-2.4 4.3-5.8 4.3-2.2 0-4.2-.8-5.7-2.3M32 19v26" stroke="#3A2A1E" strokeWidth="2.5" strokeLinecap="round" /></svg>,
  },
  {
    title: "Spend on your home",
    icon: <svg viewBox="0 0 64 64" fill="none" aria-hidden="true"><path d="M9 30 32 12l23 18v22H9V30Z" fill="#DDEFEA" stroke="#3A2A1E" strokeWidth="2.5" strokeLinejoin="round" /><path d="M24 52V36h16v16" fill="#F2C14E" stroke="#3A2A1E" strokeWidth="2.5" /><path d="M46 19v-7h6v12" stroke="#3A2A1E" strokeWidth="2.5" strokeLinejoin="round" /><path d="M9 30 32 12l23 18" stroke="#3A2A1E" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" /></svg>,
  },
  {
    title: "Share the world",
    icon: <svg viewBox="0 0 64 64" fill="none" aria-hidden="true"><circle cx="23" cy="22" r="8" fill="#E8806A" stroke="#3A2A1E" strokeWidth="2.5" /><circle cx="43" cy="22" r="8" fill="#DDEFEA" stroke="#3A2A1E" strokeWidth="2.5" /><path d="M8 50v-5c0-8 6-13 15-13 8 0 14 5 14 13v5H8ZM29 35c3-2 7-3 14-3 8 0 13 5 13 13v5H38" fill="#F2C14E" stroke="#3A2A1E" strokeWidth="2.5" strokeLinejoin="round" /></svg>,
  },
];

export default function HowItWorks() {
  return (
    <section id="how" className="section how-section" aria-labelledby="how-title">
      <div className="container">
        <div className="section-heading centered">
          <h2 id="how-title">Earn it, build it, share it</h2>
          <p>Every chess game brings you closer to a place that’s yours.</p>
        </div>
        <div className="how-grid">
          {steps.map((step) => <article className="how-card" key={step.title}><div className="how-icon">{step.icon}</div><h3>{step.title}</h3></article>)}
        </div>
      </div>
    </section>
  );
}
