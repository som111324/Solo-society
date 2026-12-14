"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useDemo } from "./DemoProvider";
import BrandLogo from "@/components/BrandLogo";

const links = [
  { href: "/hub", label: "Home" },
  { href: "/play", label: "Play chess" },
  { href: "/world", label: "Your world" },
  { href: "/games", label: "Past games" },
  { href: "/chat", label: "Chat" },
];

export default function DemoShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const { progress, signOut } = useDemo();
  const isPlayPage = pathname === "/play";
  const isWorldPage = pathname === "/world";

  return (
    <div className={`demo-shell ${isPlayPage ? "demo-shell-play" : ""} ${isWorldPage ? "demo-shell-world" : ""}`}>
      {!isPlayPage && <header className="demo-header">
        <div className="container demo-header-inner">
          <Link href="/hub" className="demo-brand">
            <BrandLogo />
          </Link>
          <nav className="demo-nav" aria-label="App navigation">
            {links.map((link) => <Link key={link.href} href={link.href} aria-current={pathname === link.href || (link.href === "/games" && pathname.startsWith("/games/")) ? "page" : undefined}>{link.label}</Link>)}
          </nav>
          <div className="demo-account">
            <span className="demo-balance" aria-label={`${progress.coins} Solo Coins`}><span aria-hidden="true">✦</span>{progress.coins}</span>
            <button className="demo-signout" type="button" onClick={signOut}>Sign out</button>
          </div>
        </div>
      </header>}
      <main key={pathname} className={`container demo-main ${isPlayPage ? "demo-main-play" : ""} ${isWorldPage ? "demo-main-world" : ""}`}>{children}</main>
    </div>
  );
}
