"use client";

import { useState, type FormEvent } from "react";

export default function WaitlistSection() {
  const [status, setStatus] = useState<"idle" | "submitting" | "success" | "error">("idle");

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    if (!form.reportValidity()) return;

    const email = new FormData(form).get("email");
    if (typeof email !== "string" || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setStatus("error");
      return;
    }

    setStatus("submitting");
    try {
      const response = await fetch("/api/waitlist", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email }),
      });
      if (!response.ok) throw new Error("Waitlist request failed");
      form.reset();
      setStatus("success");
    } catch {
      setStatus("error");
    }
  }

  return (
    <section id="join" className="section join-section" aria-labelledby="join-title">
      <div className="container">
        <div className="join-card">
          <div className="join-decor decor-one" aria-hidden="true">✦</div>
          <div className="join-decor decor-two" aria-hidden="true">✳</div>
          <h2 id="join-title">Your room is waiting</h2>
          <form className="waitlist-form" onSubmit={handleSubmit}>
            <label className="sr-only" htmlFor="waitlist-email">Email address</label>
            <input id="waitlist-email" name="email" type="email" placeholder="Your email address" autoComplete="email" required disabled={status === "submitting"} />
            <button className="button button-primary" type="submit" disabled={status === "submitting"}>
              {status === "submitting" ? "Joining…" : "Join the waitlist"} <span aria-hidden="true">↗</span>
            </button>
          </form>
          <p className="form-status" role="status" aria-live="polite">
            {status === "success" ? "You’re on the list. We’ll email you when we open." : status === "error" ? "That didn’t go through. Please try again." : "\u00a0"}
          </p>
        </div>
      </div>
    </section>
  );
}
