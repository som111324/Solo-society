"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import Image from "next/image";
import { DEMO_AUTH_EVENT, DEMO_AUTH_KEY } from "@/lib/demo";

export default function SignInPage() {
  const router = useRouter();
  const [error, setError] = useState("");

  function continueDemo() {
    try {
      localStorage.setItem(DEMO_AUTH_KEY, "true");
      window.dispatchEvent(new Event(DEMO_AUTH_EVENT));
      router.replace("/play");
    } catch {
      setError("Demo sign-in could not be saved in this browser. Please allow site storage and try again.");
    }
  }

  return (
    <main className="signin-page">
      <div className="signin-card">
        <Link href="/" className="signin-back">← Back to home</Link>
        <Image className="signin-logo" src="/images/solo-logo.png" width={488} height={258} alt="The Solo Society" priority />
        <h1>Step into your world</h1>
        <p>Play chess, earn Solo Coins and make a place of your own.</p>
        <button className="google-demo-button" type="button" onClick={continueDemo}>
          <span className="google-letter" aria-hidden="true">G</span>
          Continue with Google (demo)
        </button>
        {error && <p className="signin-error" role="alert">{error}</p>}
        <p className="demo-disclosure">Demo sign-in only. No Google account is connected yet, and progress is saved in this browser.</p>
      </div>
    </main>
  );
}
