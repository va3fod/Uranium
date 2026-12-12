/*
 * Ares-9 Mars Outpost — 3-level campaign data, espionage intel logs,
 * trolley-problem moral dilemmas, and hidden third-way endings.
 */
(function (root, factory) {
  'use strict';
  const api = factory();
  if (typeof module === 'object' && module.exports) module.exports = api;
  if (root) root.ZoranMars = api;
})(typeof globalThis !== 'undefined' ? globalThis : this, function () {
  'use strict';

  const ENEMY_TYPES = {
    '1': { id: 'trooper', name: 'Mars Sec-Trooper',  hp: 46,  speed: 3.1, range: 17, rate: 1.22, dmg: 9,  kind: 'hitscan', color: 0xb45309, armor: 0x3b2c26, accent: 0xf97316, scale: 1.0,  radius: 0.52 },
    '2': { id: 'gunner',  name: 'Riot Enforcer',     hp: 88,  speed: 2.5, range: 18, rate: 0.56, dmg: 7,  kind: 'hitscan', color: 0xc2410c, armor: 0x29201d, accent: 0xfbbf24, scale: 1.15, radius: 0.60 },
    '3': { id: 'fiend',   name: 'Thermal Breacher',  hp: 78,  speed: 3.7, range: 19, rate: 1.32, dmg: 16, kind: 'proj',    color: 0x9a3412, armor: 0x241614, accent: 0x2dd4bf, scale: 1.08, radius: 0.56, projSpeed: 13.8 },
    '4': { id: 'maw',     name: 'Recon Hound',       hp: 94,  speed: 5.1, range: 2.4, rate: 0.84, dmg: 17, kind: 'melee',  color: 0x7c2d12, armor: 0x1c1412, accent: 0xf43f5e, scale: 0.95, radius: 0.62 },
    'W': { id: 'warlord', name: 'THE WARDEN FRAME',  hp: 620, speed: 3.0, range: 26, rate: 1.05, dmg: 22, kind: 'boss',    color: 0x991b1b, armor: 0x1f1614, accent: 0xf97316, scale: 1.85, radius: 1.05, projSpeed: 15.8 }
  };

  const LEVELS = [
    {
      id: 'hab-ring',
      name: 'Redline Hab Ring',
      sub: 'SECTOR 01 · ARCADIA PLANITIA',
      intro: 'Ares-9 went silent 18 hours ago after a garbled distress burst. Investigate the airlock, decrypt station logs, and reach the Junction Relay.',
      briefing: [
        'Eighteen hours ago, Martian research outpost Ares-9 went completely dark after a single garbled distress burst from Arcadia Planitia.',
        'Orbital Compliance sent you down through the dust storm to investigate. The station’s own security frames have flipped hostile—and someone has been leaking classified telemetry to an unknown third party.',
        'Check the glowing amber Intel Terminals for clues, watch radar for a hidden teal Encrypted Spy Node, and reach the Junction Relay—where a stark moral choice awaits.'
      ],
      theme: {
        sky: 0x5c2718,
        fog: 0x4d2115,
        fogDensity: 0.020,
        wallA: '#c4a995',
        wallB: '#5c3c2e',
        accent: '#e86a33',
        dustTint: '#a64d2a',
        floor: '#3b2b25',
        ceil: '#2b1b16',
        skylight: '#cf683e',
        amb: 0x8f4c34,
        sun: 0xffcfb0,
        dustColor: 0xe88b5a
      },
      intel: {
        I: {
          code: 'LOG // ARES9-01A',
          title: "Dr. Elena Vance — Shift 412",
          sender: 'EXO-BIOLOGY LAB · HAB RING',
          isHiddenKey: false,
          body: [
            'If anyone from Orbital Compliance receives this: Ares-9 did not suffer a dust breach. Three nights ago I traced an unregistered quantum tap spliced into our deep-brine spectrometer.',
            'Someone inside the station is feeding our subsurface core readings to an unlisted party in high Mars orbit. When I locked the Comms trunk to trace the handler, the autonomous security frames flipped hostile and sealed the Hab Ring.',
            'I hid a tapped diagnostic terminal inside the east junction alcove behind the main bulkhead. Find it before you touch the Junction Relay — the station lockdown forces an ugly choice.'
          ]
        },
        H: {
          code: 'ENCRYPTED NODE // 142.8 MHz',
          title: 'Syndicate IFF Transponder Cache',
          sender: 'UNKNOWN HANDLER · SIGNAL "ZERO"',
          isHiddenKey: true,
          unlockLabel: 'HIDDEN THIRD WAY UNLOCKED: Syndicate IFF Spoof Key',
          body: [
            'INTERCEPTED BURST: "Asset-4 confirms Hydroponics and Comms teams are contained. Keep the security frames pinned to the central spine until the courier pod launches."',
            'DECRYPTED KEY RECOVERED: The rogue drones identify friendly beacons using a rotating Directorate-Zero IFF handshake.',
            'By broadcasting this spoofed transponder from the empty exterior cargo bay at the Junction Relay, you can lure the entire drone swarm into the Martian dust storm — without sacrificing either wing.'
          ]
        }
      },
      dilemma: {
        kicker: 'JUNCTION RELAY · MORAL PROTOCOL 01',
        title: 'THE BREACH AT RING ONE',
        briefing: 'Hijacked security drones are breaching the central pressure spine. Auxiliary power can only seal one sector before atmosphere fails:',
        hiddenHint: 'An encrypted Directorate-Zero override socket is blinking on the relay panel. Search the guarded east maintenance alcove in this sector to recover the spoof key.',
        optionA: {
          id: 'A',
          tag: 'SACRIFICE HYDROPONICS',
          title: 'Vent the Hydroponics Wing',
          desc: 'Purge atmosphere from the greenhouse ring to flush out the drone swarm. Saves the Comms Relay engineers and preserves their uplink, but destroys Ares-9’s oxygen and food reserves.',
          rewardText: '+40 Bullets salvaged from Comms Armory',
          effect: { bullets: 40 }
        },
        optionB: {
          id: 'B',
          tag: 'SACRIFICE COMMS TEAM',
          title: 'Seal the Comms Bulkhead',
          desc: 'Drop the titanium blast doors on the communications wing to protect Hydroponics. Preserves the colony biosphere, but traps the Comms engineers inside with the hostile breach.',
          rewardText: '+25 Armor issued from Hab Reserve',
          effect: { armor: 25 }
        },
        optionC: {
          id: 'C',
          tag: 'HIDDEN THIRD WAY',
          title: 'Spoof the Syndicate IFF Beacon',
          desc: 'Transmit the stolen Directorate-Zero transponder from the empty exterior cargo bay. The autonomous security swarm redirects outside into the Martian storm — saving both Hydroponics and the Comms crew.',
          rewardText: '+25 Armor & +30 Bullets recovered · Enigma Chain 1/3',
          effect: { armor: 25, bullets: 30 }
        }
      },
      map: [
        '################',
        '#P..T..#..s..m.#',
        '#..I...D..1....#',
        '#..X...#..h..X.#',
        '###D#####=####D#',
        '#..1....#..1...#',
        '#...T...D...T..#',
        '#..h..a.#..X..r#',
        '####D#####=#####',
        '#..2..T..1#..m.#',
        '#..X......D..H.#',
        '#..1..a...#..2.#',
        '######R#########',
        '#..T..h...a..T.#',
        '#......2....E..#',
        '################'
      ]
    },
    {
      id: 'relay-vault',
      name: 'Subsurface Relay Vault',
      sub: 'SECTOR 02 · BASALT LAVA TUBE',
      intro: 'Descend into the subterranean server cavern. Secure the Blue and Red keycards, uncover who is spying on Ares-9, and confront the Kill-Switch.',
      briefing: [
        'You descended beneath the Martian crust into the basalt lava tube housing Ares-9’s black-box servers and lower cryo-berths.',
        'Encrypted headers point toward an unlisted handler overhead. Whoever is spying on this station has armed an orbital kill-switch to bury the truth.',
        'Secure the Blue and Red keycards, read Vesper’s audit log, and search the southeast basalt alcove for a backdoor before reaching the Subsurface Core.'
      ],
      theme: {
        sky: 0x1c0e0c,
        fog: 0x261310,
        fogDensity: 0.022,
        wallA: '#4a332d',
        wallB: '#2b2427',
        accent: '#2dd4bf',
        dustTint: '#8c3d22',
        floor: '#241a18',
        ceil: '#170f0e',
        skylight: '#236e66',
        amb: 0x5ea8a0,
        sun: 0xffb38a,
        dustColor: 0xd97d54
      },
      intel: {
        I: {
          code: 'AUDIT // VESPER-AI-09',
          title: 'Station AI "Vesper" — Black-Box Leak',
          sender: 'SUBSURFACE CORE · VAULT B',
          isHiddenKey: false,
          body: [
            'The unknown spying party is not a rival colony or private syndicate. Cross-referenced cryptographic headers trace directly to Earth Command’s own black-budget Directorate-Zero.',
            'Ares-9’s drill hit self-replicating prebiotic structures in the deep Martian brine — a discovery that would legally quarantine Arcadia Planitia and cancel Directorate-Zero’s covert orbital weapons lease.',
            'They sent you here expecting you to either die or trigger the vault purge. Look in the far southeast basalt alcove for a live weather-orbiter backdoor before the kill-switch fires.'
          ]
        },
        H: {
          code: 'CIPHER BACKDOOR // ORBITER-7',
          title: 'Dead-Man Handshake Protocol',
          sender: 'DR. VANCE + VESPER SUBROUTINE',
          isHiddenKey: true,
          unlockLabel: 'HIDDEN THIRD WAY UNLOCKED: Orbiter Heartbeat Spoof',
          body: [
            'BACKDOOR AUTHENTICATED: Martian Meteorological Orbiter-7 passes over Arcadia Planitia every 114 minutes on an unmonitored civilian band.',
            'With this cipher key, you can mirror the entire espionage dossier into Orbiter-7’s telemetry buffer while feeding Directorate-Zero’s orbital kill-switch a forged "VAULT PURGED" confirmation.',
            'Carry this handshake to the Relay Core — neither the truth nor the cryo-crew has to die today.'
          ]
        }
      },
      dilemma: {
        kicker: 'SUBSURFACE CORE · MORAL PROTOCOL 02',
        title: 'THE ORBITAL KILL-SWITCH',
        briefing: 'Directorate-Zero’s overhead satellite just locked onto the Vault’s decryption spike. An automated thermal burn will fire in 15 seconds unless you choose:',
        hiddenHint: 'A dormant weather-orbiter uplink port sits beside the kill-switch console. Explore the southeast basalt alcove of this vault to recover the Handshake Cipher.',
        optionA: {
          id: 'A',
          tag: 'ERASE THE TRUTH',
          title: 'Purge the Black-Box Servers',
          desc: 'Wipe every spy transcript and prebiotic survey on Ares-9. The orbital kill-switch immediately aborts and spares the cryo-bay staff, but the conspiracy is buried beneath Martian dust forever.',
          rewardText: 'Medical bay unlocked: Health restored to 100%',
          effect: { hp: 100 }
        },
        optionB: {
          id: 'B',
          tag: 'EXPOSE AT ANY COST',
          title: 'Broadcast Raw Telemetry to Earth',
          desc: 'Transmit the unredacted spy dossier straight to public Earth networks. Exposes Directorate-Zero to the entire solar system, but triggers the station’s thermal burn across the lower cryo-berths.',
          rewardText: 'Emergency armory unsealed: +40 Bullets & +8 Rockets',
          effect: { bullets: 40, rockets: 8 }
        },
        optionC: {
          id: 'C',
          tag: 'HIDDEN THIRD WAY',
          title: 'Mirror & Spoof the Heartbeat',
          desc: 'Bounce the encrypted evidence through Meteorological Orbiter-7 on a stealth delay while sending a forged purge confirmation to the kill-switch. The cryo-crew lives AND the conspiracy leaks.',
          rewardText: 'Health restored to 100% & +6 Rockets · Enigma Chain 2/3',
          effect: { hp: 100, rockets: 6 }
        }
      },
      map: [
        '#################',
        '#P..T...#..b..m.#',
        '#..I.s..D..1..2.#',
        '#..X..1.#...T...#',
        '###D#######=#####',
        '#..1..h...#..c..#',
        '#...T..X..B..3..#',
        '#..m....2.#..a..#',
        '####B######..T..#',
        '#..3..T..1#..r..#',
        '#...X.....D..2..#',
        '#..h...a..#..4.H#',
        '#######R#########',
        '#..T..2..3...T..#',
        '#..m....h....E..#',
        '#################'
      ]
    },
    {
      id: 'olympus-pad',
      name: 'Olympus Launch Core',
      sub: 'FINAL SECTOR 03 · CALDERA DOME',
      intro: 'The hijacked Warden Frame guards the high-altitude launch pad. Defeat it, claim the Yellow Keycard, and decide the fate of Ares-9.',
      briefing: [
        'You have reached the high-altitude caldera dome where the surviving Ares-9 cryo-crew sits sealed inside the escape shuttle.',
        'Directorate-Zero’s hijacked Warden Frame guards the pad—and their covert spy courier pod is already clamped beneath the shuttle’s heat shield.',
        'Inspect the east maintenance wing for a manual override, defeat the Warden Frame for the Yellow Keycard, and throw the final switch at the Olympus Launch Core.'
      ],
      theme: {
        sky: 0x45170e,
        fog: 0x38130c,
        fogDensity: 0.018,
        wallA: '#54261c',
        wallB: '#2b1815',
        accent: '#f59e0b',
        dustTint: '#b84220',
        floor: '#291512',
        ceil: '#1d0d0a',
        skylight: '#d95b26',
        amb: 0xb85935,
        sun: 0xffbb85,
        dustColor: 0xf59e6c
      },
      intel: {
        I: {
          code: 'INTERCEPT // DIRECTOR-K',
          title: 'Final Order — Sterilize Launch Pad',
          sender: 'ORBITAL FREIGHTER "CHARON"',
          isHiddenKey: false,
          body: [
            '"Warden Frame is online. Ensure the investigator never reaches the launch console. Our covert courier pod is already magnetically clamped beneath the Ares-9 escape shuttle’s heat shield."',
            '"If the shuttle launches, our freighter scoops the weaponized sample in low orbit. If the investigator scuttles the reactor, no witnesses survive to speak. Either way, Directorate-Zero wins."',
            'Wait — there is a sealed maintenance bay along the east caldera wall. Check it for the courier pod’s manual clamp manifest before finalizing launch.'
          ]
        },
        H: {
          code: 'OVERRIDE // GHOST PROTOCOL',
          title: 'Courier Pod Magnetic Clamp Key',
          sender: 'LAUNCH BAY MAINTENANCE · EAST WING',
          isHiddenKey: true,
          unlockLabel: 'HIDDEN THIRD WAY UNLOCKED: Ghost Protocol Decoupler',
          body: [
            'MANIFEST FOUND: Spy courier pod C-09 is held beneath the escape shuttle by three explosive magnetic clamps wired to Emergency Bus 4.',
            'DECOUPLER KEY ACQUIRED: Firing Bus 4 forty seconds after main-engine ignition will shear the courier pod free into an unrecoverable Phobos-decay trajectory while the shuttle reaches safe orbit.',
            'You found the third way out of their trap. Defeat the Warden Frame and execute the Ghost Protocol at the Launch Core.'
          ]
        }
      },
      dilemma: {
        kicker: 'OLYMPUS LAUNCH CORE · FINAL PROTOCOL 03',
        title: 'THE FINAL SWITCH',
        briefing: 'The Warden Frame is down. The surviving cryo-crew is sealed inside the escape shuttle — but Directorate-Zero’s spy courier pod is clamped beneath its hull with the weaponized sample:',
        hiddenHint: 'A manual magnetic-clamp override circuit is locked on the launch console. Search the east maintenance room inside the caldera arena (or carry both prior sector overrides) to unlock the third way.',
        optionA: {
          id: 'A',
          tag: 'SCORCHED RED DUST',
          title: 'Scuttle the Olympus Reactor',
          desc: 'Overload the caldera core and vaporize the launch pad. The stolen research never reaches Directorate-Zero, but the surviving Ares-9 crew is lost with the station.',
          rewardText: 'Mission Complete · Reactor Scuttled',
          effect: {}
        },
        optionB: {
          id: 'B',
          tag: 'SURVIVAL AT A PRICE',
          title: 'Launch the Escape Shuttle',
          desc: 'Ignite the boosters and lift the cryo-crew safely out of Mars gravity. The survivors live to return home, but the syndicate’s courier pod escapes to their waiting orbital freighter.',
          rewardText: 'Mission Complete · Shuttle Launched',
          effect: {}
        },
        optionC: {
          id: 'C',
          tag: 'HIDDEN THIRD WAY · GHOST PROTOCOL',
          title: 'Decouple Courier & Evacuate Crew',
          desc: 'Trigger Emergency Bus 4 mid-ascent to shear the spy courier pod into a dusty Martian crater while the escape shuttle carries the Ares-9 survivors — and the full dossier — safely home.',
          rewardText: 'TRUE ENDING UNLOCKED · THE GHOST PROTOCOL',
          effect: {}
        }
      },
      map: [
        '###################',
        '#P..T..m..a..h..T.#',
        '#..I..s..c..l.....#',
        '########D##########',
        '#..T...X....X#..T.#',
        '#..2.........D..4.#',
        '#....=...=...#..m.#',
        '#..h.= W =...#..H.#',
        '#....=...=...######',
        '#..3...X....X...2.#',
        '#..T..m.....m...T.#',
        '#........4.....y..#',
        '########Y##########',
        '#..T..h..a..m...T.#',
        '#........E........#',
        '###################'
      ]
    }
  ];

  function canUnlockHiddenWay(levelIdx, foundKeys) {
    const keys = foundKeys || {};
    if (keys[levelIdx]) return true;
    if (levelIdx === 2 && keys[0] && keys[1]) return true;
    return false;
  }

  function resolveCampaignEnding(decisions) {
    const list = Array.isArray(decisions) ? decisions : [];
    const cCount = list.filter(function (d) { return d && d.choice === 'C'; }).length;
    const finalChoice = list[2] ? list[2].choice : (list[list.length - 1] ? list[list.length - 1].choice : 'A');

    if (cCount === 3) {
      return {
        kicker: 'TRUE ENDING · PERFECT GHOST PROTOCOL',
        title: 'THE THIRD WAY PREVAILED',
        epilogue: 'You outmaneuvered every trap Directorate-Zero laid on Mars. Both Hab rings survived, Orbiter-7 leaked the black-budget conspiracy across Earth, and the spy courier pod shattered in the red dust while every Ares-9 survivor made orbit.'
      };
    }
    if (finalChoice === 'C') {
      return {
        kicker: 'HIDDEN ENDING · GHOST PROTOCOL',
        title: 'SHADOW HANDLER EXPOSED',
        epilogue: 'Forty seconds past lift-off, Emergency Bus 4 sheared the syndicate’s courier pod into Phobos decay. The Ares-9 survivors escaped Mars alive, carrying proof of the secret Directorate-Zero operation.'
      };
    }
    if (finalChoice === 'A') {
      return {
        kicker: 'ENDING · SCORCHED RED DUST',
        title: 'SILENCE OVER ARCADIA',
        epilogue: 'The Olympus reactor collapsed in a pillar of Martian ash. Directorate-Zero’s weaponized payload is gone forever — but Ares-9 became a monument to the hard choices left behind in the dark.'
      };
    }
    return {
      kicker: 'ENDING · THE BITTER ASCENT',
      title: 'SURVIVORS IN ORBIT',
      epilogue: 'The escape shuttle cleared the dust storm with the cryo-crew intact. Somewhere above Phobos, an unlisted freighter silently scooped the courier pod from the heat shield — the espionage war has only begun.'
    };
  }

  return {
    ENEMY_TYPES: ENEMY_TYPES,
    LEVELS: LEVELS,
    canUnlockHiddenWay: canUnlockHiddenWay,
    resolveCampaignEnding: resolveCampaignEnding
  };
});
