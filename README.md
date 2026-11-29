# AYUSH404 — THE LINE

> **HAUNTED — THE LAST TRANSMISSION**  
> An abandoned telegraph exchange that intercepts unregistered URLs with a genuine HTTP 404 response.

## Story

Decades ago, at exactly **03:17**, a regional telegraph relay network known as **THE LINE** went silent. All twelve registered stations reported carrier loss—except one relay that kept transmitting to addresses that no longer existed.

When a visitor requests any nonexistent URL on this domain, the request is intercepted by the sealed Central Exchange. To return to the Living Network (`/`), the visitor must investigate nine physical relay stages, uncover what happened at 03:17, and answer whoever is still on the line.

## Architecture (Genuine HTTP 404)

- **`/` (`index.html`)** — The Living Network homepage, served with **HTTP 200**.
- **`/*` (`404.html`)** — Any nonexistent route (e.g., `/station/forgotten-relay`, `/messages/0317`, `/anything/that/does/not/exist`) is served directly by Vercel's edge `404.html` handling with a **genuine HTTP 404** document status.
- All static assets (`/styles.css`, `/app.js`, `/home.js`) use root-relative paths so they resolve cleanly from any arbitrary nested 404 path.

## The 9 Interactive Stages

1. **The Incoming Signal** — Throw the main receiver breaker and lock onto the unregistered carrier.
2. **The Dead Relay** — Inspect the 12-station SVG network map and flag the decommissioned relay (`STN-09 Kestrel Post`) still pulsing at 03:17.
3. **The Missing Ledger** — Examine the archival operator's ledger with the UV Loupe to uncover the struck-out 03:17 entry.
4. **Decode the Transmission** — Use the visual signal lamp and Morse reference key to decode `"STILL HERE"`.
5. **Reconnect the Wires** — Patch the four copper relay lines (`CENTRAL -> KESTREL`, `CARRIER -> 0317`, `GROUND -> RELAY-13`, `RETURN -> LIVE`).
6. **The Frequency Room** — Tune the custom analog rotary dial and live Canvas oscilloscope to `317.4 kHz`.
7. **The Operator's Message** — Slot the collected evidence tokens into the redaction reader to reveal Clara Vance's final log.
8. **The Final Switchboard** — Engage the four repaired circuits in sequence (`POWER -> CARRIER -> KESTREL -> RETURN`) and transmit acknowledgement.
9. **Restore the Line** — Watch the network illuminate, the stopped `03:17` clock tick forward to `03:18`, and return to the Living Network (`/`).

## 7 Additional Easter Eggs

1. **The 03:17 Idle Whisper** — Leaving the exchange idle for 25 seconds prints `...IS ANYONE STILL AT THE BOARD? // 03:17` on the paper tape.
2. **Hidden Station `RELAY-13`** — Clicking the faint unlabelled interference blip on the Stage 2 network map reveals `RELAY-13 (SUB-BASEMENT EXCHANGE)`.
3. **Telegraph Key `SOS` Reply** — Tapping `... --- ...` (`SOS`) on the persistent Brass Telegraph Key triggers `"NO RESCUE. ONLY THE LINE."`
4. **Dynamic URL Trace** — Clicking **Trace Origin** on the Paper Tape Tray prints a message referencing the visitor's exact requested missing URL.
5. **Retroactive Ledger Alteration** — Revisiting Stage 3 after completing Stage 5 reveals fresh red ink: `"YOU CONNECTED IT. GOOD."`
6. **The Stopped Clock Plaque** — Clicking the `03:17` analog clock face reveals `"DO NOT WIND PAST 03:17 — C.V."`
7. **Analog Web Audio Synthesizer** — Toggling `Audio: On` enables pure Web Audio API relay clicks, Morse tones, and feedback (muted by default, zero autoplay).

## Technologies

- Vanilla **HTML5**, **CSS3** (custom properties, CSS Grid, SVG, Canvas), and **JavaScript (ES6+)** — zero runtime dependencies.
- Pure **Web Audio API** for optional synthesized telegraph audio.
- **Vercel** static hosting with native `404.html` HTTP 404 status handling.

## Local Setup

```bash
git clone https://github.com/Ayushmishra-2030/ayush404.git
cd ayush404
npm run dev
```

Verify HTTP status codes locally:

```bash
npm run test:http
```

## Links

- **GitHub Repository:** https://github.com/Ayushmishra-2030/ayush404
- **Live Deployment:** https://ayush404-seven.vercel.app

## Third-Party Credits & Licences

- **Typography:** Google Fonts (`Cinzel`, `IBM Plex Mono`, `Special Elite`) loaded via `fonts.googleapis.com` (SIL Open Font License 1.1).
- **Audio & Graphics:** All SVG instruments, Canvas oscilloscope waveforms, and Web Audio synthesis are original code.

## AI Assistance Disclosure

This project was designed, coded, and verified with the assistance of Google's Gemini AI coding agent in Antigravity, under the direction and review of the project author (Ayush Mishra).
