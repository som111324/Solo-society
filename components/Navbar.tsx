"use client";

import { useState } from "react";
import Button from "./Button";
import BrandLogo from "./BrandLogo";

const links = [
  { label: "How it works", href: "#how" },
  { label: "Play", href: "#play" },
  { label: "Your World", href: "#world" },
];

function Logo() {
  return (
    <a href="#top" className="brand" aria-label="The Solo Society, back to top">
      <BrandLogo />
    </a>
  );
}

export default function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <header className="site-header">
      <div className="nav-inner container">
        <Logo />
        <nav className="desktop-nav" aria-label="Main navigation">
          {links.map((link) => <a key={link.href} href={link.href}>{link.label}</a>)}
        </nav>
        <div className="desktop-actions">
          <a className="signin-link" href="/sign-in">Sign in</a>
          <Button href="/sign-in">Start building <span aria-hidden="true">↗</span></Button>
        </div>
        <button
          className="menu-toggle"
          type="button"
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
          aria-controls="mobile-navigation"
          onClick={() => setOpen((current) => !current)}
        >
          <span className={open ? "menu-lines is-open" : "menu-lines"} aria-hidden="true"><i /><i /><i /></span>
        </button>
      </div>
      <nav id="mobile-navigation" className={`mobile-nav ${open ? "is-open" : ""}`} aria-label="Mobile navigation" inert={!open}>
        <div className="container mobile-nav-inner">
          {links.map((link) => <a key={link.href} href={link.href} onClick={() => setOpen(false)}>{link.label}</a>)}
          <a href="/sign-in" onClick={() => setOpen(false)}>Sign in</a>
          <Button href="/sign-in" onClick={() => setOpen(false)}>Start building <span aria-hidden="true">↗</span></Button>
        </div>
      </nav>
    </header>
  );
}
