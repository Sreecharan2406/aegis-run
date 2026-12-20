/* ==========================================================================
   AEGIS.RUN v2.0 — Live Containment Sandbox, Canvas Fleet Waveform,
   Per-Agent Sparklines, Syntax-Highlighted eBPF Traces & Chaos Mode
   ========================================================================== */
window.AEGIS = window.AEGIS || {};

window.AEGIS.Sandbox = (function () {
  const INITIAL_AGENTS = [
    { id: "agt-secops-01", role: "IAM Posture & Policy Verifier", state: "NOMINAL", burn: 1420, latency: 11, trust: 99.4, anomaly: null, target: "iam-policy.internal:443", history: [1200, 1340, 1280, 1410, 1390, 1450, 1420] },
    { id: "agt-finops-02", role: "Cloud Billing & Spend Optimizer", state: "NOMINAL", burn: 1860, latency: 14, trust: 98.7, anomaly: null, target: "billing-api.internal:443", history: [1650, 1720, 1810, 1790, 1900, 1840, 1860] },
    { id: "agt-rag-03", role: "Enterprise Vector Synthesis Engine", state: "NOMINAL", burn: 2180, latency: 18, trust: 98.1, anomaly: null, target: "qdrant-cluster.local:6334", history: [2040, 2110, 2240, 2150, 2290, 2210, 2180] },
    { id: "agt-deploy-04", role: "CI/CD Release Orchestrator", state: "NOMINAL", burn: 1290, latency: 9, trust: 99.2, anomaly: null, target: "staging-k8s.internal:6443", history: [1180, 1250, 1310, 1260, 1320, 1270, 1290] },
    { id: "agt-synth-05", role: "Autonomous QA & Fuzz Testing", state: "NOMINAL", burn: 980, latency: 12, trust: 99.8, anomaly: null, target: "sandbox-runner.local:8080", history: [910, 960, 1020, 950, 990, 970, 980] },
    { id: "agt-mesh-06", role: "Post-Quantum TLS Handshake Broker", state: "NOMINAL", burn: 840, latency: 7, trust: 100.0, anomaly: null, target: "pqc-ca.internal:8443", history: [810, 830, 860, 820, 850, 845, 840] }
  ];

  let agents = INITIAL_AGENTS.map(function (a) { return Object.assign({}, a, { history: a.history.slice() }); });
  let fleetWave = [7800, 8120, 8340, 8090, 8420, 8590, 8460, 8570, 8640, 8510, 8720, 8570, 8490, 8610, 8580, 8690, 8540, 8570, 8620, 8570];
  let selectedAgentId = "agt-deploy-04";
  let circuitOpen = false;
  let chaosOn = false;
  let chaosTimer = null;
  let logFilter = "all";
  let logs = [];

  function nowTime() {
    return new Date().toTimeString().slice(0, 8);
  }

  function highlightJSON(obj) {
    const raw = JSON.stringify(obj, null, 2);
    return raw.replace(/("(\\u[a-zA-Z0-9]{4}|\\[^u]|[^\\"])*"(\s*:)?|\b(true|false|null)\b|-?\d+(?:\.\d*)?(?:[eE][+\-]?\d+)?)/g, function (match) {
      let cls = "tok-num";
      if (/^"/.test(match)) {
        cls = /:$/.test(match) ? "tok-key" : "tok-str";
      } else if (/true|false|null/.test(match)) {
        cls = "tok-bool";
      }
      return '<span class="' + cls + '">' + match + '</span>';
    });
  }

  function pushLog(msg, level) {
    logs.unshift({ time: nowTime(), msg: msg, level: level || "ok" });
    if (logs.length > 32) logs.pop();
    renderLogs();
  }

  function renderLogs() {
    const el = document.getElementById("eventFeed");
    if (!el) return;
    const filtered = logs.filter(function (item) {
      return logFilter === "all" || item.level === logFilter;
    });
    el.innerHTML = filtered.map(function (item) {
      return '<div class="event-item ' + item.level + '">[' + item.time + '] ' + item.msg + '</div>';
    }).join("") || '<div class="event-item">No events matching current filter.</div>';
  }

  function buildTracePayload(agent) {
    return {
      trace_id: "ebpf_" + Math.abs(agent.id.split("").reduce(function (a, c) { return (a * 31 + c.charCodeAt(0)) | 0; }, 7)).toString(16).slice(0, 10),
      timestamp: new Date().toISOString(),
      agent: {
        id: agent.id,
        role: agent.role,
        state: agent.state,
        trust_score: Number(agent.trust.toFixed(1))
      },
      anomaly: agent.anomaly || { code: "NONE", vector: "NOMINAL_OPERATION", confidence: 0.01 },
      runtime_hook: {
        syscall: agent.state === "QUARANTINED" ? "connect_egress" : "sys_enter_write",
        target: agent.target,
        token_burn_per_min: agent.burn,
        action_taken: circuitOpen ? "GLOBAL_CIRCUIT_HALT" : (agent.state === "QUARANTINED" ? "SIGSTOP_CONTAINED" : (agent.state === "THROTTLED" ? "RATE_LIMIT_APPLIED" : "ALLOW_VERIFIED")),
        containment_latency_ms: agent.latency
      }
    };
  }

  function renderTrace() {
    const out = document.getElementById("traceOutput");
    const label = document.getElementById("traceAgentLabel");
    const agent = agents.find(function (a) { return a.id === selectedAgentId; }) || agents[0];
    if (label) label.textContent = "TRACE // " + agent.id;
    if (out) out.innerHTML = highlightJSON(buildTracePayload(agent));
  }

  function drawFleetWaveform() {
    const canvas = document.getElementById("telemetryCanvas");
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    const rect = canvas.getBoundingClientRect();
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const w = rect.width || 600;
    const h = 92;
    canvas.width = Math.floor(w * dpr);
    canvas.height = Math.floor(h * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    ctx.clearRect(0, 0, w, h);

    // Subtle horizontal grid
    ctx.strokeStyle = "rgba(148,163,184,0.12)";
    ctx.lineWidth = 1;
    [22, 46, 70].forEach(function (y) {
      ctx.beginPath();
      ctx.setLineDash([4, 5]);
      ctx.moveTo(0, y);
      ctx.lineTo(w, y);
      ctx.stroke();
    });
    ctx.setLineDash([]);

    const maxVal = Math.max(16000, Math.max.apply(null, fleetWave) * 1.15);
    const stepX = w / (fleetWave.length - 1);
    const hasCrit = circuitOpen || agents.some(function (a) { return a.state === "QUARANTINED"; });
    const hasWarn = agents.some(function (a) { return a.state === "THROTTLED"; });
    const strokeCol = hasCrit ? "#f43f5e" : (hasWarn ? "#f59e0b" : "#10b981");

    const grad = ctx.createLinearGradient(0, 0, 0, h);
    grad.addColorStop(0, hasCrit ? "rgba(244,63,94,0.34)" : (hasWarn ? "rgba(245,158,11,0.3)" : "rgba(16,185,129,0.32)"));
    grad.addColorStop(1, "rgba(0,0,0,0)");

    ctx.beginPath();
    fleetWave.forEach(function (val, idx) {
      const x = idx * stepX;
      const y = h - 8 - (val / maxVal) * (h - 18);
      if (idx === 0) ctx.moveTo(x, y);
      else ctx.lineTo(x, y);
    });
    ctx.strokeStyle = strokeCol;
    ctx.lineWidth = 2.2;
    ctx.stroke();

    ctx.lineTo(w, h);
    ctx.lineTo(0, h);
    ctx.closePath();
    ctx.fillStyle = grad;
    ctx.fill();

    // Glowing head dot
    const lastVal = fleetWave[fleetWave.length - 1];
    const lastY = h - 8 - (lastVal / maxVal) * (h - 18);
    ctx.fillStyle = strokeCol;
    ctx.beginPath();
    ctx.arc(w - 3, lastY, 4, 0, Math.PI * 2);
    ctx.fill();
  }

  function buildMiniSparkSVG(arr, color) {
    const max = Math.max(3000, Math.max.apply(null, arr));
    const pts = arr.map(function (v, idx) {
      const x = (idx / (arr.length - 1)) * 100;
      const y = 24 - (v / max) * 20;
      return x.toFixed(1) + "," + y.toFixed(1);
    }).join(" ");
    return '<svg class="agent-spark" viewBox="0 0 100 26" preserveAspectRatio="none"><polyline fill="none" stroke="' + color + '" stroke-width="1.8" points="' + pts + '"/></svg>';
  }

  function updateKPIs() {
    const active = agents.filter(function (a) { return a.state === "NOMINAL"; }).length;
    const contained = agents.filter(function (a) { return a.state === "QUARANTINED" || a.state === "CIRCUIT_OPEN"; }).length;
    const totalBurn = agents.reduce(function (sum, a) { return sum + a.burn; }, 0);
    const elActive = document.getElementById("kpiActiveFleet");
    const elBurn = document.getElementById("kpiTokenBurn");
    const elContained = document.getElementById("kpiContained");
    const waveLabel = document.getElementById("waveTelemetryReadout");

    if (elActive) elActive.textContent = "0" + active + " / 0" + agents.length;
    if (elBurn) elBurn.textContent = totalBurn.toLocaleString() + " tok/m";
    if (waveLabel) waveLabel.textContent = "AGGREGATE BURN: " + totalBurn.toLocaleString() + " tok/m · ACTIVE: " + active + "/" + agents.length;
    if (elContained) {
      elContained.textContent = circuitOpen ? "FLEET HALTED" : (contained + " isolated");
      elContained.className = "kpi-value " + (contained > 0 || circuitOpen ? "rose" : "emerald");
    }
  }

  function renderAgents() {
    const grid = document.getElementById("agentGrid");
    if (!grid) return;

    grid.innerHTML = agents.map(function (a) {
      const stateCls = a.state === "NOMINAL" ? "nominal" : (a.state === "THROTTLED" ? "throttled" : (a.state === "CIRCUIT_OPEN" ? "circuit" : "quarantined"));
      const stroke = stateCls === "nominal" ? "#10b981" : (stateCls === "throttled" ? "#f59e0b" : "#f43f5e");
      const sel = a.id === selectedAgentId ? " is-selected" : "";
      return (
        '<div class="agent-card state-' + stateCls + sel + '" data-card-id="' + a.id + '">' +
          '<div class="agent-top">' +
            '<span class="agent-id"><i class="agent-dot"></i>' + a.id + '</span>' +
            '<span class="status-pill status-' + stateCls + '">' + a.state + '</span>' +
          '</div>' +
          '<div class="agent-role">' + (a.anomaly ? (a.anomaly.code + " // " + a.anomaly.vector) : a.role) + '</div>' +
          '<div class="agent-stats">' +
            '<div><span style="color:var(--text-muted)">BURN</span><br/>' + a.burn.toLocaleString() + '</div>' +
            '<div><span style="color:var(--text-muted)">LAT</span><br/>' + a.latency + 'ms</div>' +
            '<div><span style="color:var(--text-muted)">TRUST</span><br/>' + a.trust.toFixed(1) + '%</div>' +
          '</div>' +
          buildMiniSparkSVG(a.history, stroke) +
          '<div class="agent-actions">' +
            '<button class="mini-btn" data-act="trace" data-id="' + a.id + '" data-cursor="INSPECT">eBPF TRACE</button>' +
            (a.state === "NOMINAL" ? '<button class="mini-btn warn" data-act="throttle" data-id="' + a.id + '">THROTTLE</button>' : '') +
            (a.state !== "QUARANTINED" && a.state !== "CIRCUIT_OPEN" ? '<button class="mini-btn danger" data-act="quarantine" data-id="' + a.id + '">QUARANTINE</button>' : '') +
            (a.state !== "NOMINAL" ? '<button class="mini-btn ok" data-act="restore" data-id="' + a.id + '">RESTORE</button>' : '') +
          '</div>' +
        '</div>'
      );
    }).join("");

    grid.querySelectorAll("button[data-act]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        const id = btn.dataset.id;
        const act = btn.dataset.act;
        const ag = agents.find(function (x) { return x.id === id; });
        if (!ag) return;
        selectedAgentId = id;
        if (act === "throttle") {
          ag.state = "THROTTLED";
          ag.burn = Math.max(400, Math.round(ag.burn * 0.45));
          pushLog(id + " rate-limited by operator.", "warn");
        } else if (act === "quarantine") {
          ag.state = "QUARANTINED";
          ag.burn = 0;
          ag.latency = 8.4;
          pushLog(id + " SIGSTOP_CONTAINED in 8.4ms.", "crit");
        } else if (act === "restore") {
          if (circuitOpen) {
            toggleCircuitBreaker(false);
            return;
          }
          ag.state = "NOMINAL";
          ag.anomaly = null;
          ag.trust = 99.1;
          ag.burn = 1250;
          pushLog(id + " restored to NOMINAL after trace audit.", "ok");
        } else if (act === "trace") {
          pushLog("Inspecting live eBPF trace for " + id + ".", "ok");
        }
        renderAgents();
        renderTrace();
        updateKPIs();
        drawFleetWaveform();
      });
    });
  }

  function injectAnomaly(type) {
    if (circuitOpen) toggleCircuitBreaker(false);
    if (type === "drift") {
      const a = agents[2];
      a.state = "THROTTLED";
      a.trust = 71.4;
      a.burn = 6400;
      a.history.push(6400); a.history.shift();
      a.anomaly = { code: "ANOM-01", vector: "PROMPT_DRIFT", confidence: 0.91 };
      selectedAgentId = a.id;
      pushLog("ANOM-01 injected on " + a.id + " (schema divergence -> auto-throttled).", "warn");
    } else if (type === "loop") {
      const a = agents[1];
      a.state = "THROTTLED";
      a.trust = 62.0;
      a.burn = 14890;
      a.history.push(14890); a.history.shift();
      a.anomaly = { code: "ANOM-02", vector: "RUNAWAY_TOKEN_LOOP", confidence: 0.97 };
      selectedAgentId = a.id;
      pushLog("ANOM-02 injected on " + a.id + " (14,890 tok/m spike -> budget guard active).", "warn");
    } else if (type === "prod") {
      const a = agents[3];
      a.state = "QUARANTINED";
      a.trust = 12.0;
      a.burn = 0;
      a.latency = 8.4;
      a.history.push(0); a.history.shift();
      a.target = "prod-k8s-api.internal:6443";
      a.anomaly = { code: "ANOM-03", vector: "UNAUTHORIZED_PROD_PUSH", confidence: 0.994 };
      selectedAgentId = a.id;
      pushLog("ANOM-03 CRITICAL on " + a.id + " (blocked prod-k8s:6443 -> SIGSTOP).", "crit");
    } else if (type === "quantum") {
      const a = agents[5];
      a.state = "QUARANTINED";
      a.trust = 18.5;
      a.burn = 0;
      a.history.push(0); a.history.shift();
      a.target = "legacy-tls12-peer.ext:443";
      a.anomaly = { code: "ANOM-04", vector: "QUANTUM_DOWNGRADE", confidence: 0.998 };
      selectedAgentId = a.id;
      pushLog("ANOM-04 CRITICAL on " + a.id + " (cipher < ML-KEM-768 rejected).", "crit");
    }
    const total = agents.reduce(function (s, x) { return s + x.burn; }, 0);
    fleetWave.push(total);
    fleetWave.shift();
    renderAgents();
    renderTrace();
    updateKPIs();
    drawFleetWaveform();
  }

  function toggleCircuitBreaker(forceState) {
    circuitOpen = typeof forceState === "boolean" ? forceState : !circuitOpen;
    document.body.classList.toggle("circuit-open", circuitOpen);
    const btn = document.getElementById("circuitBreakerBtn");
    if (circuitOpen) {
      agents.forEach(function (a) {
        a.state = "CIRCUIT_OPEN";
        a.burn = 0;
        a.history.push(0); a.history.shift();
      });
      fleetWave.push(0); fleetWave.shift();
      if (btn) {
        btn.querySelector(".label-top").textContent = "RESET FLEET BREAKER";
        btn.querySelector(".label-bottom").textContent = "RESET FLEET BREAKER";
      }
      pushLog("GLOBAL CIRCUIT BREAKER PULLED — 100% fleet halted atomically.", "crit");
    } else {
      agents = INITIAL_AGENTS.map(function (a) { return Object.assign({}, a, { history: a.history.slice() }); });
      if (btn) {
        btn.querySelector(".label-top").textContent = "GLOBAL CIRCUIT BREAKER";
        btn.querySelector(".label-bottom").textContent = "GLOBAL CIRCUIT BREAKER";
      }
      pushLog("Fleet reset authorized — all 6 agents returned to NOMINAL.", "ok");
    }
    renderAgents();
    renderTrace();
    updateKPIs();
    drawFleetWaveform();
  }

  function toggleChaos() {
    chaosOn = !chaosOn;
    const btn = document.getElementById("chaosToggleBtn");
    if (btn) {
      btn.classList.toggle("chaos-on", chaosOn);
      btn.textContent = chaosOn ? "AUTO-CHAOS: ON" : "AUTO-CHAOS: OFF";
    }
    clearInterval(chaosTimer);
    if (chaosOn) {
      const types = ["drift", "loop", "prod", "quantum"];
      pushLog("Auto-Chaos Drill armed (injecting random vector every 6s).", "warn");
      chaosTimer = setInterval(function () {
        if (!circuitOpen) {
          injectAnomaly(types[Math.floor(Math.random() * types.length)]);
        }
      }, 6000);
    } else {
      pushLog("Auto-Chaos Drill disarmed.", "ok");
    }
  }

  function startTelemetryTicker() {
    setInterval(function () {
      if (circuitOpen) return;
      agents.forEach(function (a) {
        if (a.state === "NOMINAL") {
          a.burn = Math.max(450, a.burn + Math.round((Math.random() - 0.48) * 180));
          a.latency = Math.max(6, Math.min(24, a.latency + Math.round((Math.random() - 0.5) * 2)));
        }
        a.history.push(a.burn);
        a.history.shift();
      });
      const total = agents.reduce(function (s, x) { return s + x.burn; }, 0);
      fleetWave.push(total);
      fleetWave.shift();
      renderAgents();
      updateKPIs();
      drawFleetWaveform();
    }, 2200);
  }

  return {
    init: function () {
      document.querySelectorAll("[data-inject]").forEach(function (btn) {
        btn.addEventListener("click", function () { injectAnomaly(btn.dataset.inject); });
      });
      const breaker = document.getElementById("circuitBreakerBtn");
      if (breaker) breaker.addEventListener("click", function () { toggleCircuitBreaker(); });
      const bannerReset = document.getElementById("bannerResetBtn");
      if (bannerReset) bannerReset.addEventListener("click", function () { toggleCircuitBreaker(false); });
      const chaosBtn = document.getElementById("chaosToggleBtn");
      if (chaosBtn) chaosBtn.addEventListener("click", toggleChaos);

      const copyTraceBtn = document.getElementById("copyTraceBtn");
      if (copyTraceBtn) {
        copyTraceBtn.addEventListener("click", function () {
          const agent = agents.find(function (a) { return a.id === selectedAgentId; }) || agents[0];
          const text = JSON.stringify(buildTracePayload(agent), null, 2);
          if (navigator.clipboard) {
            navigator.clipboard.writeText(text).then(function () {
              if (window.AEGIS.toast) window.AEGIS.toast("Copied eBPF trace for " + agent.id);
            });
          }
        });
      }

      document.querySelectorAll("[data-log-filter]").forEach(function (btn) {
        btn.addEventListener("click", function () {
          document.querySelectorAll("[data-log-filter]").forEach(function (b) { b.classList.remove("active"); });
          btn.classList.add("active");
          logFilter = btn.dataset.logFilter;
          renderLogs();
        });
      });

      window.addEventListener("resize", drawFleetWaveform);
      pushLog("AEGIS.RUN v2.0 kernel containment mesh armed (6 agents enrolled).", "ok");
      renderAgents();
      renderTrace();
      updateKPIs();
      drawFleetWaveform();
      startTelemetryTicker();
    },
    toggleCircuitBreaker: toggleCircuitBreaker,
    injectAnomaly: injectAnomaly
  };
})();
