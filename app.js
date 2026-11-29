(() => {
  'use strict';

  const STORAGE_KEY = 'ayush404_the_line_v1';

  const STAGES = [
    {
      id: 1,
      short: 'SIGNAL',
      title: 'Stage 1 — The Incoming Signal',
      brief: 'An unregistered carrier is pulsing on the central receiver. Engage the main breaker and lock onto the incoming signal.',
      hint: 'Flip the Main Receiver Breaker switch on the left, then click "Lock Incoming Carrier" once the signal bars climb.'
    },
    {
      id: 2,
      short: 'RELAY',
      title: 'Stage 2 — The Dead Relay',
      brief: 'Inspect the network map. Official records list all outposts as silent—yet one decommissioned relay still shows an active carrier.',
      hint: 'Check each station\'s telemetry. Look for a station marked "DECOMMISSIONED 1984" that still reports an active carrier at 03:17, then flag it as anomalous.'
    },
    {
      id: 3,
      short: 'LEDGER',
      title: 'Stage 3 — The Missing Ledger',
      brief: 'Compare the archival operator log entries. Enable the UV Loupe to reveal handwritten margin notes and identify the entry struck from the official record.',
      hint: 'Toggle "Enable UV Loupe", then inspect the 03:17 entry for STN-09 that was crossed out and flagged "DO NOT ANSWER".'
    },
    {
      id: 4,
      short: 'MORSE',
      title: 'Stage 4 — Decode the Transmission',
      brief: 'A repeating Morse transmission is bleeding through from Kestrel Post. Watch the signal lamp and decode the 9-letter message.',
      hint: 'Each box shows one Morse letter. Use the Reference Key below to tap the matching letter for the highlighted box (first word: S-T-I-L-L).'
    },
    {
      id: 5,
      short: 'WIRES',
      title: 'Stage 5 — Reconnect the Wires',
      brief: 'THE RELAY IS STILL ALIVE. BUT THE CIRCUIT HAS BEEN DISTURBED. Rotate the copper switchboard tiles to route power from SOURCE to KESTREL.',
      hint: 'Click or tap tiles to rotate them 90 degrees. Build a continuous green energized path from SOURCE (top-left) to KESTREL (bottom-right), or use the Hint button.'
    },
    {
      id: 6,
      short: 'TUNER',
      title: 'Stage 6 — The Frequency Room',
      brief: 'Turn the analog frequency dial until the static clears into a pure harmonic wave on the oscilloscope.',
      hint: 'Tune the dial close to 317.4 kHz (echoing the 03:17 timestamp). Use the dial, +/- buttons, or arrow keys.'
    },
    {
      id: 7,
      short: 'LOG',
      title: 'Stage 7 — The Operator\'s Message',
      brief: 'Load the three pieces of evidence you uncovered into the redaction reader to reveal Operator Clara Vance\'s final 03:17 entry.',
      hint: 'Verify each of the three evidence slots (Station, Decoded Phrase, Frequency) to unredact the archival sheet.'
    },
    {
      id: 8,
      short: 'BOARD',
      title: 'Stage 8 — The Final Switchboard',
      brief: 'You are not merely repairing a circuit—you are answering someone. Engage the four breakers in sequence, then press Acknowledge.',
      hint: 'Engage the circuits in order: 1. POWER, 2. CARRIER, 3. KESTREL, 4. RETURN. Then press Transmit Acknowledgement.'
    },
    {
      id: 9,
      short: 'RESTORE',
      title: 'Stage 9 — Restore the Line',
      brief: 'All relays are responding. The missing destination has been bridged back to the Living Network.',
      hint: 'Click "Return to the Living Network" to exit the abandoned exchange and return to /.'
    }
  ];

  const STATIONS = [
    { id: 'STN-01', name: 'Central Exchange', x: 70, y: 110, official: 'SEALED 1988', ping: 'NONE', voltage: '0.0 V', note: 'Main hub. Power restored by visitor.', anomalous: false },
    { id: 'STN-02', name: 'Northgate Depot', x: 165, y: 48, official: 'CLOSED 1988', ping: 'NONE', voltage: '0.0 V', note: 'Lines cut during winter storm.', anomalous: false },
    { id: 'STN-04', name: 'Blackwood Mill', x: 265, y: 62, official: 'CLOSED 1987', ping: 'NONE', voltage: '0.0 V', note: 'Station demolished.', anomalous: false },
    { id: 'STN-05', name: 'Ashford Coast', x: 350, y: 120, official: 'CLOSED 1988', ping: 'NONE', voltage: '0.0 V', note: 'Coastal fog horn relay offline.', anomalous: false },
    { id: 'STN-06', name: 'Ridgeway Pass', x: 170, y: 172, official: 'CLOSED 1986', ping: 'NONE', voltage: '0.0 V', note: 'Copper stripped in 1991.', anomalous: false },
    { id: 'STN-09', name: 'Kestrel Post', x: 280, y: 168, official: 'DECOMMISSIONED 1984', ping: '03:17 (ACTIVE)', voltage: '48.2 V', note: 'ANOMALY: Carrier active despite 1984 decommission.', anomalous: true }
  ];

  const LEDGER_ENTRIES = [
    {
      id: 'L1',
      date: '1987-11-12',
      time: '22:40',
      station: 'STN-02 -> STN-01',
      text: 'Freight schedule confirmed. Line clear.',
      uvNote: 'Routine check. Operator M. Mercer on duty.',
      isTarget: false
    },
    {
      id: 'L2',
      date: '1987-11-13',
      time: '01:05',
      station: 'STN-05 -> STN-01',
      text: 'Barometer falling. Coastal relay nominal.',
      uvNote: 'Mild static on coastal line.',
      isTarget: false
    },
    {
      id: 'L3',
      date: '1987-11-14',
      time: '03:17',
      station: 'STN-09 -> UNLISTED',
      text: '[ENTRY STRUCK FROM OFFICIAL RECORD]',
      uvNote: 'Handwritten in red ink: "Kestrel is closed. Why is it calling RELAY-13? DO NOT ANSWER."',
      isTarget: true
    },
    {
      id: 'L4',
      date: '1987-11-14',
      time: '03:19',
      station: 'ALL -> CENTRAL',
      text: 'Network wide carrier loss. Exchange sealed.',
      uvNote: 'Clock stopped at 03:17 on main wall.',
      isTarget: false
    }
  ];

  const MORSE_TARGET = [
    { char: 'S', code: '...' },
    { char: 'T', code: '-' },
    { char: 'I', code: '..' },
    { char: 'L', code: '.-..' },
    { char: 'L', code: '.-..' },
    { char: 'H', code: '....' },
    { char: 'E', code: '.' },
    { char: 'R', code: '.-.' },
    { char: 'E', code: '.' }
  ];

  const MORSE_REF = [
    { char: 'E', code: '.' },
    { char: 'H', code: '....' },
    { char: 'I', code: '..' },
    { char: 'L', code: '.-..' },
    { char: 'O', code: '---' },
    { char: 'R', code: '.-.' },
    { char: 'S', code: '...' },
    { char: 'T', code: '-' },
    { char: 'A', code: '.-' },
    { char: 'N', code: '-.' }
  ];

  const WIRE_PORT_BASES = {
    source: [false, true, false, false],
    dest: [true, false, false, false],
    straight: [true, false, true, false],
    corner: [true, true, false, false],
    tee: [true, true, true, false],
    cross: [true, true, true, true]
  };

  function createInitialWireGrid() {
    // 4x4 industrial switchboard; (0,0) is SOURCE, (3,3) is KESTREL DEST
    return [
      { r: 0, c: 0, type: 'source', rot: 0, fixed: true, label: 'SRC', sol: 0 },
      { r: 0, c: 1, type: 'corner', rot: 0, fixed: false, sol: 2 },
      { r: 0, c: 2, type: 'tee', rot: 1, fixed: false },
      { r: 0, c: 3, type: 'corner', rot: 3, fixed: false },

      { r: 1, c: 0, type: 'corner', rot: 1, fixed: false },
      { r: 1, c: 1, type: 'tee', rot: 2, fixed: false, sol: 0 },
      { r: 1, c: 2, type: 'straight', rot: 0, fixed: false, sol: 1 },
      { r: 1, c: 3, type: 'corner', rot: 1, fixed: false, sol: 2 },

      { r: 2, c: 0, type: 'straight', rot: 1, fixed: false },
      { r: 2, c: 1, type: 'corner', rot: 0, fixed: false },
      { r: 2, c: 2, type: 'cross', rot: 0, fixed: false },
      { r: 2, c: 3, type: 'tee', rot: 0, fixed: false, sol: 2 },

      { r: 3, c: 0, type: 'corner', rot: 2, fixed: false },
      { r: 3, c: 1, type: 'straight', rot: 0, fixed: false },
      { r: 3, c: 2, type: 'tee', rot: 3, fixed: false },
      { r: 3, c: 3, type: 'dest', rot: 0, fixed: true, label: 'KST', sol: 0 }
    ];
  }

  function getTilePorts(tile) {
    const base = WIRE_PORT_BASES[tile.type];
    const r = ((tile.rot % 4) + 4) % 4;
    // Rotate clockwise by r steps: [N, E, S, W]
    return [
      base[(4 - r) % 4],
      base[(5 - r) % 4],
      base[(6 - r) % 4],
      base[(7 - r) % 4]
    ];
  }

  function evaluateWireConnectivity(grid) {
    const energized = new Set();
    const queue = [0];
    energized.add(0);

    while (queue.length > 0) {
      const idx = queue.shift();
      const tile = grid[idx];
      const ports = getTilePorts(tile);
      const neighbors = [
        { dr: -1, dc: 0, port: 0, opp: 2 }, // N
        { dr: 0, dc: 1, port: 1, opp: 3 },  // E
        { dr: 1, dc: 0, port: 2, opp: 0 },  // S
        { dr: 0, dc: -1, port: 3, opp: 1 }  // W
      ];

      neighbors.forEach((n) => {
        if (!ports[n.port]) return;
        const nr = tile.r + n.dr;
        const nc = tile.c + n.dc;
        if (nr < 0 || nr > 3 || nc < 0 || nc > 3) return;
        const nIdx = nr * 4 + nc;
        if (energized.has(nIdx)) return;
        const nPorts = getTilePorts(grid[nIdx]);
        if (nPorts[n.opp]) {
          energized.add(nIdx);
          queue.push(nIdx);
        }
      });
    }

    return {
      energized,
      isComplete: energized.has(15)
    };
  }

  // Safe requested path extraction
  const requestedPath = (() => {
    const p = window.location.pathname || '/unknown';
    return p === '/404.html' ? '/station/forgotten-relay' : p;
  })();

  // Default state
  const defaultState = () => ({
    seenOpening: false,
    audioPref: false,
    currentStage: 1,
    completedStages: [],
    easterEggs: [],
    tapeLog: [
      { text: `INTERCEPT: ${requestedPath} // UNREGISTERED`, eerie: false },
      { text: 'CENTRAL EXCHANGE POWER: AUXILIARY ONLY', eerie: false }
    ],
    // Stage-specific progress
    s1Engaged: false,
    s2Selected: 'STN-01',
    s3UvOn: false,
    s3Selected: null,
    s4Index: 0,
    s5Grid: createInitialWireGrid(),
    s5HintIndex: null,
    s6Freq: 284.0,
    s7Slots: { station: false, phrase: false, freq: false },
    s8Sequence: [],
    // Central Exchange Chat
    chatMinimized: false,
    chatStoryStep: 0,
    chatWhoCount: 0,
    chatAnyoneCount: 0,
    chatSeq: [],
    chatHistory: [
      {
        sender: 'exchange',
        meta: '03:17 // CENTRAL-00',
        text: 'CHANNEL OPEN. UNREGISTERED DESTINATION DETECTED. SELECT A TRANSMISSION BELOW.',
        eerie: false
      }
    ]
  });

  function clearPersistedGameplay() {
    try {
      localStorage.removeItem(STORAGE_KEY);
      sessionStorage.removeItem(STORAGE_KEY);
    } catch {
      // Storage unavailable; ignore gracefully
    }
  }

  function loadState() {
    clearPersistedGameplay();
    return defaultState();
  }

  let state = loadState();
  let audioEnabled = false;
  let audioCtx = null;
  let idleTimer = null;
  let scopeAnimId = null;
  let keyBuffer = '';
  let tunerNodes = null;
  let chatTypeTimer = null;

  function saveState() {
    // Gameplay progress is intentionally session-in-memory only so every new 404 visit starts from zero.
  }

  function ensureAudioCtx() {
    if (!audioEnabled) return null;
    try {
      if (!audioCtx) {
        const Ctx = window.AudioContext || window.webkitAudioContext;
        if (!Ctx) return null;
        audioCtx = new Ctx();
      }
      if (audioCtx.state === 'suspended') {
        audioCtx.resume();
      }
      return audioCtx;
    } catch {
      return null;
    }
  }

  // Optional Web Audio API synthesizer (no autoplay, user-initiated only)
  function playTone(freq = 620, duration = 0.08, type = 'sine', gainVal = 0.055, delaySec = 0) {
    const ctx = ensureAudioCtx();
    if (!ctx) return;
    try {
      const start = ctx.currentTime + delaySec;
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = type;
      osc.frequency.setValueAtTime(freq, start);
      gain.gain.setValueAtTime(0.0001, start);
      gain.gain.linearRampToValueAtTime(gainVal, start + 0.01);
      gain.gain.exponentialRampToValueAtTime(0.0001, start + duration);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(start);
      osc.stop(start + duration + 0.02);
    } catch {
      // Audio unavailable
    }
  }

  function setSignalCue(text, mode = 'normal') {
    if (!el.audioSignalBanner) return;
    el.audioSignalBanner.textContent = text;
    el.audioSignalBanner.classList.remove('is-locked', 'is-warn');
    if (mode === 'locked') el.audioSignalBanner.classList.add('is-locked');
    if (mode === 'warn') el.audioSignalBanner.classList.add('is-warn');
  }

  function playGuidancePattern(kind) {
    if (kind === 'inspect') {
      setSignalCue('SIGNAL: INSPECT THE RELAY');
      playTone(660, 0.06, 'sine', 0.045, 0);
      playTone(660, 0.06, 'sine', 0.045, 0.11);
      playTone(660, 0.06, 'sine', 0.045, 0.22);
    } else if (kind === 'approach') {
      setSignalCue('SIGNAL: APPROACHING CARRIER');
      playTone(440, 0.07, 'sine', 0.045, 0);
      playTone(520, 0.07, 'sine', 0.045, 0.09);
      playTone(600, 0.09, 'sine', 0.045, 0.18);
    } else if (kind === 'locked') {
      setSignalCue('SIGNAL: CARRIER LOCKED', 'locked');
      playTone(528, 0.14, 'sine', 0.055, 0);
      playTone(792, 0.22, 'sine', 0.05, 0.12);
    } else if (kind === 'confirm') {
      setSignalCue('SIGNAL: CONNECTION CONFIRMED', 'locked');
      playTone(520, 0.08, 'triangle', 0.05, 0);
      playTone(660, 0.08, 'triangle', 0.05, 0.1);
      playTone(880, 0.16, 'triangle', 0.055, 0.2);
    } else if (kind === 'fault') {
      setSignalCue('SIGNAL: CIRCUIT FAULT', 'warn');
      playTone(210, 0.12, 'sawtooth', 0.045, 0);
      playTone(175, 0.14, 'sawtooth', 0.045, 0.15);
    }
  }

  // Continuous Real-Time Stage 6 Frequency Tuner Audio Engine
  function computeSignalStability(freq) {
    const dist = Math.abs(freq - 317.4);
    const stability = Math.max(0, Math.min(1, 1 - dist / 22));
    return { dist, stability, locked: dist <= 0.6 };
  }

  function stopTunerAudio() {
    if (!tunerNodes) return;
    try {
      const ctx = audioCtx;
      if (ctx && tunerNodes.masterGain) {
        tunerNodes.masterGain.gain.setTargetAtTime(0.0001, ctx.currentTime, 0.04);
      }
      const nodesToStop = tunerNodes;
      tunerNodes = null;
      setTimeout(() => {
        try {
          nodesToStop.carrierOsc.stop();
          nodesToStop.lfoOsc.stop();
          nodesToStop.noiseSource.stop();
          nodesToStop.masterGain.disconnect();
        } catch {
          // Already stopped
        }
      }, 160);
    } catch {
      tunerNodes = null;
    }
  }

  function startTunerAudio() {
    if (!audioEnabled || state.currentStage !== 6 || tunerNodes) return;
    const ctx = ensureAudioCtx();
    if (!ctx) return;

    try {
      const masterGain = ctx.createGain();
      masterGain.gain.setValueAtTime(0.0001, ctx.currentTime);
      masterGain.connect(ctx.destination);

      // Carrier oscillator (comfortable audible pitch ~528 Hz)
      const carrierOsc = ctx.createOscillator();
      carrierOsc.type = 'sine';
      carrierOsc.frequency.setValueAtTime(528, ctx.currentTime);

      const carrierGain = ctx.createGain();
      carrierGain.gain.setValueAtTime(0.03, ctx.currentTime);
      carrierOsc.connect(carrierGain);
      carrierGain.connect(masterGain);

      // LFO for unstable signal dropouts / warble
      const lfoOsc = ctx.createOscillator();
      lfoOsc.type = 'triangle';
      lfoOsc.frequency.setValueAtTime(6.5, ctx.currentTime);
      const lfoGain = ctx.createGain();
      lfoGain.gain.setValueAtTime(0.03, ctx.currentTime);
      lfoOsc.connect(lfoGain);
      lfoGain.connect(carrierGain.gain);

      // Filtered white noise for static & crackling
      const bufferSize = ctx.sampleRate * 2;
      const noiseBuffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
      const output = noiseBuffer.getChannelData(0);
      for (let i = 0; i < bufferSize; i++) {
        const crackle = Math.random() > 0.992 ? (Math.random() * 2 - 1) * 1.4 : 0;
        output[i] = (Math.random() * 2 - 1) * 0.45 + crackle;
      }
      const noiseSource = ctx.createBufferSource();
      noiseSource.buffer = noiseBuffer;
      noiseSource.loop = true;

      const noiseFilter = ctx.createBiquadFilter();
      noiseFilter.type = 'bandpass';
      noiseFilter.frequency.setValueAtTime(1250, ctx.currentTime);
      noiseFilter.Q.setValueAtTime(1.4, ctx.currentTime);

      const noiseGain = ctx.createGain();
      noiseGain.gain.setValueAtTime(0.05, ctx.currentTime);

      noiseSource.connect(noiseFilter);
      noiseFilter.connect(noiseGain);
      noiseGain.connect(masterGain);

      carrierOsc.start();
      lfoOsc.start();
      noiseSource.start();

      masterGain.gain.setTargetAtTime(0.75, ctx.currentTime, 0.08);
      tunerNodes = { masterGain, carrierOsc, carrierGain, lfoOsc, lfoGain, noiseFilter, noiseGain, noiseSource };
      updateTunerAudio(state.s6Freq);
    } catch {
      tunerNodes = null;
    }
  }

  function updateTunerAudio(freq) {
    if (!tunerNodes || !audioCtx || !audioEnabled) return;
    const { dist, stability, locked } = computeSignalStability(freq);
    const now = audioCtx.currentTime;
    const tau = 0.06;

    // Audible carrier pitch shifts gently as you tune; locks cleanly to 528 Hz
    const pitchOffset = locked ? 0 : (freq - 317.4) * 3.5;
    tunerNodes.carrierOsc.frequency.setTargetAtTime(528 + pitchOffset, now, tau);

    // Carrier volume grows clearer as stability rises
    const cGain = locked ? 0.068 : 0.022 + stability * 0.04;
    tunerNodes.carrierGain.gain.setTargetAtTime(cGain, now, tau);

    // LFO warble & noise fade smoothly to zero at lock
    const instability = locked ? 0 : Math.max(0, 1 - stability);
    tunerNodes.lfoOsc.frequency.setTargetAtTime(3 + instability * 9, now, tau);
    tunerNodes.lfoGain.gain.setTargetAtTime(instability * 0.028, now, tau);
    tunerNodes.noiseGain.gain.setTargetAtTime(instability * 0.065, now, tau);
    tunerNodes.noiseFilter.frequency.setTargetAtTime(800 + stability * 1200, now, tau);
  }

  function addTape(text, eerie = false) {
    state.tapeLog.unshift({ text, eerie });
    if (state.tapeLog.length > 14) {
      state.tapeLog.length = 14;
    }
    saveState();
    renderTape();
  }

  function unlockEasterEgg(id, tapeMessage) {
    if (!state.easterEggs.includes(id)) {
      state.easterEggs.push(id);
      saveState();
      if (tapeMessage) {
        addTape(tapeMessage, true);
      }
      playTone(440, 0.14, 'triangle', 0.05);
      renderHeaderTelemetry();
    }
  }

  function completeStage(stageNum) {
    if (!state.completedStages.includes(stageNum)) {
      state.completedStages.push(stageNum);
    }
    if (stageNum < 9 && state.currentStage === stageNum) {
      state.currentStage = stageNum + 1;
    }
    saveState();
    playTone(740, 0.12, 'sine', 0.06);
    renderAll();
  }

  function maxUnlockedStage() {
    if (state.completedStages.length === 0) return 1;
    const highest = Math.max(...state.completedStages);
    return Math.min(9, highest + 1);
  }

  function resetIdleTimer() {
    if (idleTimer) clearTimeout(idleTimer);
    idleTimer = setTimeout(() => {
      if (!state.easterEggs.includes('idle_whisper')) {
        unlockEasterEgg('idle_whisper', '...IS ANYONE STILL AT THE BOARD? // 03:17');
      }
    }, 25000);
  }

  // DOM References
  const el = {
    openingOverlay: document.getElementById('opening-overlay'),
    openingLog: document.getElementById('opening-log'),
    openingUrlBox: document.getElementById('opening-url-box'),
    openingUrlValue: document.getElementById('opening-url-value'),
    skipOpeningBtn: document.getElementById('skip-opening-btn'),
    enterExchangeBtn: document.getElementById('enter-exchange-btn'),
    interceptedPath: document.getElementById('intercepted-path'),
    easterCount: document.getElementById('easter-count'),
    evidenceCount: document.getElementById('evidence-count'),
    stageRack: document.getElementById('stage-rack'),
    workbenchTitle: document.getElementById('workbench-title'),
    workbenchProgress: document.getElementById('workbench-progress'),
    stageContent: document.getElementById('stage-content'),
    networkStatusLamp: document.getElementById('network-status-lamp'),
    networkStatusText: document.getElementById('network-status-text'),
    carrierLamp: document.getElementById('carrier-lamp'),
    carrierText: document.getElementById('carrier-text'),
    clockDigital: document.getElementById('clock-digital'),
    clockStateNote: document.getElementById('clock-state-note'),
    clockMinute: document.getElementById('clock-minute'),
    clockInspectBtn: document.getElementById('clock-inspect-btn'),
    paperTapeTray: document.getElementById('paper-tape-tray'),
    inspectTapeBtn: document.getElementById('inspect-tape-btn'),
    audioToggleBtn: document.getElementById('audio-toggle-btn'),
    resetProgressBtn: document.getElementById('reset-progress-btn'),
    keyDotBtn: document.getElementById('key-dot-btn'),
    keyDashBtn: document.getElementById('key-dash-btn'),
    keyClearBtn: document.getElementById('key-clear-btn'),
    keyBufferDisplay: document.getElementById('key-buffer-display'),
    hintToggleBtn: document.getElementById('hint-toggle-btn'),
    hintBody: document.getElementById('hint-body'),
    hintText: document.getElementById('hint-text'),
    audioSignalBanner: document.getElementById('audio-signal-banner'),
    chatPanel: document.getElementById('exchange-chat-panel'),
    chatToggleBtn: document.getElementById('chat-toggle-btn'),
    chatBody: document.getElementById('chat-body'),
    chatLog: document.getElementById('chat-log')
  };

  // =========================================================================
  // OPENING SEQUENCE
  // =========================================================================
  function runOpeningSequence() {
    el.openingUrlValue.textContent = requestedPath;
    if (state.seenOpening) {
      el.openingOverlay.classList.add('is-hidden');
      return;
    }

    const lines = [
      { text: 'THE LINE // CENTRAL EXCHANGE', cls: '' },
      { text: 'NETWORK STATUS: DISCONNECTED', cls: 'opening-line--alert' },
      { text: 'REGISTERED STATIONS: 12', cls: '' },
      { text: 'UNREGISTERED DESTINATION DETECTED', cls: 'opening-line--alert' },
      { text: 'INCOMING SIGNAL...', cls: '' },
      { text: 'WHO IS CALLING?', cls: 'opening-line--question' }
    ];

    el.openingLog.innerHTML = '';
    lines.forEach((item, idx) => {
      const p = document.createElement('p');
      p.className = `opening-line ${item.cls}`;
      p.textContent = item.text;
      el.openingLog.appendChild(p);
      setTimeout(() => {
        p.classList.add('is-visible');
        if (idx === lines.length - 1) {
          el.openingUrlBox.hidden = false;
          el.enterExchangeBtn.hidden = false;
        }
      }, 260 * (idx + 1));
    });
  }

  function closeOpening() {
    state.seenOpening = true;
    saveState();
    el.openingOverlay.classList.add('is-hidden');
    playTone(520, 0.09);
  }

  el.skipOpeningBtn.addEventListener('click', closeOpening);
  el.enterExchangeBtn.addEventListener('click', closeOpening);

  // =========================================================================
  // HEADER, RACK, TAPE & PERSISTENT CONTROLS
  // =========================================================================
  function renderHeaderTelemetry() {
    el.interceptedPath.textContent = requestedPath;
    el.easterCount.textContent = `${state.easterEggs.length} / 7`;

    const evCount = [
      state.completedStages.includes(2),
      state.completedStages.includes(4),
      state.completedStages.includes(6)
    ].filter(Boolean).length;
    el.evidenceCount.textContent = `${evCount} / 3`;

    const isRestored = state.completedStages.includes(9);
    if (isRestored) {
      el.networkStatusLamp.className = 'lamp lamp--green';
      el.networkStatusText.textContent = 'LINE RESTORED';
      el.carrierLamp.className = 'lamp lamp--green';
      el.carrierText.textContent = 'CARRIER LIVE';
      el.clockDigital.textContent = '03:18';
      el.clockDigital.style.color = 'var(--signal-green-bright)';
      el.clockStateNote.textContent = '(RUNNING)';
      el.clockMinute.setAttribute('x2', '79');
      el.clockMinute.setAttribute('y2', '59');
    } else if (state.s1Engaged) {
      el.networkStatusLamp.className = 'lamp lamp--amber lamp--pulse';
      el.networkStatusText.textContent = 'AUXILIARY ACTIVE';
      el.carrierLamp.className = 'lamp lamp--amber';
      el.carrierText.textContent = 'UNSTABLE CARRIER';
    } else {
      el.networkStatusLamp.className = 'lamp lamp--red lamp--pulse';
      el.networkStatusText.textContent = 'DISCONNECTED';
      el.carrierLamp.className = 'lamp';
      el.carrierText.textContent = 'CARRIER DEAD';
    }
  }

  function renderStageRack() {
    const unlocked = maxUnlockedStage();
    el.stageRack.innerHTML = '';
    STAGES.forEach((st) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      const isComplete = state.completedStages.includes(st.id);
      const isCurrent = state.currentStage === st.id;
      const isUnlocked = st.id <= unlocked;

      btn.className = 'rack-slot';
      if (isUnlocked) btn.classList.add('is-unlocked');
      if (isCurrent) btn.classList.add('is-current');
      if (isComplete) btn.classList.add('is-complete');
      btn.disabled = !isUnlocked;
      btn.setAttribute('aria-label', `${st.title}${isComplete ? ' (Completed)' : ''}`);

      const lamp = document.createElement('span');
      lamp.className = `lamp ${isComplete ? 'lamp--green' : isCurrent ? 'lamp--amber' : ''}`;
      lamp.setAttribute('aria-hidden', 'true');

      const num = document.createElement('span');
      num.textContent = `0${st.id}`;

      btn.appendChild(lamp);
      btn.appendChild(num);

      if (isUnlocked) {
        btn.addEventListener('click', () => {
          state.currentStage = st.id;
          saveState();
          renderAll();
        });
      }
      el.stageRack.appendChild(btn);
    });
  }

  function renderTape() {
    el.paperTapeTray.innerHTML = '';
    state.tapeLog.forEach((entry) => {
      const div = document.createElement('div');
      div.className = `tape-strip ${entry.eerie ? 'tape-strip--eerie' : ''}`;
      div.textContent = entry.text;
      el.paperTapeTray.appendChild(div);
    });
  }

  function renderHint() {
    const stageObj = STAGES.find((s) => s.id === state.currentStage) || STAGES[0];
    el.hintText.textContent = stageObj.hint;
  }

  // =========================================================================
  // STAGE RENDERERS
  // =========================================================================
  function renderStage() {
    if (scopeAnimId) {
      cancelAnimationFrame(scopeAnimId);
      scopeAnimId = null;
    }
    if (state.currentStage !== 6) {
      stopTunerAudio();
    }

    const stageObj = STAGES.find((s) => s.id === state.currentStage) || STAGES[0];
    el.workbenchTitle.textContent = stageObj.title;
    el.workbenchProgress.textContent = `STAGE ${stageObj.id} / 9`;

    if (stageObj.id === 2 || stageObj.id === 3) {
      playGuidancePattern('inspect');
    } else if (stageObj.id === 6) {
      setSignalCue('SIGNAL: TUNE CARRIER');
      if (audioEnabled) startTunerAudio();
    } else {
      setSignalCue(`SIGNAL: STAGE 0${stageObj.id} ACTIVE`);
    }

    const container = el.stageContent;
    container.innerHTML = `
      <div class="stage-header">
        <p class="stage-kicker">RELAY OPERATION 0${stageObj.id}</p>
        <h3 class="stage-heading">${stageObj.title}</h3>
        <p class="stage-brief">${stageObj.brief}</p>
      </div>
      <div id="stage-body"></div>
    `;

    const body = document.getElementById('stage-body');
    const renderers = {
      1: renderStage1,
      2: renderStage2,
      3: renderStage3,
      4: renderStage4,
      5: renderStage5,
      6: renderStage6,
      7: renderStage7,
      8: renderStage8,
      9: renderStage9
    };
    renderers[stageObj.id](body);
  }

  // STAGE 1: THE INCOMING SIGNAL
  function renderStage1(body) {
    const engaged = state.s1Engaged;
    const done = state.completedStages.includes(1);

    const barsHtml = Array.from({ length: 12 }, (_, i) => {
      let cls = 'signal-bar';
      if (engaged && i < 9) cls += i >= 7 ? ' is-warn' : ' is-lit';
      return `<div class="${cls}"></div>`;
    }).join('');

    body.innerHTML = `
      <div class="receiver-rig">
        <button id="s1-breaker" type="button" class="breaker-switch ${engaged ? 'is-engaged' : ''}" aria-pressed="${engaged}">
          <span style="font-size:0.7rem; color: var(--brass);">RECEIVER</span>
          <div class="breaker-lever" aria-hidden="true"></div>
          <span style="font-size:0.72rem;">${engaged ? 'ON' : 'OFF'}</span>
        </button>
        <div class="signal-meter-box">
          <div style="display:flex; justify-content:space-between; font-size:0.76rem; color:var(--text-muted);">
            <span>SIGNAL STRENGTH</span>
            <span>${engaged ? '-42 dBm (UNREGISTERED)' : 'NO CARRIER'}</span>
          </div>
          <div class="signal-bars" aria-hidden="true">${barsHtml}</div>
          <p style="margin:0; font-size:0.82rem; color:var(--text-main);">
            ${engaged
              ? `Signal detected from an unlisted relay targeting <strong style="color:var(--emergency-red-bright);"></strong>.`
              : 'Throw the receiver breaker to energize the central line coil.'}
          </p>
        </div>
      </div>
      <div class="stage-footer-nav">
        <span style="font-size:0.78rem; color:var(--text-muted);">${done ? 'Stage 1 Logged.' : 'Awaiting receiver lock...'}</span>
        <button id="s1-lock-btn" type="button" class="btn btn--brass" ${!engaged ? 'disabled' : ''}>
          ${done ? 'Proceed to Stage 2' : 'Lock Incoming Carrier'}
        </button>
      </div>
    `;

    if (engaged) {
      const strong = body.querySelector('.signal-meter-box strong');
      if (strong) strong.textContent = requestedPath;
    }

    document.getElementById('s1-breaker').addEventListener('click', () => {
      state.s1Engaged = !state.s1Engaged;
      saveState();
      playTone(state.s1Engaged ? 540 : 280, 0.1);
      if (state.s1Engaged) {
        addTape(`CARRIER DETECTED FOR ${requestedPath}`);
      }
      renderAll();
    });

    document.getElementById('s1-lock-btn').addEventListener('click', () => {
      completeStage(1);
    });
  }

  // STAGE 2: THE DEAD RELAY
  function renderStage2(body) {
    const selected = STATIONS.find((s) => s.id === state.s2Selected) || STATIONS[0];
    const done = state.completedStages.includes(2);

    body.innerHTML = `
      <div class="network-map-wrap">
        <svg class="network-svg" viewBox="0 0 420 220" role="img" aria-label="Telegraph station network map">
          <line x1="70" y1="110" x2="165" y2="48" stroke="#3a403a" stroke-width="2" />
          <line x1="165" y1="48" x2="265" y2="62" stroke="#3a403a" stroke-width="2" />
          <line x1="265" y1="62" x2="350" y2="120" stroke="#3a403a" stroke-width="2" />
          <line x1="70" y1="110" x2="170" y2="172" stroke="#3a403a" stroke-width="2" />
          <line x1="170" y1="172" x2="280" y2="168" stroke="#703530" stroke-width="2" stroke-dasharray="4 4" />
          <line x1="280" y1="168" x2="350" y2="120" stroke="#3a403a" stroke-width="2" />
          ${STATIONS.map((s) => {
            const isSel = s.id === selected.id;
            const fill = s.anomalous ? '#b5322a' : isSel ? '#d7b46a' : '#2a2f2a';
            const stroke = isSel ? '#f0d797' : '#68706a';
            return `
              <g class="station-node" data-station="${s.id}" tabindex="0" role="button" aria-label="Inspect ${s.id} ${s.name}">
                <circle cx="${s.x}" cy="${s.y}" r="${isSel ? 11 : 8}" fill="${fill}" stroke="${stroke}" stroke-width="2" />
                <text x="${s.x}" y="${s.y - 14}" text-anchor="middle" fill="#c9c4b5" font-size="9" font-family="monospace">${s.id}</text>
              </g>
            `;
          }).join('')}
          <!-- Easter Egg: Hidden Station RELAY-13 -->
          <g id="hidden-relay-13" class="station-node" tabindex="0" role="button" aria-label="Unlabelled interference blip">
            <circle cx="388" cy="34" r="5" fill="none" stroke="#8c2822" stroke-width="1.5" stroke-dasharray="2 2" />
            <circle cx="388" cy="34" r="2" fill="#e44d43" />
            <text x="388" y="23" text-anchor="middle" fill="#7c423e" font-size="7" font-family="monospace">?</text>
          </g>
        </svg>
      </div>

      <div class="station-grid-list">
        ${STATIONS.map((s) => `
          <button type="button" class="station-chip ${s.id === selected.id ? 'is-selected' : ''}" data-station="${s.id}">
            <span class="lamp ${s.anomalous ? 'lamp--red lamp--pulse' : ''}" aria-hidden="true"></span>
            <span>${s.id}</span>
          </button>
        `).join('')}
      </div>

      <div class="telemetry-card">
        <div class="telemetry-kv">
          <span class="telemetry-k">STATION:</span><strong>${selected.id} — ${selected.name}</strong>
          <span class="telemetry-k">OFFICIAL LOG:</span><span>${selected.official}</span>
          <span class="telemetry-k">LAST PING:</span><span style="color:${selected.anomalous ? 'var(--emergency-red-bright)' : 'inherit'};">${selected.ping}</span>
          <span class="telemetry-k">LINE VOLTAGE:</span><span>${selected.voltage}</span>
          <span class="telemetry-k">NOTES:</span><span>${selected.note}</span>
        </div>
        <div id="s2-feedback"></div>
      </div>

      <div class="stage-footer-nav">
        <span style="font-size:0.78rem; color:var(--text-muted);">Select the station that contradicts official records.</span>
        <button id="s2-flag-btn" type="button" class="btn btn--brass">
          ${done && selected.anomalous ? 'Proceed to Stage 3' : 'Flag Anomalous Relay'}
        </button>
      </div>
    `;

    body.querySelectorAll('[data-station]').forEach((node) => {
      const pick = () => {
        state.s2Selected = node.getAttribute('data-station');
        saveState();
        playTone(480, 0.05);
        renderStage();
      };
      node.addEventListener('click', pick);
      node.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          pick();
        }
      });
    });

    const hiddenNode = document.getElementById('hidden-relay-13');
    if (hiddenNode) {
      const reveal13 = () => {
        unlockEasterEgg('hidden_station', 'HIDDEN NODE FOUND: RELAY-13 (SUB-BASEMENT EXCHANGE)');
        const fb = document.getElementById('s2-feedback');
        fb.innerHTML = `<div class="feedback-banner feedback-banner--info"><span>&#9679;</span><span>UNLISTED COORDINATE: <strong>RELAY-13</strong> detected beneath Central Exchange. Not in the 12-station registry.</span></div>`;
      };
      hiddenNode.addEventListener('click', reveal13);
      hiddenNode.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          reveal13();
        }
      });
    }

    document.getElementById('s2-flag-btn').addEventListener('click', () => {
      const fb = document.getElementById('s2-feedback');
      if (selected.anomalous) {
        addTape('ANOMALY CONFIRMED: STN-09 KESTREL POST ACTIVE AT 03:17');
        completeStage(2);
      } else {
        playTone(210, 0.14, 'sawtooth', 0.05);
        fb.innerHTML = `<div class="feedback-banner feedback-banner--error"><span>!</span><span>${selected.id} matches the 1988 shutdown records. Keep inspecting.</span></div>`;
      }
    });
  }

  // STAGE 3: THE MISSING LEDGER
  function renderStage3(body) {
    const done = state.completedStages.includes(3);
    const hasPatchedWires = state.completedStages.includes(5);

    if (hasPatchedWires && !state.easterEggs.includes('ledger_shift')) {
      unlockEasterEgg('ledger_shift', 'LEDGER INK SHIFTED: "YOU CONNECTED IT. GOOD."');
    }

    body.innerHTML = `
      <div class="ledger-book">
        <div class="ledger-book-head">
          <h4 class="ledger-book-title">CENTRAL EXCHANGE // OPERATOR LEDGER (NOV 1987)</h4>
          <button id="s3-uv-btn" type="button" class="btn btn--dark btn--sm" aria-pressed="${state.s3UvOn}">
            ${state.s3UvOn ? 'UV Loupe: ON' : 'Enable UV Loupe'}
          </button>
        </div>

        ${LEDGER_ENTRIES.map((entry) => `
          <button type="button" class="ledger-entry ${state.s3Selected === entry.id ? 'is-selected' : ''}" data-entry="${entry.id}">
            <div class="ledger-meta">
              <span>${entry.date} // ${entry.time}</span>
              <span>${entry.station}</span>
            </div>
            <div class="${entry.isTarget ? 'ledger-struck' : ''}">${entry.text}</div>
            ${state.s3UvOn ? `<div class="ledger-note">MARGIN NOTE: ${entry.uvNote}</div>` : ''}
          </button>
        `).join('')}

        ${hasPatchedWires ? `<div class="ledger-note" style="margin-top:10px; font-weight:700;">[FRESH INK APPEARED ON MARGIN]: "YOU CONNECTED IT. GOOD."</div>` : ''}
      </div>

      <div id="s3-feedback"></div>

      <div class="stage-footer-nav">
        <span style="font-size:0.78rem; color:var(--text-muted);">Select the entry removed from the official record.</span>
        <button id="s3-confirm-btn" type="button" class="btn btn--brass" ${!state.s3Selected ? 'disabled' : ''}>
          ${done ? 'Proceed to Stage 4' : 'Log Tampered Entry'}
        </button>
      </div>
    `;

    document.getElementById('s3-uv-btn').addEventListener('click', () => {
      state.s3UvOn = !state.s3UvOn;
      saveState();
      playTone(640, 0.06);
      renderStage();
    });

    body.querySelectorAll('[data-entry]').forEach((btn) => {
      btn.addEventListener('click', () => {
        state.s3Selected = btn.getAttribute('data-entry');
        saveState();
        playTone(430, 0.05);
        renderStage();
      });
    });

    document.getElementById('s3-confirm-btn').addEventListener('click', () => {
      const picked = LEDGER_ENTRIES.find((e) => e.id === state.s3Selected);
      const fb = document.getElementById('s3-feedback');
      if (picked && picked.isTarget) {
        addTape('LEDGER LOGGED: 03:17 STN-09 -> RELAY-13 ("DO NOT ANSWER")');
        completeStage(3);
      } else {
        playTone(210, 0.14, 'sawtooth', 0.05);
        fb.innerHTML = `<div class="feedback-banner feedback-banner--error"><span>!</span><span>That entry is intact in the official archive. Enable the UV Loupe and look for a struck-out 03:17 entry.</span></div>`;
      }
    });
  }

  // STAGE 4: DECODE THE TRANSMISSION
  function renderStage4(body) {
    const idx = state.s4Index;
    const isDecoded = idx >= MORSE_TARGET.length;

    body.innerHTML = `
      <div class="morse-lamp-row">
        <div id="morse-bulb" class="morse-bulb" aria-hidden="true"></div>
        <div style="flex:1;">
          <div style="font-size:0.84rem; font-weight:600; color:var(--brass-bright);">
            ${isDecoded ? 'DECODED: "STILL HERE"' : `CURRENT SIGNAL [${idx + 1} / ${MORSE_TARGET.length}]: ${MORSE_TARGET[idx].code}`}
          </div>
          <div style="font-size:0.76rem; color:var(--text-muted);">
            Pulse the lamp to preview the current letter, then select the matching character below.
          </div>
        </div>
        <button id="s4-pulse-btn" type="button" class="btn btn--dark btn--sm" ${isDecoded ? 'disabled' : ''}>Pulse Signal</button>
      </div>

      <div class="morse-pattern-strip">
        ${MORSE_TARGET.map((t, i) => `
          <div class="morse-token-box ${i < idx ? 'is-solved' : i === idx ? 'is-active' : ''}">
            <span class="morse-code-str">${t.code}</span>
            <span class="morse-char-slot">${i < idx ? t.char : '_'}</span>
          </div>
        `).join('')}
      </div>

      <div style="font-size:0.76rem; color:var(--text-muted); margin-bottom:6px;">MORSE REFERENCE &amp; DECODER KEYS:</div>
      <div class="morse-ref-grid">
        ${MORSE_REF.map((r) => `
          <button type="button" class="morse-key-btn" data-morse-char="${r.char}" ${isDecoded ? 'disabled' : ''}>
            <strong>${r.char}</strong>
            <span>${r.code}</span>
          </button>
        `).join('')}
      </div>

      <div id="s4-feedback"></div>

      <div class="stage-footer-nav">
        <span style="font-size:0.78rem; color:var(--text-muted);">Message: ${MORSE_TARGET.slice(0, idx).map((t) => t.char).join('')}</span>
        <button id="s4-next-btn" type="button" class="btn btn--brass" ${!isDecoded ? 'disabled' : ''}>Proceed to Stage 5</button>
      </div>
    `;

    const bulb = document.getElementById('morse-bulb');
    document.getElementById('s4-pulse-btn').addEventListener('click', () => {
      if (isDecoded) return;
      const pattern = MORSE_TARGET[idx].code.split('');
      let offset = 0;
      pattern.forEach((sym) => {
        const dur = sym === '-' ? 260 : 100;
        setTimeout(() => {
          bulb.classList.add('is-lit');
          playTone(680, dur / 1000, 'sine', 0.07);
        }, offset);
        setTimeout(() => {
          bulb.classList.remove('is-lit');
        }, offset + dur);
        offset += dur + 110;
      });
    });

    body.querySelectorAll('[data-morse-char]').forEach((btn) => {
      btn.addEventListener('click', () => {
        if (isDecoded) return;
        const guess = btn.getAttribute('data-morse-char');
        const expected = MORSE_TARGET[idx].char;
        const fb = document.getElementById('s4-feedback');
        if (guess === expected) {
          state.s4Index += 1;
          saveState();
          playTone(760, 0.08);
          if (state.s4Index >= MORSE_TARGET.length) {
            addTape('DECODED TRANSMISSION: "STILL HERE"', true);
            completeStage(4);
          } else {
            renderStage();
          }
        } else {
          playTone(210, 0.14, 'sawtooth', 0.05);
          fb.innerHTML = `<div class="feedback-banner feedback-banner--error"><span>!</span><span>${guess} does not match ${MORSE_TARGET[idx].code}. Check the reference chart.</span></div>`;
        }
      });
    });

    document.getElementById('s4-next-btn').addEventListener('click', () => {
      completeStage(4);
    });
  }

  // STAGE 5: RECONNECT THE WIRES (4x4 INDUSTRIAL ROTATING GRID)
  function wireSvgPath(type) {
    switch (type) {
      case 'source':
        return '<circle cx="50" cy="50" r="14" fill="#b8924a" /><path class="wire-path-base" d="M50 50 L100 50" /><path class="wire-path-live" d="M50 50 L100 50" />';
      case 'dest':
        return '<path class="wire-path-base" d="M50 0 L50 50" /><path class="wire-path-live" d="M50 0 L50 50" /><circle cx="50" cy="50" r="14" fill="#b5322a" stroke="#d7b46a" stroke-width="3" />';
      case 'straight':
        return '<path class="wire-path-base" d="M50 0 L50 100" /><path class="wire-path-live" d="M50 0 L50 100" />';
      case 'corner':
        return '<path class="wire-path-base" d="M50 0 L50 50 L100 50" /><path class="wire-path-live" d="M50 0 L50 50 L100 50" />';
      case 'tee':
        return '<path class="wire-path-base" d="M50 0 L50 100 M50 50 L100 50" /><path class="wire-path-live" d="M50 0 L50 100 M50 50 L100 50" />';
      case 'cross':
        return '<path class="wire-path-base" d="M50 0 L50 100 M0 50 L100 50" /><path class="wire-path-live" d="M50 0 L50 100 M0 50 L100 50" />';
      default:
        return '';
    }
  }

  function renderStage5(body) {
    const { energized, isComplete } = evaluateWireConnectivity(state.s5Grid);
    const done = state.completedStages.includes(5);

    body.innerHTML = `
      <div class="wire-grid-shell">
        <div class="wire-grid" role="grid" aria-label="4 by 4 telegraph relay switchboard">
          ${state.s5Grid.map((tile, idx) => {
            const isLit = energized.has(idx);
            const isHinted = state.s5HintIndex === idx;
            const deg = tile.rot * 90;
            return `
              <button
                type="button"
                class="wire-tile ${isLit ? 'is-energized' : ''} ${isHinted ? 'is-hinted' : ''} ${tile.fixed ? 'is-endpoint' : ''}"
                data-tile-idx="${idx}"
                aria-label="Row ${tile.r + 1} Col ${tile.c + 1} ${tile.type} tile${tile.fixed ? ' fixed' : `, rotated ${deg} degrees`}"
                ${tile.fixed ? 'disabled' : ''}
              >
                <svg class="wire-svg" viewBox="0 0 100 100" style="transform: rotate(${deg}deg);" aria-hidden="true">
                  ${wireSvgPath(tile.type)}
                </svg>
                ${tile.label ? `<span class="wire-tile-badge">${tile.label}</span>` : ''}
              </button>
            `;
          }).join('')}
        </div>

        <div class="wire-toolbar">
          <div style="display:flex; gap:8px;">
            <button id="s5-reset-btn" type="button" class="btn btn--dark btn--sm">Reset Board</button>
            <button id="s5-hint-btn" type="button" class="btn btn--dark btn--sm">Hint</button>
          </div>
          <span style="font-size:0.76rem; color:var(--text-muted);">Energized tiles: ${energized.size} / 16</span>
        </div>
      </div>

      <div id="s5-feedback">
        ${isComplete
          ? `<div class="feedback-banner feedback-banner--success"><span>&#9679;</span><span><strong>CONNECTION RESTORED. KESTREL POST IS RESPONDING.</strong></span></div>`
          : `<div class="feedback-banner feedback-banner--info"><span>~</span><span>Route a continuous live path from <strong>SRC</strong> (top-left) to <strong>KST</strong> (bottom-right).</span></div>`}
      </div>

      <div class="stage-footer-nav">
        <span style="font-size:0.78rem; color:var(--text-muted);">${isComplete ? 'Circuit continuous.' : 'Circuit open — rotate tiles to connect.'}</span>
        <button id="s5-next-btn" type="button" class="btn btn--brass" ${!isComplete && !done ? 'disabled' : ''}>Proceed to Stage 6</button>
      </div>
    `;

    body.querySelectorAll('[data-tile-idx]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const idx = Number(btn.getAttribute('data-tile-idx'));
        const tile = state.s5Grid[idx];
        if (!tile || tile.fixed) return;
        tile.rot = (tile.rot + 1) % 4;
        state.s5HintIndex = null;
        saveState();
        playTone(460 + (tile.rot * 35), 0.055, 'triangle', 0.045);

        const result = evaluateWireConnectivity(state.s5Grid);
        if (result.isComplete && !state.completedStages.includes(5)) {
          addTape('CONNECTION RESTORED. KESTREL POST IS RESPONDING.');
          playGuidancePattern('confirm');
          state.completedStages.push(5);
          saveState();
          renderHeaderTelemetry();
          renderStageRack();
        }
        renderStage();
      });
    });

    document.getElementById('s5-reset-btn').addEventListener('click', () => {
      state.s5Grid = createInitialWireGrid();
      state.s5HintIndex = null;
      saveState();
      playGuidancePattern('fault');
      renderStage();
    });

    document.getElementById('s5-hint-btn').addEventListener('click', () => {
      const targetIdx = state.s5Grid.findIndex((t) => {
        if (t.sol === undefined || t.fixed) return false;
        if (t.type === 'straight') return (t.rot % 2) !== (t.sol % 2);
        return (t.rot % 4) !== (t.sol % 4);
      });

      const fb = document.getElementById('s5-feedback');
      if (targetIdx === -1) {
        fb.innerHTML = `<div class="feedback-banner feedback-banner--success"><span>&#9679;</span><span>All primary path tiles are already aligned!</span></div>`;
        return;
      }
      state.s5HintIndex = targetIdx;
      saveState();
      playGuidancePattern('inspect');
      renderStage();
      const t = state.s5Grid[targetIdx];
      document.getElementById('s5-feedback').innerHTML = `<div class="feedback-banner feedback-banner--info"><span>i</span><span>Hint: Inspect the highlighted tile at <strong>Row ${t.r + 1}, Column ${t.c + 1}</strong>.</span></div>`;
    });

    document.getElementById('s5-next-btn').addEventListener('click', () => {
      if (evaluateWireConnectivity(state.s5Grid).isComplete) {
        completeStage(5);
      }
    });
  }

  // STAGE 6: THE FREQUENCY ROOM
  function renderStage6(body) {
    const TARGET_FREQ = 317.4;
    let wasLocked = computeSignalStability(state.s6Freq).locked;
    let wasApproaching = computeSignalStability(state.s6Freq).stability > 0.72;

    body.innerHTML = `
      <div class="freq-room-grid">
        <div class="dial-housing">
          <div id="rotary-dial" class="rotary-dial" tabindex="0" role="slider" aria-label="Analog frequency dial" aria-valuemin="280" aria-valuemax="350" aria-valuenow="${state.s6Freq.toFixed(1)}">
            <div id="dial-pointer" class="dial-pointer"></div>
          </div>
          <div id="dial-readout" class="dial-readout">${state.s6Freq.toFixed(1)} kHz</div>
          <div style="display:flex; gap:8px;">
            <button id="freq-down-fast" type="button" class="btn btn--dark btn--sm">-5.0</button>
            <button id="freq-down" type="button" class="btn btn--dark btn--sm">-0.2</button>
            <button id="freq-up" type="button" class="btn btn--dark btn--sm">+0.2</button>
            <button id="freq-up-fast" type="button" class="btn btn--dark btn--sm">+5.0</button>
          </div>
        </div>

        <div>
          <canvas id="scope-canvas" class="scope-canvas" width="480" height="160" aria-label="Oscilloscope signal waveform"></canvas>
          <div id="s6-status" class="feedback-banner ${wasLocked ? 'feedback-banner--success' : 'feedback-banner--info'}">
            <span>${wasLocked ? '&#9679;' : '~'}</span>
            <span id="s6-status-text">${wasLocked ? 'SIGNAL LOCKED — 317.4 kHz CARRIER STABLE' : 'Heavy static. Sweep between 280.0 and 350.0 kHz for the 03:17 harmonic.'}</span>
          </div>
        </div>
      </div>

      <div class="stage-footer-nav">
        <span style="font-size:0.78rem; color:var(--text-muted);">Drag dial, use +/- buttons, or press Left/Right arrow keys.</span>
        <button id="s6-lock-btn" type="button" class="btn btn--brass" ${!wasLocked ? 'disabled' : ''}>Lock Frequency</button>
      </div>
    `;

    const dial = document.getElementById('rotary-dial');
    const pointer = document.getElementById('dial-pointer');
    const readout = document.getElementById('dial-readout');
    const lockBtn = document.getElementById('s6-lock-btn');
    const statusBox = document.getElementById('s6-status');
    const statusText = document.getElementById('s6-status-text');
    const canvas = document.getElementById('scope-canvas');
    const ctx = canvas.getContext('2d');

    if (audioEnabled) {
      startTunerAudio();
    }

    function updateFreq(newVal) {
      state.s6Freq = Math.max(280.0, Math.min(350.0, Math.round(newVal * 10) / 10));
      saveState();
      const angle = ((state.s6Freq - 280) / 70) * 270 - 135;
      pointer.style.transform = `rotate(${angle}deg)`;
      readout.textContent = `${state.s6Freq.toFixed(1)} kHz`;
      dial.setAttribute('aria-valuenow', state.s6Freq.toFixed(1));

      const { stability, locked } = computeSignalStability(state.s6Freq);
      updateTunerAudio(state.s6Freq);

      if (locked && !wasLocked) {
        playGuidancePattern('locked');
      } else if (!locked && stability > 0.72 && !wasApproaching) {
        playGuidancePattern('approach');
      } else if (!locked && wasLocked) {
        setSignalCue('SIGNAL: CARRIER UNSTABLE', 'warn');
      }
      wasLocked = locked;
      wasApproaching = stability > 0.72;

      lockBtn.disabled = !locked;
      statusBox.className = `feedback-banner ${locked ? 'feedback-banner--success' : 'feedback-banner--info'}`;
      statusText.textContent = locked
        ? 'SIGNAL LOCKED — 317.4 kHz CARRIER STABLE'
        : stability > 0.72
          ? 'Interference clearing... fine-tune toward 317.4 kHz.'
          : 'Heavy static. Sweep between 280.0 and 350.0 kHz for the 03:17 harmonic.';
    }

    updateFreq(state.s6Freq);

    let dragging = false;
    let lastY = 0;
    dial.addEventListener('pointerdown', (e) => {
      dragging = true;
      lastY = e.clientY;
      dial.setPointerCapture(e.pointerId);
    });
    dial.addEventListener('pointermove', (e) => {
      if (!dragging) return;
      const dy = lastY - e.clientY;
      lastY = e.clientY;
      updateFreq(state.s6Freq + dy * 0.25);
    });
    dial.addEventListener('pointerup', () => { dragging = false; });
    dial.addEventListener('keydown', (e) => {
      if (e.key === 'ArrowRight' || e.key === 'ArrowUp') {
        e.preventDefault();
        updateFreq(state.s6Freq + 0.2);
      } else if (e.key === 'ArrowLeft' || e.key === 'ArrowDown') {
        e.preventDefault();
        updateFreq(state.s6Freq - 0.2);
      }
    });

    document.getElementById('freq-down-fast').addEventListener('click', () => updateFreq(state.s6Freq - 5.0));
    document.getElementById('freq-down').addEventListener('click', () => updateFreq(state.s6Freq - 0.2));
    document.getElementById('freq-up').addEventListener('click', () => updateFreq(state.s6Freq + 0.2));
    document.getElementById('freq-up-fast').addEventListener('click', () => updateFreq(state.s6Freq + 5.0));

    let phase = 0;
    function drawScope() {
      const { stability, locked } = computeSignalStability(state.s6Freq);
      ctx.fillStyle = '#070d09';
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      ctx.strokeStyle = '#132418';
      ctx.lineWidth = 1;
      for (let x = 0; x < canvas.width; x += 40) {
        ctx.beginPath();
        ctx.moveTo(x, 0);
        ctx.lineTo(x, canvas.height);
        ctx.stroke();
      }

      ctx.strokeStyle = locked ? '#78d196' : '#b8924a';
      ctx.lineWidth = 2;
      ctx.beginPath();
      for (let x = 0; x < canvas.width; x++) {
        const instability = locked ? 0 : 1 - stability;
        const noise = instability * (Math.sin(x * 0.7 + phase * 3.2) * 24 + (Math.random() - 0.5) * 22);
        const wave = Math.sin(x * 0.045 + phase) * (18 + stability * 36);
        const y = canvas.height / 2 + wave + noise;
        if (x === 0) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
      }
      ctx.stroke();
      phase += locked ? 0.06 : 0.09;
      scopeAnimId = requestAnimationFrame(drawScope);
    }
    drawScope();

    lockBtn.addEventListener('click', () => {
      stopTunerAudio();
      addTape('CARRIER TUNED TO 317.4 kHz');
      playGuidancePattern('confirm');
      completeStage(6);
    });
  }

  // STAGE 7: THE OPERATOR'S MESSAGE
  function renderStage7(body) {
    const slots = state.s7Slots;
    const allFilled = slots.station && slots.phrase && slots.freq;

    body.innerHTML = `
      <div class="evidence-slots">
        <div class="evidence-slot ${slots.station ? 'is-filled' : ''}">
          <div style="color:var(--text-muted); margin-bottom:6px;">ANOMALOUS RELAY</div>
          <button id="s7-slot-station" type="button" class="btn btn--dark btn--sm" ${slots.station ? 'disabled' : ''}>
            ${slots.station ? 'STN-09 KESTREL [LOADED]' : 'Load STN-09 Kestrel'}
          </button>
        </div>
        <div class="evidence-slot ${slots.phrase ? 'is-filled' : ''}">
          <div style="color:var(--text-muted); margin-bottom:6px;">MORSE TRANSMISSION</div>
          <button id="s7-slot-phrase" type="button" class="btn btn--dark btn--sm" ${slots.phrase ? 'disabled' : ''}>
            ${slots.phrase ? '"STILL HERE" [LOADED]' : 'Load "STILL HERE"'}
          </button>
        </div>
        <div class="evidence-slot ${slots.freq ? 'is-filled' : ''}">
          <div style="color:var(--text-muted); margin-bottom:6px;">CARRIER FREQUENCY</div>
          <button id="s7-slot-freq" type="button" class="btn btn--dark btn--sm" ${slots.freq ? 'disabled' : ''}>
            ${slots.freq ? '317.4 kHz [LOADED]' : 'Load 317.4 kHz'}
          </button>
        </div>
      </div>

      <div class="redacted-sheet">
        <p style="margin-top:0;"><strong>OPERATOR #04 (CLARA VANCE) — FINAL LOG — 03:17</strong></p>
        <p>
          At 03:14 we ordered a full shutdown of the twelve stations.
          At 03:17 the main clock stopped, and
          ${slots.station ? '<strong>STN-09 Kestrel Post</strong>' : '<span class="redacted-bar">REDACTED STATION</span>'}
          began transmitting on
          ${slots.freq ? '<strong>317.4 kHz</strong>' : '<span class="redacted-bar">REDACTED FREQ</span>'}.
        </p>
        <p style="margin-bottom:0;">
          I asked who was on the line. The tape printed my own callsign back to me, followed by two words:
          ${slots.phrase ? '<strong>"STILL HERE."</strong> I am leaving the switchboard open for whoever finds this.' : '<span class="redacted-bar">REDACTED MESSAGE</span>'}
        </p>
      </div>

      <div class="stage-footer-nav">
        <span style="font-size:0.78rem; color:var(--text-muted);">${allFilled ? 'Full log unredacted.' : 'Load all 3 evidence tokens to unredact.'}</span>
        <button id="s7-next-btn" type="button" class="btn btn--brass" ${!allFilled ? 'disabled' : ''}>Proceed to Final Switchboard</button>
      </div>
    `;

    document.getElementById('s7-slot-station').addEventListener('click', () => {
      state.s7Slots.station = true;
      saveState();
      playTone(580, 0.07);
      renderStage();
    });
    document.getElementById('s7-slot-phrase').addEventListener('click', () => {
      state.s7Slots.phrase = true;
      saveState();
      playTone(620, 0.07);
      renderStage();
    });
    document.getElementById('s7-slot-freq').addEventListener('click', () => {
      state.s7Slots.freq = true;
      saveState();
      playTone(660, 0.07);
      renderStage();
    });
    document.getElementById('s7-next-btn').addEventListener('click', () => {
      addTape('CLARA VANCE LOG UNREDACTED // 03:17');
      completeStage(7);
    });
  }

  // STAGE 8: THE FINAL SWITCHBOARD
  function renderStage8(body) {
    const ORDER = ['POWER', 'CARRIER', 'KESTREL', 'RETURN'];
    const seq = state.s8Sequence;
    const ready = seq.length === 4;

    body.innerHTML = `
      <div class="breaker-bank">
        ${ORDER.map((name, i) => {
          const isOn = seq.includes(name);
          return `
            <button type="button" class="circuit-btn ${isOn ? 'is-on' : ''}" data-circuit="${name}" ${isOn ? 'disabled' : ''}>
              <span class="lamp ${isOn ? 'lamp--green' : ''}" aria-hidden="true"></span>
              <strong>${i + 1}. ${name}</strong>
              <span style="font-size:0.7rem; color:var(--text-muted);">${isOn ? 'ENGAGED' : 'OPEN'}</span>
            </button>
          `;
        }).join('')}
      </div>

      <div id="s8-feedback">
        ${ready ? `<div class="feedback-banner feedback-banner--success"><span>&#9679;</span><span>All four relays armed. Press <strong>Transmit Acknowledgement</strong> to answer the line.</span></div>` : ''}
      </div>

      <div class="stage-footer-nav">
        <span style="font-size:0.78rem; color:var(--text-muted);">Sequence: ${seq.join(' -> ') || 'NONE'}</span>
        <button id="s8-ack-btn" type="button" class="btn btn--brass" ${!ready ? 'disabled' : ''}>Transmit Acknowledgement</button>
      </div>
    `;

    body.querySelectorAll('[data-circuit]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const picked = btn.getAttribute('data-circuit');
        const expected = ORDER[seq.length];
        if (picked === expected) {
          state.s8Sequence.push(picked);
          saveState();
          playTone(520 + seq.length * 60, 0.09);
          renderStage();
        } else {
          state.s8Sequence = [];
          saveState();
          playTone(190, 0.16, 'sawtooth', 0.06);
          renderStage();
          const fb = document.getElementById('s8-feedback');
          fb.innerHTML = `<div class="feedback-banner feedback-banner--error"><span>!</span><span>Breaker trip: engage circuits in numerical order (1. POWER &rarr; 2. CARRIER &rarr; 3. KESTREL &rarr; 4. RETURN).</span></div>`;
        }
      });
    });

    document.getElementById('s8-ack-btn').addEventListener('click', () => {
      addTape('ACKNOWLEDGEMENT SENT // ALL 12 STATIONS LIGHTING UP', true);
      completeStage(8);
      completeStage(9);
    });
  }

  // STAGE 9: RESTORE THE LINE
  function renderStage9(body) {
    body.innerHTML = `
      <div class="restoration-banner">
        <span class="lamp lamp--green" style="width:14px; height:14px; margin-bottom:10px;" aria-hidden="true"></span>
        <h4 style="margin:0 0 8px; font-family:var(--font-display); font-size:1.25rem; color:var(--signal-green-bright);">
          THE LINE IS RESTORED
        </h4>
        <p style="margin:0 0 12px; font-size:0.88rem; color:var(--text-main);">
          All twelve stations have illuminated. The exchange clock has ticked past <strong>03:17</strong> to <strong>03:18</strong>.
          Your unregistered destination (<strong id="s9-path"></strong>) has been bridged back to the Living Network.
        </p>
        <p style="margin:0 0 20px; font-size:0.82rem; color:var(--text-muted);">
          Final tape note: <em>"THANK YOU FOR ANSWERING. THE LINE REMAINS OPEN."</em>
        </p>
        <a href="/?restored=1&eggs=${state.easterEggs.length}" class="btn btn--green">Return to the Living Network</a>
      </div>
    `;
    document.getElementById('s9-path').textContent = requestedPath;
  }

  // =========================================================================
  // EASTER EGGS & SIDEBAR INTERACTIONS
  // =========================================================================
  el.clockInspectBtn.addEventListener('click', () => {
    unlockEasterEgg('clock_plaque', 'CLOCK PLAQUE: "DO NOT WIND PAST 03:17 — C.V."');
  });

  el.inspectTapeBtn.addEventListener('click', () => {
    unlockEasterEgg('url_echo', `ORIGIN TRACE: "WE WERE WAITING AT ${requestedPath}"`);
  });

  function pushTelegraphSymbol(sym) {
    keyBuffer = (keyBuffer + sym).slice(-12);
    el.keyBufferDisplay.textContent = keyBuffer;
    playTone(700, sym === '-' ? 0.16 : 0.06, 'sine', 0.07);
    if (keyBuffer.includes('...---...')) {
      keyBuffer = '';
      el.keyBufferDisplay.textContent = 'SOS REPLY';
      unlockEasterEgg('telegraph_sos', 'REPLY TO SOS: "NO RESCUE. ONLY THE LINE."');
    }
  }

  el.keyDotBtn.addEventListener('click', () => pushTelegraphSymbol('.'));
  el.keyDashBtn.addEventListener('click', () => pushTelegraphSymbol('-'));
  el.keyClearBtn.addEventListener('click', () => {
    keyBuffer = '';
    el.keyBufferDisplay.textContent = 'READY';
  });

  el.audioToggleBtn.addEventListener('click', () => {
    audioEnabled = !audioEnabled;
    state.audioPref = audioEnabled;
    saveState();
    el.audioToggleBtn.textContent = audioEnabled ? 'Sound: On' : 'Sound: Off';
    el.audioToggleBtn.setAttribute('aria-pressed', String(audioEnabled));
    if (audioEnabled) {
      playTone(580, 0.08);
      unlockEasterEgg('audio_engaged', 'ANALOG SYNTHESIZER ENGAGED');
      if (state.currentStage === 6) startTunerAudio();
    } else {
      stopTunerAudio();
      if (audioCtx && audioCtx.state === 'running') {
        audioCtx.suspend().catch(() => {});
      }
      setSignalCue('SIGNAL: SOUND MUTED');
    }
  });

  document.addEventListener('visibilitychange', () => {
    if (document.hidden) {
      stopTunerAudio();
      if (audioCtx && audioCtx.state === 'running') {
        audioCtx.suspend().catch(() => {});
      }
    } else if (audioEnabled && state.currentStage === 6) {
      startTunerAudio();
    }
  });

  // =========================================================================
  // CENTRAL EXCHANGE — INTERACTIVE SYSTEM CHAT
  // =========================================================================
  function renderChat() {
    if (!el.chatLog || !el.chatBody || !el.chatToggleBtn) return;
    el.chatBody.hidden = Boolean(state.chatMinimized);
    el.chatToggleBtn.textContent = state.chatMinimized ? 'Open Channel' : 'Minimize';
    el.chatToggleBtn.setAttribute('aria-expanded', String(!state.chatMinimized));

    el.chatLog.innerHTML = '';
    state.chatHistory.forEach((msg) => {
      const wrap = document.createElement('div');
      wrap.className = `chat-msg chat-msg--${msg.sender} ${msg.eerie ? 'chat-msg--eerie' : ''}`;
      const meta = document.createElement('div');
      meta.className = 'chat-msg-meta';
      meta.textContent = msg.meta;
      const body = document.createElement('div');
      body.className = 'chat-msg-body';
      body.textContent = msg.text;
      wrap.appendChild(meta);
      wrap.appendChild(body);
      el.chatLog.appendChild(wrap);
    });
    el.chatLog.scrollTop = el.chatLog.scrollHeight;
  }

  function appendChatMessage(sender, meta, text, eerie = false, animate = false) {
    const entry = { sender, meta, text: animate ? '' : text, eerie };
    state.chatHistory.push(entry);
    if (state.chatHistory.length > 18) {
      state.chatHistory = state.chatHistory.slice(-18);
    }
    saveState();
    renderChat();

    if (animate) {
      if (chatTypeTimer) clearInterval(chatTypeTimer);
      const reduced = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      if (reduced) {
        entry.text = text;
        saveState();
        renderChat();
        return;
      }
      let i = 0;
      chatTypeTimer = setInterval(() => {
        i += 2;
        entry.text = text.slice(0, i);
        renderChat();
        if (i >= text.length) {
          clearInterval(chatTypeTimer);
          chatTypeTimer = null;
          saveState();
        }
      }, 18);
    }
  }

  function buildExchangeReply(kind) {
    const wiresDone = state.completedStages.includes(5);
    const freqDone = state.completedStages.includes(6);
    const allDone = state.completedStages.includes(9);
    const stageObj = STAGES.find((s) => s.id === state.currentStage) || STAGES[0];

    // Track hidden 3-button sequence: who -> anyone -> scan
    state.chatSeq = [...(state.chatSeq || []), kind].slice(-3);
    if (state.chatSeq.join(',') === 'who,anyone,scan') {
      state.chatSeq = [];
      return {
        text: `CLARA, IF THAT IS YOU, DO NOT TOUCH BREAKER 04. WE ALREADY TRIED TO CLOSE ${requestedPath}.`,
        eerie: true
      };
    }

    if (kind === 'who') {
      state.chatWhoCount = (state.chatWhoCount || 0) + 1;
      if (state.chatWhoCount === 1) {
        return { text: 'CENTRAL EXCHANGE AUTOMATED ROUTER // NODE 00. THIS ROOM WAS SEALED DECADES AGO.', eerie: false };
      }
      if (state.chatWhoCount === 2) {
        return { text: 'YOU ARE NOT THE FIRST PERSON TO OPEN THIS CHANNEL. THE LAST OPERATOR NEVER SIGNED OFF.', eerie: true };
      }
      return { text: 'STOP ASKING FOR A NAME. WATCH THE PAPER TAPE. SOMEONE IS STILL KEYING FROM KESTREL POST.', eerie: true };
    }

    if (kind === 'story') {
      const fragments = [
        'THE LINE CONNECTED TWELVE REGIONAL STATIONS. ON NOVEMBER 14 AT 03:17, EVERY MAIN BREAKER DROPPED AT ONCE.',
        'OFFICIAL RECORDS CLAIM THE EXCHANGE WAS DECOMMISSIONED. YET STN-09 KESTREL POST KEPT TRANSMITTING TO UNREGISTERED ADDRESSES.',
        'OPERATOR #04 CLARA VANCE REMAINED AT THE BOARD ALONE. HER FINAL LOG WAS REDACTED BEFORE THE DOORS WERE SEALED.'
      ];
      const msg = fragments[state.chatStoryStep % fragments.length];
      state.chatStoryStep = (state.chatStoryStep + 1) % fragments.length;
      return { text: msg, eerie: false };
    }

    if (kind === 'hint') {
      return { text: `STAGE 0${stageObj.id} GUIDANCE: ${stageObj.hint.toUpperCase()}`, eerie: false };
    }

    if (kind === 'scan') {
      if (allDone) {
        return { text: 'SCAN COMPLETE: ALL 12 STATIONS ONLINE. CARRIER STABLE. RETURN TO THE LIVING NETWORK.', eerie: false };
      }
      const wireStatus = wiresDone ? 'COPPER SWITCHBOARD CONTINUOUS' : 'SWITCHBOARD CIRCUIT OPEN';
      const freqStatus = freqDone ? '317.4 kHz CARRIER LOCKED' : `CARRIER UNSTABLE (${state.s6Freq.toFixed(1)} kHz)`;
      return {
        text: `SCAN: ${state.completedStages.length}/9 STAGES RESTORED // ${wireStatus} // ${freqStatus}.`,
        eerie: !wiresDone
      };
    }

    if (kind === 'repeat') {
      const latest = state.tapeLog[0] ? state.tapeLog[0].text : `INTERCEPT: ${requestedPath}`;
      return { text: `REPEATING LAST TAPE: "${latest}"`, eerie: false };
    }

    if (kind === 'anyone') {
      state.chatAnyoneCount = (state.chatAnyoneCount || 0) + 1;
      if (freqDone) {
        return { text: 'YES. THE CARRIER IS CLEAR NOW. WE CAN HEAR YOU ON THE OTHER SIDE OF THE BOARD.', eerie: true };
      }
      if (state.chatAnyoneCount % 2 === 0) {
        return { text: `...WAIT. KEYBOARD INPUT DETECTED FROM UNLISTED RELAY-13. THEY ARE LOOKING AT ${requestedPath}.`, eerie: true };
      }
      return { text: 'ONLY STATIC... AND A FAINT HEARTBEAT ON 317.4 kHz.', eerie: true };
    }

    return { text: 'CHANNEL STANDBY.', eerie: false };
  }

  if (el.chatToggleBtn) {
    el.chatToggleBtn.addEventListener('click', () => {
      state.chatMinimized = !state.chatMinimized;
      saveState();
      renderChat();
    });
  }

  document.querySelectorAll('.chat-prompt-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      const kind = btn.getAttribute('data-chat');
      if (kind === 'leave') {
        appendChatMessage('user', 'VISITOR // LOCAL', 'LEAVE THE CHANNEL', false, false);
        appendChatMessage('exchange', '03:17 // CENTRAL-00', 'CHANNEL MINIMIZED. THE LINE REMAINS OPEN.', false, false);
        setTimeout(() => {
          state.chatMinimized = true;
          saveState();
          renderChat();
        }, 420);
        return;
      }

      const label = btn.textContent.trim().toUpperCase();
      appendChatMessage('user', 'VISITOR // LOCAL', label, false, false);
      const reply = buildExchangeReply(kind);
      playTone(reply.eerie ? 390 : 540, 0.07, 'sine', 0.04);
      appendChatMessage('exchange', '03:17 // CENTRAL-00', reply.text, reply.eerie, true);
    });
  });

  el.hintToggleBtn.addEventListener('click', () => {
    const isHidden = el.hintBody.hidden;
    el.hintBody.hidden = !isHidden;
    el.hintToggleBtn.textContent = isHidden ? 'Hide Hint' : 'Request Hint';
  });

  function resetExperienceToZero(includeOpening = true) {
    stopTunerAudio();
    if (chatTypeTimer) {
      clearInterval(chatTypeTimer);
      chatTypeTimer = null;
    }
    clearPersistedGameplay();
    state = defaultState();
    state.seenOpening = !includeOpening;
    keyBuffer = '';
    if (el.keyBufferDisplay) el.keyBufferDisplay.textContent = 'READY';
    if (el.hintBody) el.hintBody.hidden = true;
    if (el.hintToggleBtn) el.hintToggleBtn.textContent = 'Request Hint';
    if (includeOpening) {
      el.openingOverlay.classList.remove('is-hidden');
      el.openingUrlBox.hidden = true;
      el.enterExchangeBtn.hidden = true;
      runOpeningSequence();
    }
    renderAll();
    resetIdleTimer();
  }

  el.resetProgressBtn.addEventListener('click', () => {
    resetExperienceToZero(false);
  });

  window.addEventListener('pageshow', (e) => {
    if (e.persisted) {
      resetExperienceToZero(true);
    }
  });

  ['click', 'keydown', 'pointerdown'].forEach((evt) => {
    window.addEventListener(evt, resetIdleTimer, { passive: true });
  });

  function renderAll() {
    renderHeaderTelemetry();
    renderStageRack();
    renderTape();
    renderChat();
    renderHint();
    renderStage();
  }

  // Boot
  runOpeningSequence();
  renderAll();
  resetIdleTimer();
})();
