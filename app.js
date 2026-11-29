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
      brief: 'Patch the four copper relay lines across the board. Select a source terminal on the left, then select its matching destination on the right.',
      hint: 'Match logical pairs: CENTRAL -> KESTREL, CARRIER -> 0317, GROUND -> RELAY-13, and RETURN -> LIVE.'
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

  const PATCH_PAIRS = {
    CENTRAL: 'KESTREL',
    CARRIER: '0317',
    GROUND: 'RELAY-13',
    RETURN: 'LIVE'
  };

  // Safe requested path extraction
  const requestedPath = (() => {
    const p = window.location.pathname || '/unknown';
    return p === '/404.html' ? '/station/forgotten-relay' : p;
  })();

  // Default state
  const defaultState = () => ({
    seenOpening: false,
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
    s5SelectedSource: null,
    s5Connections: {},
    s6Freq: 284.0,
    s7Slots: { station: false, phrase: false, freq: false },
    s8Sequence: []
  });

  function loadState() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return defaultState();
      const parsed = JSON.parse(raw);
      return { ...defaultState(), ...parsed };
    } catch {
      return defaultState();
    }
  }

  let state = loadState();
  let audioEnabled = false;
  let audioCtx = null;
  let idleTimer = null;
  let scopeAnimId = null;
  let keyBuffer = '';

  function saveState() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      // Ignore storage errors gracefully
    }
  }

  // Optional Web Audio API synthesizer (no autoplay, user-initiated only)
  function playTone(freq = 620, duration = 0.08, type = 'sine', gainVal = 0.06) {
    if (!audioEnabled) return;
    try {
      if (!audioCtx) {
        const Ctx = window.AudioContext || window.webkitAudioContext;
        if (!Ctx) return;
        audioCtx = new Ctx();
      }
      if (audioCtx.state === 'suspended') {
        audioCtx.resume();
      }
      const osc = audioCtx.createOscillator();
      const gain = audioCtx.createGain();
      osc.type = type;
      osc.frequency.value = freq;
      gain.gain.setValueAtTime(gainVal, audioCtx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.0001, audioCtx.currentTime + duration);
      osc.connect(gain);
      gain.connect(audioCtx.destination);
      osc.start();
      osc.stop(audioCtx.currentTime + duration);
    } catch {
      // Audio unavailable
    }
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
    hintText: document.getElementById('hint-text')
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

    const stageObj = STAGES.find((s) => s.id === state.currentStage) || STAGES[0];
    el.workbenchTitle.textContent = stageObj.title;
    el.workbenchProgress.textContent = `STAGE ${stageObj.id} / 9`;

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

  // STAGE 5: RECONNECT THE WIRES
  function renderStage5(body) {
    const sources = ['CENTRAL', 'CARRIER', 'GROUND', 'RETURN'];
    const targets = ['0317', 'LIVE', 'KESTREL', 'RELAY-13'];
    const connectedCount = Object.keys(state.s5Connections).length;
    const allConnected = connectedCount === 4;

    body.innerHTML = `
      <div class="patchbay-board">
        <div class="patchbay-columns">
          <div class="patch-col" aria-label="Source terminals">
            <div style="font-size:0.72rem; color:var(--text-muted);">SOURCE TERMINALS</div>
            ${sources.map((src) => {
              const isConn = Boolean(state.s5Connections[src]);
              const isSel = state.s5SelectedSource === src;
              return `
                <button type="button" class="patch-jack ${isSel ? 'is-selected' : ''} ${isConn ? 'is-connected' : ''}" data-src="${src}" ${isConn ? 'disabled' : ''}>
                  <span>${src}</span>
                  <span class="jack-socket" aria-hidden="true"></span>
                </button>
              `;
            }).join('')}
          </div>

          <div class="patch-col" aria-label="Destination terminals">
            <div style="font-size:0.72rem; color:var(--text-muted);">DESTINATION TERMINALS</div>
            ${targets.map((dst) => {
              const isConn = Object.values(state.s5Connections).includes(dst);
              return `
                <button type="button" class="patch-jack ${isConn ? 'is-connected' : ''}" data-dst="${dst}" ${isConn ? 'disabled' : ''}>
                  <span class="jack-socket" aria-hidden="true"></span>
                  <span>${dst}</span>
                </button>
              `;
            }).join('')}
          </div>
        </div>

        <div class="patch-wires-list">
          ${Object.entries(state.s5Connections).map(([s, d]) => `<span class="wire-tag">${s} &harr; ${d}</span>`).join('')}
        </div>
      </div>

      <div id="s5-feedback"></div>

      <div class="stage-footer-nav">
        <span style="font-size:0.78rem; color:var(--text-muted);">Connected: ${connectedCount} / 4 circuits</span>
        <button id="s5-next-btn" type="button" class="btn btn--brass" ${!allConnected ? 'disabled' : ''}>Proceed to Stage 6</button>
      </div>
    `;

    body.querySelectorAll('[data-src]').forEach((btn) => {
      btn.addEventListener('click', () => {
        state.s5SelectedSource = btn.getAttribute('data-src');
        saveState();
        playTone(500, 0.05);
        renderStage();
      });
    });

    body.querySelectorAll('[data-dst]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const dst = btn.getAttribute('data-dst');
        const src = state.s5SelectedSource;
        const fb = document.getElementById('s5-feedback');
        if (!src) {
          fb.innerHTML = `<div class="feedback-banner feedback-banner--info"><span>i</span><span>Select a Source Terminal on the left first.</span></div>`;
          return;
        }
        if (PATCH_PAIRS[src] === dst) {
          state.s5Connections[src] = dst;
          state.s5SelectedSource = null;
          saveState();
          playTone(720, 0.1);
          if (Object.keys(state.s5Connections).length === 4) {
            addTape('ALL 4 COPPER RELAY LINES PATCHED');
            completeStage(5);
          } else {
            renderStage();
          }
        } else {
          state.s5SelectedSource = null;
          saveState();
          playTone(190, 0.16, 'sawtooth', 0.06);
          renderStage();
          const newFb = document.getElementById('s5-feedback');
          newFb.innerHTML = `<div class="feedback-banner feedback-banner--error"><span>!</span><span>Arc fault: ${src} cannot route to ${dst}.</span></div>`;
        }
      });
    });

    document.getElementById('s5-next-btn').addEventListener('click', () => {
      completeStage(5);
    });
  }

  // STAGE 6: THE FREQUENCY ROOM
  function renderStage6(body) {
    const TARGET_FREQ = 317.4;
    const TOLERANCE = 0.6;
    const inLockRange = () => Math.abs(state.s6Freq - TARGET_FREQ) <= TOLERANCE;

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
          <div id="s6-status" class="feedback-banner ${inLockRange() ? 'feedback-banner--success' : 'feedback-banner--info'}">
            <span>${inLockRange() ? '&#9679;' : '~'}</span>
            <span id="s6-status-text">${inLockRange() ? 'HARMONIC CARRIER LOCKED AT 317.4 kHz' : 'Heavy static. Sweep between 280.0 and 350.0 kHz for the 03:17 harmonic.'}</span>
          </div>
        </div>
      </div>

      <div class="stage-footer-nav">
        <span style="font-size:0.78rem; color:var(--text-muted);">Drag dial, use +/- buttons, or press Left/Right arrow keys.</span>
        <button id="s6-lock-btn" type="button" class="btn btn--brass" ${!inLockRange() ? 'disabled' : ''}>Lock Frequency</button>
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

    function updateFreq(newVal) {
      state.s6Freq = Math.max(280.0, Math.min(350.0, Math.round(newVal * 10) / 10));
      saveState();
      const angle = ((state.s6Freq - 280) / 70) * 270 - 135;
      pointer.style.transform = `rotate(${angle}deg)`;
      readout.textContent = `${state.s6Freq.toFixed(1)} kHz`;
      dial.setAttribute('aria-valuenow', state.s6Freq.toFixed(1));

      const locked = inLockRange();
      lockBtn.disabled = !locked;
      statusBox.className = `feedback-banner ${locked ? 'feedback-banner--success' : 'feedback-banner--info'}`;
      statusText.textContent = locked
        ? 'HARMONIC CARRIER LOCKED AT 317.4 kHz'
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
      const dist = Math.abs(state.s6Freq - TARGET_FREQ);
      const clarity = Math.max(0, 1 - dist / 18);
      ctx.fillStyle = '#070d09';
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      // Grid
      ctx.strokeStyle = '#132418';
      ctx.lineWidth = 1;
      for (let x = 0; x < canvas.width; x += 40) {
        ctx.beginPath();
        ctx.moveTo(x, 0);
        ctx.lineTo(x, canvas.height);
        ctx.stroke();
      }

      ctx.strokeStyle = clarity > 0.94 ? '#78d196' : '#b8924a';
      ctx.lineWidth = 2;
      ctx.beginPath();
      for (let x = 0; x < canvas.width; x++) {
        const noise = (1 - clarity) * (Math.sin(x * 0.7 + phase * 3) * 26 + (Math.random() - 0.5) * 24);
        const wave = Math.sin(x * 0.045 + phase) * (20 + clarity * 36);
        const y = canvas.height / 2 + wave + noise;
        if (x === 0) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
      }
      ctx.stroke();
      phase += 0.08;
      scopeAnimId = requestAnimationFrame(drawScope);
    }
    drawScope();

    lockBtn.addEventListener('click', () => {
      addTape('CARRIER TUNED TO 317.4 kHz');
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
        <a href="/" class="btn btn--green">Return to the Living Network</a>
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
    el.audioToggleBtn.textContent = audioEnabled ? 'Audio: On' : 'Audio: Off';
    el.audioToggleBtn.setAttribute('aria-pressed', String(audioEnabled));
    if (audioEnabled) {
      playTone(580, 0.08);
      unlockEasterEgg('audio_engaged', 'ANALOG SYNTHESIZER ENGAGED');
    }
  });

  el.hintToggleBtn.addEventListener('click', () => {
    const isHidden = el.hintBody.hidden;
    el.hintBody.hidden = !isHidden;
    el.hintToggleBtn.textContent = isHidden ? 'Hide Hint' : 'Request Hint';
  });

  el.resetProgressBtn.addEventListener('click', () => {
    state = defaultState();
    state.seenOpening = true;
    saveState();
    renderAll();
  });

  ['click', 'keydown', 'pointerdown'].forEach((evt) => {
    window.addEventListener(evt, resetIdleTimer, { passive: true });
  });

  function renderAll() {
    renderHeaderTelemetry();
    renderStageRack();
    renderTape();
    renderHint();
    renderStage();
  }

  // Boot
  runOpeningSequence();
  renderAll();
  resetIdleTimer();
})();
