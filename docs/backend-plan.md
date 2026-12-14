# NestJS backend plan

## Current status

The NestJS project is now in `~/solo-backend`. Google OAuth entry/callback, database-backed sessions, `/api/v1/auth/me`, logout, health endpoints, OpenAPI docs, and auth tests are implemented. Prisma models and migrations now cover Player, Game, Move, and MatchRequest, including board FEN, both clocks, and move history. The frontend still uses demo sign-in. A PostgreSQL connection and Google OAuth credentials are needed to run a live sign-in test and connect the frontend. Game creation, move validation, and matchmaking endpoints are next.

## Goal

Replace the browser-only demo state with real accounts and server-owned games, Solo Coins, plots, homes, and messages. Keep the existing Next.js frontend and its visual design.

## Stack and layout

- Keep the Next.js app in `~/solo-society`. Build the NestJS application in the sibling folder `~/solo-backend` with its own npm scripts.
- Use PostgreSQL and Prisma migrations for persistent data.
- Use NestJS REST endpoints for reads and actions, and a Socket.IO gateway for live chess and chat updates.
- Handle Google OAuth in NestJS. Use secure, HTTP-only session cookies; never put session tokens in `localStorage`.
- Publish an OpenAPI contract from NestJS and generate TypeScript API types for the Next.js app.
- Run Next.js and NestJS as separate services. NestJS needs a persistent process for Socket.IO. Add Redis only when multiple NestJS instances or larger matchmaking queues require it.

For local development, use Next.js on `localhost:3000` and NestJS on `localhost:4000`, with credentialed CORS restricted to the frontend origin. In production, use HTTPS app and API subdomains, exact CORS origins, and CSRF protection for cookie-authenticated writes.

## Backend modules

| Module | Owns |
| --- | --- |
| Auth and users | Google identity, sessions, profile basics |
| Chess | Bot and online games, legal moves, results, clocks, saved move history |
| Matchmaking | Random opponents by time control, private pairing codes |
| Wallet | Solo Coin ledger, balances, reward limits |
| World | Plot catalog, purchases, homes, rental listings |
| Chat | Conversations, messages, block and report controls |
| Waitlist | Email signups, replacing the current log-only route |

## Data model

- `User`, `Session`
- `Game`, `GamePlayer`, `GameMove`, `MatchQueueEntry`, `FriendInvite`
- `WalletEntry` with a unique reward reference per game; balance is derived or cached from ledger entries
- `Plot`, `PlotOwnership`, `Home`, `RentalListing`
- `Conversation`, `ConversationMember`, `Message`, `BlockedUser`
- `WaitlistEntry`

Use database transactions for game completion and rewards, land purchases, and home construction. A plot must have only one owner. Repeated requests must not award coins or purchase land twice.

Each `GameMove` should store its sequence number, from/to squares, promotion when present, SAN notation, and timestamp. The server can rebuild any board position from these moves; saving the resulting FEN as well makes review and reconnect faster.

## API and live events

- Auth: Google sign-in/callback, `GET /me`, `POST /auth/logout`.
- Chess: create a bot game, submit a move, resign, get a game, list past games. The client sends a move; NestJS validates it with `chess.js`, records it, makes the bot reply, and decides the result. The browser never submits its own coin reward.
- Online chess: join or leave a queue for 2, 10, or 20 minutes per player; create and join a private code; reconnect to an active game. The server owns turn order and clock deadlines.
- Wallet and world: get balance and plots; buy a plot; build a home; update a rental listing.
- Chat: list conversations, load messages, send a message, block or report a user.
- Socket.IO sends authenticated game moves, clock state, match results, and new chat messages to the relevant users. REST remains the source for reloading state after reconnecting.

## Build order

1. **Foundation and sign-in:** scaffold NestJS, PostgreSQL, Prisma, environment configuration, migrations, Google OAuth, session cookies, and `GET /me`. Replace demo sign-in in Next.js.
2. **Bot game and coins:** move bot play and result validation to NestJS. Save every move and result. Add the wallet ledger and award Solo Coins once for an eligible completed game. Connect the existing Past games screen to the API.
3. **Land and homes:** seed the current 100 plot IDs and prices. Move buying, building, and listing actions to server transactions. Connect the town and coin balance to the API.
4. **Online chess:** add authenticated matchmaking, private pairing codes, server clocks, Socket.IO updates, and reconnect behavior.
5. **Real chat and rentals:** replace sample neighbors with real users and delivered messages. Add block/report and message rate limits before opening live chat. Build rental requests and host acceptance after ownership works.
6. **Launch checks:** move the waitlist to persistent storage, test key journeys, add logs, backups, rate limits, and deployment configuration.

## Migration from the demo

Keep local demo games available for personal review during development, but do not import browser-stored coins, game rewards, or plot ownership into real accounts. Those values can be edited locally. Once server-backed flows are ready, the server becomes the only source of truth for them.

## Decisions to settle before implementation

- The daily limit and eligibility rule for rewarded chess games.
- Whether a loss or draw earns the same amount as a win. The current demo awards coins for any completed game and none for resignation.
- Whether online games allow takebacks. The current takeback is for bot games only.
- Rental price, duration, and whether rent uses Solo Coins.
