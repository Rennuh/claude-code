/**
 * Cybersecurity Simulator - Main Application Logic
 * Targets: Dutch Pharmacies
 * Globals: PHARMACIES, ATTACK_SCENARIOS
 */

'use strict';

// ─── State ────────────────────────────────────────────────────────────────────

const state = {
  selectedPharmacy: null,
  selectedVector: null,
  currentStep: 0,
  totalSteps: 0,
  map: null,
  markers: [],
  selectedMarker: null,
  searchTimeout: null,
  bootComplete: false,
};

// ─── Utility ──────────────────────────────────────────────────────────────────

function pad2(n) {
  return String(n).padStart(2, '0');
}

function timestamp() {
  const now = new Date();
  return `${pad2(now.getHours())}:${pad2(now.getMinutes())}:${pad2(now.getSeconds())}`;
}

function debounce(fn, ms) {
  let timer;
  return function (...args) {
    clearTimeout(timer);
    timer = setTimeout(() => fn.apply(this, args), ms);
  };
}

function sleep(ms) {
  return new Promise(resolve => setTimeout(resolve, ms));
}

// ─── 1. Matrix Rain ───────────────────────────────────────────────────────────

function initMatrixRain() {
  const canvas = document.getElementById('matrix-bg');
  if (!canvas) return;

  const ctx = canvas.getContext('2d');

  const katakana =
    'アイウエオカキクケコサシスセソタチツテトナニヌネノハヒフヘホマミムメモヤユヨラリルレロワヲン';
  const latin = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';
  const digits = '0123456789';
  const chars = (katakana + latin + digits).split('');

  const fontSize = 14;
  let columns = 0;
  let drops = [];

  function resize() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
    columns = Math.floor(canvas.width / fontSize);

    // Preserve existing drops where possible, add new ones
    const prevDrops = drops.slice();
    drops = Array.from({ length: columns }, (_, i) =>
      prevDrops[i] !== undefined ? prevDrops[i] : Math.random() * -50
    );
  }

  resize();
  window.addEventListener('resize', resize);

  // Per-column speed multipliers
  const speeds = Array.from({ length: 3000 }, () => 0.3 + Math.random() * 0.7);
  // Per-column brightness
  const brightness = Array.from({ length: 3000 }, () => 0.6 + Math.random() * 0.4);

  function draw() {
    // Semi-transparent black overlay creates trail effect
    ctx.fillStyle = 'rgba(0, 0, 0, 0.05)';
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    ctx.font = `${fontSize}px monospace`;

    for (let i = 0; i < columns; i++) {
      const char = chars[Math.floor(Math.random() * chars.length)];
      const x = i * fontSize;
      const y = drops[i] * fontSize;

      // Lead character is brighter
      const b = brightness[i % brightness.length];
      const g = Math.floor(180 + b * 75);
      ctx.fillStyle = `rgba(0, ${g}, 65, ${b})`;
      ctx.fillText(char, x, y);

      // Reset drop to top with random delay when it goes off screen
      if (y > canvas.height && Math.random() > 0.975) {
        drops[i] = 0;
      }

      drops[i] += speeds[i % speeds.length];
    }

    requestAnimationFrame(draw);
  }

  requestAnimationFrame(draw);
}

// ─── 2. Clock ─────────────────────────────────────────────────────────────────

function initClock() {
  const el = document.getElementById('clock');
  if (!el) return;

  function tick() {
    const now = new Date();
    el.textContent =
      `${pad2(now.getHours())}:${pad2(now.getMinutes())}:${pad2(now.getSeconds())}`;
  }

  tick();
  setInterval(tick, 1000);
}

// ─── 8. Terminal Log ──────────────────────────────────────────────────────────

const LOG_LIMIT = 50;

function addLog(message, type = 'info') {
  const output = document.getElementById('terminal-output');
  if (!output) return;

  const colorMap = {
    info: '#00ff41',
    warning: '#ffcc00',
    error: '#ff4444',
    success: '#00ffff',
  };

  const color = colorMap[type] || colorMap.info;

  // Remove cursor from previous last entry
  const prevCursor = output.querySelector('.terminal-cursor');
  if (prevCursor) prevCursor.remove();

  const entry = document.createElement('div');
  entry.className = 'terminal-entry';
  entry.style.cssText = `
    color: ${color};
    font-family: 'Courier New', monospace;
    font-size: 12px;
    line-height: 1.5;
    padding: 1px 0;
    white-space: pre-wrap;
    word-break: break-all;
  `;

  const prefix = type === 'error' ? '[ERR]' :
                 type === 'warning' ? '[WRN]' :
                 type === 'success' ? '[OK ]' : '[INF]';

  entry.innerHTML =
    `<span style="opacity:0.6">[${timestamp()}]</span> ` +
    `<span style="opacity:0.8">${prefix}</span> ` +
    `${message}` +
    `<span class="terminal-cursor" style="display:inline-block;width:8px;height:12px;background:${color};margin-left:2px;animation:blink 1s step-end infinite;vertical-align:middle;"></span>`;

  output.appendChild(entry);

  // Enforce limit
  const entries = output.querySelectorAll('.terminal-entry');
  if (entries.length > LOG_LIMIT) {
    entries[0].remove();
  }

  // Auto-scroll
  output.scrollTop = output.scrollHeight;
}

// Inject blink keyframe once
(function injectBlinkStyle() {
  if (document.getElementById('__blink_style')) return;
  const s = document.createElement('style');
  s.id = '__blink_style';
  s.textContent = `@keyframes blink { 0%,100%{opacity:1} 50%{opacity:0} }`;
  document.head.appendChild(s);
})();

// ─── 3. Map ───────────────────────────────────────────────────────────────────

function initMap() {
  const mapEl = document.getElementById('map');
  if (!mapEl || typeof L === 'undefined') return;

  const map = L.map('map', {
    center: [52.1, 5.3],
    zoom: 7,
    zoomControl: true,
    attributionControl: false,
  });

  state.map = map;

  // Dark CartoDB tile layer
  L.tileLayer(
    'https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png',
    {
      attribution: '&copy; <a href="https://carto.com/">CARTO</a>',
      subdomains: 'abcd',
      maxZoom: 19,
    }
  ).addTo(map);

  // Custom pane for markers so they render above tiles
  map.createPane('pharmacyPane');
  map.getPane('pharmacyPane').style.zIndex = 450;

  // Create markers for all pharmacies
  const defaultStyle = {
    radius: 4,
    fillColor: '#00ff41',
    color: '#003300',
    weight: 1,
    opacity: 0.9,
    fillOpacity: 0.85,
    pane: 'pharmacyPane',
  };

  state.markers = PHARMACIES.map((pharmacy, idx) => {
    const marker = L.circleMarker([pharmacy.lat, pharmacy.lon], { ...defaultStyle });

    marker.bindTooltip(pharmacy.name, {
      direction: 'top',
      offset: [0, -6],
      className: 'cyber-tooltip',
    });

    marker.on('click', () => selectPharmacy(pharmacy, marker));

    marker._pharmacyIndex = idx;
    marker.addTo(map);
    return marker;
  });

  // Inject tooltip style
  const tooltipStyle = document.createElement('style');
  tooltipStyle.textContent = `
    .cyber-tooltip {
      background: rgba(0,0,0,0.85);
      border: 1px solid #00ff41;
      color: #00ff41;
      font-family: 'Courier New', monospace;
      font-size: 11px;
      padding: 3px 8px;
      border-radius: 0;
      box-shadow: 0 0 8px rgba(0,255,65,0.4);
    }
    .cyber-tooltip::before { border-top-color: #00ff41 !important; }
  `;
  document.head.appendChild(tooltipStyle);

  // Pharmacy stats on map move
  map.on('moveend zoomend', updatePharmacyStats);
  updatePharmacyStats();

  addLog('Map initialized. Netherlands sector loaded.', 'info');

  return map;
}

function updatePharmacyStats() {
  const el = document.getElementById('pharmacy-stats');
  if (!el || !state.map) return;

  const bounds = state.map.getBounds();
  let visible = 0;
  for (const pharmacy of PHARMACIES) {
    if (bounds.contains([pharmacy.lat, pharmacy.lon])) visible++;
  }

  el.textContent = `${visible} targets in view / ${PHARMACIES.length} total`;

  const countBar = document.getElementById('pharmacy-count-bar');
  if (countBar) {
    countBar.textContent = `TARGETS: ${PHARMACIES.length}`;
  }
}

// ─── 4. Pharmacy Search ───────────────────────────────────────────────────────

function initSearch() {
  const input = document.getElementById('search-input');
  const results = document.getElementById('search-results');
  if (!input || !results) return;

  const debouncedSearch = debounce(performSearch, 300);

  input.addEventListener('input', () => {
    debouncedSearch(input.value.trim());
  });

  input.addEventListener('focus', () => {
    if (input.value.trim()) performSearch(input.value.trim());
  });

  document.addEventListener('keydown', (e) => {
    if (e.ctrlKey && e.key === 'k') {
      e.preventDefault();
      input.focus();
      input.select();
    }
    if (e.key === 'Escape') {
      closeSearchResults();
      input.blur();
    }
  });

  // Close on outside click
  document.addEventListener('click', (e) => {
    if (!input.contains(e.target) && !results.contains(e.target)) {
      closeSearchResults();
    }
  });
}

function performSearch(query) {
  const results = document.getElementById('search-results');
  if (!results) return;

  if (!query) {
    closeSearchResults();
    return;
  }

  const lower = query.toLowerCase();
  const matches = PHARMACIES.filter(p =>
    p.name.toLowerCase().includes(lower) ||
    p.city.toLowerCase().includes(lower)
  ).slice(0, 20);

  if (matches.length === 0) {
    results.innerHTML =
      '<div style="padding:8px 12px;color:#666;font-size:12px;">No targets found</div>';
    results.style.display = 'block';
    return;
  }

  results.innerHTML = '';
  matches.forEach(pharmacy => {
    const item = document.createElement('div');
    item.className = 'search-result-item';
    item.style.cssText = `
      padding: 8px 12px;
      cursor: pointer;
      border-bottom: 1px solid #1a3a1a;
      transition: background 0.1s;
    `;
    item.innerHTML = `
      <div style="color:#00ff41;font-size:12px;font-weight:bold;">${pharmacy.name}</div>
      <div style="color:#006620;font-size:11px;">${pharmacy.city}</div>
    `;
    item.addEventListener('mouseenter', () => {
      item.style.background = 'rgba(0,255,65,0.1)';
    });
    item.addEventListener('mouseleave', () => {
      item.style.background = '';
    });
    item.addEventListener('click', () => {
      const marker = state.markers.find(m => {
        const p = PHARMACIES[m._pharmacyIndex];
        return p && p.name === pharmacy.name && p.city === pharmacy.city;
      });
      selectPharmacy(pharmacy, marker || null);
      closeSearchResults();
      const input = document.getElementById('search-input');
      if (input) input.value = '';
    });
    results.appendChild(item);
  });

  results.style.display = 'block';
}

function closeSearchResults() {
  const results = document.getElementById('search-results');
  if (results) results.style.display = 'none';
}

// ─── 5. Pharmacy Selection ────────────────────────────────────────────────────

function selectPharmacy(pharmacy, marker) {
  // Restore previous selected marker style
  if (state.selectedMarker) {
    state.selectedMarker.setStyle({
      radius: 4,
      fillColor: '#00ff41',
      color: '#003300',
      weight: 1,
    });
  }

  state.selectedPharmacy = pharmacy;
  state.selectedMarker = marker || null;

  // Highlight selected marker
  if (marker) {
    marker.setStyle({
      radius: 8,
      fillColor: '#00ffff',
      color: '#007777',
      weight: 2,
    });
    marker.bringToFront();
  }

  // Zoom to pharmacy
  if (state.map) {
    state.map.setView([pharmacy.lat, pharmacy.lon], 15, { animate: true });
  }

  // Fill target info panel
  const targetName = document.getElementById('target-name');
  const targetLocation = document.getElementById('target-location');
  const targetAddress = document.getElementById('target-address');
  const targetPostcode = document.getElementById('target-postcode');
  const targetCoords = document.getElementById('target-coords');

  if (targetName) targetName.textContent = pharmacy.name;
  if (targetLocation) targetLocation.textContent = pharmacy.city;
  if (targetAddress) targetAddress.textContent = pharmacy.address || 'N/A';
  if (targetPostcode) targetPostcode.textContent = pharmacy.postcode || 'N/A';
  if (targetCoords)
    targetCoords.textContent =
      `${pharmacy.lat.toFixed(5)}, ${pharmacy.lon.toFixed(5)}`;

  // Show target info, hide placeholder
  showEl('target-info');
  showEl('attack-vectors');
  hideEl('no-target');
  hideEl('attack-simulation');
  hideEl('attack-result');

  // Update header count
  const countEl = document.getElementById('target-count');
  if (countEl) countEl.textContent = '1 TARGET LOCKED';

  addLog(`TARGET ACQUIRED: ${pharmacy.name} — ${pharmacy.city}`, 'success');
  addLog(
    `Coordinates: ${pharmacy.lat.toFixed(5)}, ${pharmacy.lon.toFixed(5)}`,
    'info'
  );
}

function deselectPharmacy() {
  if (state.selectedMarker) {
    state.selectedMarker.setStyle({
      radius: 4,
      fillColor: '#00ff41',
      color: '#003300',
      weight: 1,
    });
    state.selectedMarker = null;
  }

  state.selectedPharmacy = null;
  state.selectedVector = null;
  state.currentStep = 0;

  hideEl('target-info');
  hideEl('attack-vectors');
  hideEl('attack-simulation');
  hideEl('attack-result');
  showEl('no-target');

  const countEl = document.getElementById('target-count');
  if (countEl) countEl.textContent = 'NO TARGET';

  if (state.map) {
    state.map.setView([52.1, 5.3], 7, { animate: true });
  }

  addLog('Target deselected. Awaiting new target acquisition.', 'warning');
}

// ─── 6. Attack Vector Selection ───────────────────────────────────────────────

function initAttackVectors() {
  const vectorList = document.getElementById('vector-list');
  if (!vectorList) return;

  vectorList.addEventListener('click', (e) => {
    const btn = e.target.closest('.vector-btn');
    if (!btn) return;
    const vector = btn.getAttribute('data-vector');
    if (vector) startAttack(vector);
  });
}

function startAttack(vector) {
  if (!ATTACK_SCENARIOS[vector]) {
    addLog(`Unknown attack vector: ${vector}`, 'error');
    return;
  }

  state.selectedVector = vector;
  state.currentStep = 0;

  const scenario = ATTACK_SCENARIOS[vector];
  state.totalSteps = scenario.steps.length;

  hideEl('attack-vectors');
  showEl('attack-simulation');
  hideEl('attack-result');

  const badge = document.getElementById('attack-phase-badge');
  if (badge) badge.textContent = vector.replace(/_/g, ' ').toUpperCase();

  addLog(`Initiating attack vector: ${vector.replace(/_/g, ' ')}`, 'warning');
  addLog(`Target: ${state.selectedPharmacy.name}`, 'info');

  renderStep(0);
}

// ─── 7. Attack Simulation Flow ────────────────────────────────────────────────

function renderStep(stepIndex, direction = 1) {
  const scenario = ATTACK_SCENARIOS[state.selectedVector];
  if (!scenario) return;

  const step = scenario.steps[stepIndex];
  if (!step) return;

  state.currentStep = stepIndex;

  // Update progress
  const progressFill = document.getElementById('progress-fill');
  const stepCounter = document.getElementById('step-counter');
  const stepProgress = document.getElementById('step-progress');

  const pct = Math.round(((stepIndex + 1) / state.totalSteps) * 100);

  if (progressFill) progressFill.style.width = `${pct}%`;
  if (stepCounter)
    stepCounter.textContent = `Step ${stepIndex + 1} / ${state.totalSteps}`;
  if (stepProgress)
    stepProgress.textContent = `${pct}%`;

  // Process content — replace placeholder
  const pharmacyName = state.selectedPharmacy
    ? state.selectedPharmacy.name
    : 'Target Pharmacy';

  let content = (step.content || '').replace(/\{pharmacy_name\}/g, pharmacyName);

  // Show step content with brief "processing" delay
  const contentEl = document.getElementById('step-content');
  if (contentEl) {
    contentEl.style.opacity = '0';
    contentEl.style.transform = direction > 0 ? 'translateX(20px)' : 'translateX(-20px)';

    setTimeout(() => {
      contentEl.innerHTML = `
        <h3 style="color:#00ffff;margin-bottom:12px;font-size:14px;letter-spacing:2px;">
          ${step.title || `STEP ${stepIndex + 1}`}
        </h3>
        <div class="step-body">${content}</div>
      `;
      contentEl.style.transition = 'opacity 0.3s ease, transform 0.3s ease';
      contentEl.style.opacity = '1';
      contentEl.style.transform = 'translateX(0)';
    }, 150);
  }

  // Button state
  const prevBtn = document.getElementById('btn-prev-step');
  const nextBtn = document.getElementById('btn-next-step');

  if (prevBtn) prevBtn.disabled = stepIndex === 0;
  if (nextBtn) {
    if (stepIndex === state.totalSteps - 1) {
      nextBtn.textContent = 'COMPLETE >';
    } else {
      nextBtn.textContent = 'EXECUTE >';
    }
  }

  // Terminal log
  addLog(`[${stepIndex + 1}/${state.totalSteps}] ${step.title || 'Processing...'}`, 'info');
}

function nextStep() {
  if (state.currentStep < state.totalSteps - 1) {
    renderStep(state.currentStep + 1, 1);
  } else {
    showAttackResult();
  }
}

function prevStep() {
  if (state.currentStep > 0) {
    renderStep(state.currentStep - 1, -1);
  }
}

function abortAttack() {
  addLog('Attack aborted. Returning to vector selection.', 'warning');
  hideEl('attack-simulation');
  hideEl('attack-result');
  showEl('attack-vectors');
  state.selectedVector = null;
  state.currentStep = 0;
}

function showAttackResult() {
  const resultContent = document.getElementById('result-content');
  const pharmacy = state.selectedPharmacy;
  const vector = state.selectedVector;

  if (resultContent && pharmacy && vector) {
    const scenario = ATTACK_SCENARIOS[vector];
    resultContent.innerHTML = `
      <div style="margin-bottom:16px;">
        <div style="color:#00ffff;font-size:13px;letter-spacing:2px;margin-bottom:8px;">
          ATTACK SIMULATION COMPLETE
        </div>
        <div style="color:#00ff41;font-size:12px;line-height:1.8;">
          <div>TARGET &nbsp;&nbsp;&nbsp;: ${pharmacy.name}</div>
          <div>LOCATION : ${pharmacy.city}</div>
          <div>VECTOR &nbsp;&nbsp;: ${vector.replace(/_/g, ' ').toUpperCase()}</div>
          <div>STEPS &nbsp;&nbsp;&nbsp;: ${state.totalSteps} / ${state.totalSteps} completed</div>
          <div>STATUS &nbsp;&nbsp;: <span style="color:#00ffff;">SIMULATION COMPLETE</span></div>
        </div>
      </div>
      <div style="color:#ffcc00;font-size:11px;border:1px solid #ffcc00;padding:8px;margin-top:12px;">
        &#9888; This is a cybersecurity EDUCATION simulator only.<br>
        Real attacks on healthcare infrastructure are illegal.
      </div>
    `;
  }

  hideEl('attack-simulation');
  showEl('attack-result');

  addLog(
    `Simulation complete: ${vector ? vector.replace(/_/g, ' ') : 'unknown'} on ${pharmacy ? pharmacy.name : 'target'}`,
    'success'
  );
}

// ─── 9. Deselect / Reset ─────────────────────────────────────────────────────

function initControlButtons() {
  const btnDeselect = document.getElementById('btn-deselect');
  const btnAbort = document.getElementById('btn-abort');
  const btnNewAttack = document.getElementById('btn-new-attack');
  const btnClearLog = document.getElementById('btn-clear-log');
  const btnPrev = document.getElementById('btn-prev-step');
  const btnNext = document.getElementById('btn-next-step');

  if (btnDeselect) btnDeselect.addEventListener('click', deselectPharmacy);
  if (btnAbort) btnAbort.addEventListener('click', abortAttack);
  if (btnNewAttack) {
    btnNewAttack.addEventListener('click', () => {
      hideEl('attack-result');
      showEl('attack-vectors');
      state.selectedVector = null;
      state.currentStep = 0;
      addLog('Returning to attack vector selection.', 'info');
    });
  }
  if (btnClearLog) {
    btnClearLog.addEventListener('click', () => {
      const output = document.getElementById('terminal-output');
      if (output) output.innerHTML = '';
      addLog('Terminal cleared.', 'info');
    });
  }
  if (btnPrev) btnPrev.addEventListener('click', prevStep);
  if (btnNext) btnNext.addEventListener('click', nextStep);
}

// ─── Show / Hide helpers ──────────────────────────────────────────────────────

function showEl(id) {
  const el = document.getElementById(id);
  if (el) el.style.display = '';
}

function hideEl(id) {
  const el = document.getElementById(id);
  if (el) el.style.display = 'none';
}

// ─── 10. Boot Sequence ────────────────────────────────────────────────────────

async function runBootSequence() {
  const overlay = document.getElementById('map-overlay');

  const messages = [
    { text: 'Booting PHARMHACK v2.3.1 ...', type: 'info', delay: 200 },
    { text: 'Initializing neural network...', type: 'info', delay: 400 },
    { text: 'Loading kernel modules... OK', type: 'info', delay: 350 },
    { text: 'Establishing encrypted tunnel...', type: 'info', delay: 500 },
    { text: 'Connecting to dark web... OK', type: 'success', delay: 600 },
    { text: 'Spoofing MAC address... OK', type: 'success', delay: 300 },
    { text: 'Bypassing firewall... OK', type: 'success', delay: 400 },
    { text: 'Loading pharmacy database...', type: 'info', delay: 500 },
    {
      text: `${PHARMACIES.length} targets identified in Netherlands sector.`,
      type: 'success',
      delay: 400,
    },
    { text: 'Initializing map renderer...', type: 'info', delay: 300 },
    { text: 'Calibrating GPS coordinates...', type: 'info', delay: 350 },
    { text: 'Loading attack vector modules... OK', type: 'success', delay: 400 },
    { text: 'Running integrity check... PASS', type: 'success', delay: 300 },
    { text: '------------------------------------', type: 'info', delay: 100 },
    { text: 'SYSTEM READY. Awaiting target acquisition.', type: 'success', delay: 200 },
  ];

  for (const msg of messages) {
    await sleep(msg.delay);
    addLog(msg.text, msg.type);
  }

  await sleep(600);

  // Hide map overlay
  if (overlay) {
    overlay.style.transition = 'opacity 0.5s ease';
    overlay.style.opacity = '0';
    setTimeout(() => {
      overlay.style.display = 'none';
    }, 500);
  }

  state.bootComplete = true;
  addLog('Interactive mode enabled. Use search or click map markers.', 'info');
}

// ─── 11. Pharmacy stats ───────────────────────────────────────────────────────

// (handled in initMap + updatePharmacyStats above)

// ─── Main Init ────────────────────────────────────────────────────────────────

document.addEventListener('DOMContentLoaded', () => {
  // Matrix background
  initMatrixRain();

  // Clock
  initClock();

  // Terminal clear
  const output = document.getElementById('terminal-output');
  if (output) output.innerHTML = '';

  // Boot sequence (runs async)
  runBootSequence().then(() => {
    // Map (init after boot messages so map tiles load while boot runs)
    initMap();
    updatePharmacyStats();
  });

  // Map loads in parallel during boot
  initMap();

  // Search
  initSearch();

  // Attack vectors
  initAttackVectors();

  // Control buttons
  initControlButtons();

  // Initial UI state
  hideEl('target-info');
  hideEl('attack-vectors');
  hideEl('attack-simulation');
  hideEl('attack-result');
  showEl('no-target');

  const countEl = document.getElementById('target-count');
  if (countEl) countEl.textContent = 'NO TARGET';
});
