# Ares-9: Mars Mission

*Ares-9: Mars Mission — created from Val's ideas (VA3FOD), built with Gemini and Grok Bot*

A WebGL 3D sci-fi mystery first-person shooter for **phone** and **desktop**, set across a silent Martian research outpost. Three escalating sectors of keycard-and-combat investigation, espionage intel terminals, trolley-problem moral choices with a hidden third way, weathered Mars PBR visuals, and glide phone motion controls with haptic feedback. A computer uses the keyboard and mouse.

Use an HTTPS link (not a file opened from disk) for phone motion and vibration. Browsers usually allow those only on a secure site after you tap Deploy. The game loads Three.js from a CDN, so a network connection is needed.

## What's inside
- Three Mars Outpost Ares-9 sectors: **Redline Hab Ring**, **Subsurface Relay Vault**, and **Olympus Launch Core** (**The Warden Frame**).
- Sci-fi espionage story: tap-to-advance sector briefings and decryptable **Intel Terminals** that stay on screen until you tap to advance or clear them.
- Trolley-problem moral dilemmas at each sector's Extraction Relay, plus a discoverable **Hidden Third Way** unlocked by finding each sector's hidden **Encrypted Spy Node**, leading to four possible endings.
- Weapons: Pulse Blade, Pulse Sidearm, Scattergun, Rotary Cannon, Rocket Launcher.
- Red, blue, and yellow keycards; medkits, suit armor, ammo crates, and explosive canisters.
- Graphics quality: Ultra (full Mars lighting + floating dust), High (balanced 60 FPS), or Performance.
- Phone motion: a quick push of the phone away from you, then a stop, bursts you forward and glides smoothly to a stop over a few meters (harder push = faster start). A pull toward you brakes or glides you backward. Turning is your real body rotation about Earth-vertical (default **3×**, tunable) with fast-turn centripetal compensation and spherical gravity stabilization. Tilting the top of the phone **toward you aims up**, and away from you aims down, from the grip captured at start or when you tap **CAL**.
- **Stats**, saved on this device, and **About** with version info and an optional Interac e-Transfer tip line.

## How to play
Investigate each sector of Ares-9, fight hijacked security frames, decrypt Intel Terminals and hidden Spy Nodes, collect keycards to unlock matching airlocks, and access the Extraction Relay to throw the sector switch. In Sector 3, defeat **The Warden Frame** to unseal the Olympus Launch Core.

On a phone, tap **DEPLOY** and allow motion sensors if the browser asks. On a computer, **DEPLOY** uses the keyboard and mouse.

## Controls
| | Desktop | Phone |
|---|---|---|
| Move | W A S D (Shift = sprint). Hold right click to move forward | Push away and stop to glide forward (harder push = faster start). Pull toward you to brake or glide back. Optional FWD / BACK buttons in Settings |
| Look / Aim | Mouse (click the 3D view to lock cursor). Arrow keys also turn | Turn your body left or right. Tilt top of phone toward you to aim up, away to aim down. CAL re-centers grip; CTR recenters heading |
| Fire | Left click (hold for automatic) | FIRE |
| Doors / Intel / Relay | Space (E and F also work) | USE |
| Story text | Click anywhere or press Space / Enter | Tap anywhere to advance or clear |
| Switch weapon | 1–5 or mouse wheel | WPN |
| Minimap | M | MAP |
| Pause | P or Esc | PAUSE |

Made by Val, VA3FOD

Campaign data is in [`mars-campaign.js`](mars-campaign.js), phone-motion math is in [`motion-controls.js`](motion-controls.js), desktop input is in [`desktop-input.js`](desktop-input.js), and career stats are in [`stats-store.js`](stats-store.js). Run `npm test` to execute the full test suite.
