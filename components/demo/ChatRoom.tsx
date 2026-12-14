"use client";

import { useState, type FormEvent } from "react";
import Link from "next/link";
import { DEMO_CHAT_STORAGE_KEY, demoContacts, readDemoThreads, type DemoThreads } from "@/lib/chat";

export default function ChatRoom({ initialNeighborId }: { initialNeighborId?: string }) {
  const firstContact = demoContacts.find((contact) => contact.id === initialNeighborId) ?? demoContacts[0];
  const [selectedId, setSelectedId] = useState(firstContact.id);
  const [threads, setThreads] = useState<DemoThreads>(() => typeof window === "undefined" ? {} : readDemoThreads());
  const [search, setSearch] = useState("");
  const [draft, setDraft] = useState("");
  const [status, setStatus] = useState("");
  const selected = demoContacts.find((contact) => contact.id === selectedId) ?? firstContact;
  const messages = threads[selected.id] ?? [];
  const visibleContacts = demoContacts.filter((contact) => contact.name.toLowerCase().includes(search.trim().toLowerCase()));

  function selectContact(id: string) {
    setSelectedId(id);
    setDraft("");
    setStatus("");
  }

  function sendMessage(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const text = draft.trim();
    if (!text) return;
    const message = { id: crypto.randomUUID(), text, sentAt: Date.now() };
    const next = { ...threads, [selected.id]: [...messages, message].slice(-100) };
    setThreads(next);
    localStorage.setItem(DEMO_CHAT_STORAGE_KEY, JSON.stringify(next));
    setDraft("");
    setStatus("Saved in this browser. This demo does not deliver messages to other people.");
  }

  return <section className="chat-page" aria-labelledby="chat-heading">
    <div className="demo-page-heading chat-heading">
      <h1 id="chat-heading">Chat with neighbors</h1>
      <p>Say hello to someone in the town. Conversations are a local demo for now.</p>
    </div>
    <div className="chat-layout">
      <aside className="chat-people" aria-label="Demo neighbors">
        <label htmlFor="chat-search">Find a neighbor</label>
        <input id="chat-search" type="search" value={search} onChange={(event) => setSearch(event.target.value)} placeholder="Search homes" />
        <div className="chat-contact-list">
          {visibleContacts.length === 0 ? <p className="chat-empty-search">No neighbors found.</p> : visibleContacts.map((contact) => <button key={contact.id} className="chat-contact" type="button" aria-pressed={selected.id === contact.id} onClick={() => selectContact(contact.id)}>
            <span className="chat-avatar" aria-hidden="true">⌂</span>
            <span className="chat-contact-copy"><strong>{contact.name}</strong><small>{threads[contact.id]?.at(-1)?.text ?? "Sample profile · Say hi"}</small></span>
          </button>)}
        </div>
      </aside>
      <div className="chat-thread">
        <header className="chat-thread-header">
          <span className="chat-avatar chat-avatar-large" aria-hidden="true">⌂</span>
          <span><h2>{selected.name}</h2><small>{selected.isHost ? "Rental host" : "Town neighbor"} · Sample profile near {selected.home}</small></span>
        </header>
        <p className="chat-disclosure">Messages are saved on this device. No real person receives them yet.</p>
        <div className="chat-message-list" role="log" aria-label={`Messages with ${selected.name}`} aria-live="polite">
          {messages.length === 0 ? <div className="chat-empty-state"><span aria-hidden="true">✉</span><h3>Start with a hello</h3><p>Introduce yourself to this neighbor in the demo chat.</p><button type="button" onClick={() => setDraft("Hi! I’m new to the neighborhood.")}>Write a greeting</button></div> : messages.map((message) => <div key={message.id} className="chat-sent-message"><strong>You</strong><p>{message.text}</p></div>)}
        </div>
        <form className="chat-compose" onSubmit={sendMessage}>
          <label htmlFor="chat-message">Your message to {selected.name}</label>
          <div className="chat-compose-row"><textarea id="chat-message" value={draft} onChange={(event) => setDraft(event.target.value)} maxLength={500} rows={2} placeholder="Write an introduction…" /><button className="button button-primary" type="submit" disabled={!draft.trim()}>Send</button></div>
          <p role="status" aria-live="polite">{status}</p>
        </form>
      </div>
    </div>
    <Link className="chat-world-link" href="/world">← Back to the town</Link>
  </section>;
}
