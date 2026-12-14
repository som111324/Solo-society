import { WORLD_PLOTS } from "./demo";

export const DEMO_CHAT_STORAGE_KEY = "solo-society-demo-chat";

export const demoContacts = WORLD_PLOTS
  .filter((plot) => plot.kind === "neighbor" || plot.kind === "rental")
  .map((plot) => ({
    id: plot.id,
    name: plot.kind === "rental" ? `Host at ${plot.name}` : `Neighbor at ${plot.name}`,
    home: plot.name,
    isHost: plot.kind === "rental",
  }));

export type DemoMessage = { id: string; text: string; sentAt: number };
export type DemoThreads = Record<string, DemoMessage[]>;

export function readDemoThreads(): DemoThreads {
  try {
    const raw = JSON.parse(localStorage.getItem(DEMO_CHAT_STORAGE_KEY) ?? "null") as unknown;
    if (!raw || typeof raw !== "object" || Array.isArray(raw)) return {};
    const saved = raw as Record<string, unknown>;
    const threads: DemoThreads = {};
    for (const contact of demoContacts) {
      const messages = saved[contact.id];
      if (!Array.isArray(messages)) continue;
      threads[contact.id] = messages
        .filter((message): message is DemoMessage => Boolean(message && typeof message === "object" && typeof message.id === "string" && typeof message.text === "string" && message.text.length <= 500 && typeof message.sentAt === "number" && Number.isFinite(message.sentAt)))
        .slice(-100);
    }
    return threads;
  } catch {
    return {};
  }
}
