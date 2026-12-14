# The Solo Society landing page

Marketing landing page and front-end demo built with Next.js App Router, TypeScript and Tailwind CSS.

The implementation order for a NestJS backend is in [docs/backend-plan.md](docs/backend-plan.md).

## Run locally

```bash
npm install
npm run dev
```

Open the **Local** URL printed by `npm run dev`. The port may be 3001 if another app is already using 3000. The development server allows this machine’s current LAN addresses through `next.config.ts`; restart the server if your network address changes.

## Try the demo

Choose **Start building** on the landing page. **Continue with Google** is a clearly labeled demo button that opens the chess screen directly; it does not contact Google or authenticate a real user. On the play screen, choose **Play bot**, **Play online**, or **Invite friend**. The bot is playable in the browser: `chess.js` enforces legal moves, the relaxed bot chooses a random legal move, and the focused bot prefers captures. It is not a chess engine. Moves make a quiet sound that you can mute beside the board. During a bot game, **Undo last turn** takes back your move and the bot’s reply. The move list lets you inspect earlier positions without changing the live game.

Finished and resigned bot games are saved in this browser, including the result, date, opponent, Solo Coins earned, and every move. Open **Past games** to review one after leaving the chess page. The saved archive holds the most recent 40 games on this device. It is not tied to a real account, and clearing browser storage removes it. Reviewing a saved game does not award coins again. The online panel lets you choose 2, 10, or 20 minutes per player. Online matchmaking and friend pairing need a multiplayer backend; the time selection and pairing code are UI previews. The ad area is a placeholder. Finish a bot game to earn Solo Coins, or resign without a reward. The result screen offers a rematch and a link to the virtual world. Claim land and build a home there.

The full-screen town has 100 plots, roads, a square, several billboards, Jagannath Mandir, a shopping mall, a cafés area, Marine Drive, and example neighboring homes, including homes marked for rent. Use the direction pad or destination menu to explore. Selecting a plot or place opens its details panel; the map starts with the panel closed. Open plots have different Solo Coin prices. You can buy multiple plots, build on each one, and preview listing your homes for rent. Selecting an example neighbor or rental home opens their sample profile in the dedicated chat page. You can write messages there; they persist in this browser only and are not delivered to real people. Rental bookings do not connect to other people or pay out coins yet. Demo sign-in, progress, saved games, and chat messages are stored in this browser’s `localStorage`. The shared state lives in `components/demo/DemoProvider.tsx`, and the demo routes are `app/(demo)/hub`, `app/(demo)/play`, `app/(demo)/games`, `app/(demo)/world`, and `app/(demo)/chat`. Before launch, replace demo sign-in with real Google OAuth, move coin awards and purchases to a server and database, validate completed games on the server, and connect chat to authenticated users and persistent message storage.

Roadside trees and six selectable neighborhood stores add detail around the homes. The stores are visual previews; shopping transactions are not connected yet.

## Hero video

Put the looping, silent hero video at `public/videos/hero.mp4`. A temporary illustrated poster is already at `public/videos/hero-poster.jpg`; replace it with a still from your video. These become `/videos/hero.mp4` and `/videos/hero-poster.jpg` in the browser. Use a 16:9 poster matching the first video frame for a smooth load. The page layout reserves space for both files.

## Waitlist storage

The endpoint is in `app/api/waitlist/route.ts`. Replace the marked `TODO` with a database insert before publishing. It currently logs normalized email addresses on the server. Its in-memory rate limit is intended as a simple local safeguard; use shared storage if deploying across multiple server instances.

## Checks

```bash
npm run build
npm run lint
```
