import Button from "./Button";

function TownIllustration() {
  return (
    <svg className="town-art" viewBox="0 0 620 430" role="img" aria-label="A cozy town with homes, a café and trees" fill="none" xmlns="http://www.w3.org/2000/svg">
      <ellipse cx="310" cy="375" rx="273" ry="32" fill="#BFDCD4" />
      <path d="M35 342c110 5 168 21 275 17 97-4 174-27 275-17" stroke="#8DBCB3" strokeWidth="3" strokeLinecap="round" />
      <path d="M87 345v-94M530 348V248" stroke="#6E5843" strokeWidth="10" strokeLinecap="round" />
      <circle cx="87" cy="228" r="38" fill="#5FA8A0" /><circle cx="66" cy="249" r="26" fill="#5FA8A0" /><circle cx="109" cy="253" r="31" fill="#5FA8A0" />
      <circle cx="530" cy="227" r="43" fill="#5FA8A0" /><circle cx="507" cy="250" r="29" fill="#5FA8A0" /><circle cx="552" cy="249" r="30" fill="#5FA8A0" />
      <path d="M113 195 177 144l65 51v143H113V195Z" fill="#FFF6E8" stroke="#3A2A1E" strokeWidth="4" strokeLinejoin="round" />
      <path d="m103 200 74-59 75 59" stroke="#B84A34" strokeWidth="14" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M159 266h38v72h-38z" fill="#E8806A" stroke="#3A2A1E" strokeWidth="3" /><circle cx="188" cy="306" r="3" fill="#3A2A1E" />
      <path d="M126 216h28v29h-28zM202 216h28v29h-28z" fill="#DDEFEA" stroke="#3A2A1E" strokeWidth="3" /><path d="M140 216v29M216 216v29" stroke="#3A2A1E" strokeWidth="2" />
      <path d="M237 241h150v100H237z" fill="#F6E7CF" stroke="#3A2A1E" strokeWidth="4" /><path d="m229 245 83-51 83 51" fill="#F2C14E" stroke="#3A2A1E" strokeWidth="4" strokeLinejoin="round" />
      <path d="M254 263h116v26H254z" fill="#E8806A" stroke="#3A2A1E" strokeWidth="3" /><path d="M254 263v26m29-26v26m29-26v26m29-26v26m29-26v26" stroke="#FFF6E8" strokeWidth="8" />
      <path d="M269 291h28v50h-28zM318 291h36v31h-36z" fill="#FFF6E8" stroke="#3A2A1E" strokeWidth="3" /><path d="M336 291v31" stroke="#3A2A1E" strokeWidth="2" />
      <path d="M385 211 452 158l67 53v130H385V211Z" fill="#FFF6E8" stroke="#3A2A1E" strokeWidth="4" strokeLinejoin="round" /><path d="m377 216 75-62 75 62" stroke="#2A726B" strokeWidth="15" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M431 265h39v76h-39z" fill="#F2C14E" stroke="#3A2A1E" strokeWidth="3" /><circle cx="461" cy="305" r="3" fill="#3A2A1E" /><path d="M400 226h27v28h-27zM478 226h27v28h-27z" fill="#DDEFEA" stroke="#3A2A1E" strokeWidth="3" />
      <path d="M133 340h370" stroke="#3A2A1E" strokeWidth="4" strokeLinecap="round" />
      <path d="M267 152c10-12 25-12 35 0M309 125c8-10 20-10 28 0" stroke="#2A726B" strokeWidth="3" strokeLinecap="round" />
      <circle cx="555" cy="127" r="29" fill="#F2C14E" /><path d="M555 82v-13M555 185v-13M510 127h-13M613 127h-13M523 95l-9-9M596 168l-9-9M587 95l9-9M514 168l9-9" stroke="#F2C14E" strokeWidth="4" strokeLinecap="round" />
      <path d="M132 376h40M431 379h56" stroke="#5FA8A0" strokeWidth="4" strokeLinecap="round" />
    </svg>
  );
}

export default function WorldSection() {
  return (
    <section id="world" className="section world-section" aria-labelledby="world-title">
      <div className="container split-grid world-grid">
        <div className="section-heading">
          <h2 id="world-title">A town you build one piece at a time</h2>
          <p>Use Solo Coins from chess to buy land, build a home and make your place in the world yours.</p>
          <Button href="/sign-in">Enter your world <span aria-hidden="true">↗</span></Button>
        </div>
        <div className="world-illustration"><TownIllustration /></div>
      </div>
    </section>
  );
}
