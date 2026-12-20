/* ==========================================================================
   AEGIS.RUN v2.0 — Neural Mesh Canvas, Per-Letter Kinetic Physics,
   Dual-Layer Contextual Cursor, 3D Tilt Spotlight Bento & Hover Screens
   ========================================================================== */
window.AEGIS = window.AEGIS || {};

window.AEGIS.Motion = (function () {
  const STORAGE_KEY = "aegis_reduced_motion";
  const SCRAMBLE_CHARS = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789#$%&*+";

  const ARCH_SPECS = [
    {
      id: "ebpf",
      code: "01",
      name: "eBPF Runtime Kernel Isolation",
      brief: "Sub-10ms syscall interception for autonomous tool-calling sandboxes.",
      miniTitle: "KERNEL_HOOK // SYSCALL_GUARD",
      miniType: "ebpf",
      summary: "Intercepts outbound sockets, filesystem mutations, and subprocess forks at the Linux kernel boundary before unverified agent tool calls execute.",
      syscallSpec: "SEC(\"cgroup/connect4\")\nint aegis_block_prod_egress(struct bpf_sock_addr *ctx) {\n  if (ctx->user_port == bpf_htons(6443)) return 0; // SIGSTOP\n  return 1;\n}",
      benchmarks: "p50: 3.1ms | p99: 8.4ms | CPU overhead: 0.68% under 10k syscalls/sec",
      metrics: [
        { k: "Isolation Latency", v: "8.4 ms p99" },
        { k: "Hook Surface", v: "connect / execve / openat" },
        { k: "Kernel Overhead", v: "< 0.8% CPU" }
      ]
    },
    {
      id: "drift",
      code: "02",
      name: "Deterministic Drift & Token Guard",
      brief: "Real-time output schema verification and recursive loop breakers.",
      miniTitle: "FINOPS // TOKEN_VELOCITY",
      miniType: "drift",
      summary: "Evaluates structured JSON schemas and tool-call repetition graphs on every inference hop to halt runaway token loops before API quotas spike.",
      syscallSpec: "guard.onInferenceHop((hop) => {\n  if (hop.repeatDepth >= 3 || hop.tokensPerMin > 12000) {\n    return Action.THROTTLE_AND_SNAPSHOT;\n  }\n});",
      benchmarks: "Detects recursive loops in < 3 hops | 99.95% schema fidelity",
      metrics: [
        { k: "Loop Detection", v: "< 3 recursive hops" },
        { k: "Budget Ceiling", v: "Per-Agent & Fleet" },
        { k: "False Positive", v: "< 0.05%" }
      ]
    },
    {
      id: "pqc",
      code: "03",
      name: "Post-Quantum Agent Mesh (ML-KEM)",
      brief: "FIPS-203 ML-KEM-768 mutual attestation between orchestrators and tools.",
      miniTitle: "CRYPTO // ML-KEM-768_MESH",
      miniType: "pqc",
      summary: "Enforces post-quantum key encapsulation for inter-agent RPC channels and immediately trips containment on any legacy cipher downgrade attempt.",
      syscallSpec: "tls.enforce({\n  kem: \"ML-KEM-768\",\n  hybrid: \"X25519MLKEM768\",\n  onDowngrade: \"QUARANTINE_PEER\"\n});",
      benchmarks: "Handshake delta: +1.1ms | Zero legacy TLS 1.2 fallback surface",
      metrics: [
        { k: "Cipher Floor", v: "ML-KEM-768" },
        { k: "Workload ID", v: "SPIFFE / SVID" },
        { k: "Key Rotation", v: "Every 15 min" }
      ]
    },
    {
      id: "policy",
      code: "04",
      name: "Declarative Policy-as-Code Engine",
      brief: "Versioned JSON/YAML guardrails compiled straight into runtime switches.",
      miniTitle: "POLICY // COMPILER_V1ALPHA1",
      miniType: "policy",
      summary: "Compiles human-auditable compliance policies into deterministic runtime evaluations and portable aegis.policy.json CI verification artifacts.",
      syscallSpec: "apiVersion: aegis.run/v1alpha1\nkind: AgentContainmentPolicy\nspec:\n  security:\n    blockUnauthorizedProdWrites: true\n    cipherFloor: ML-KEM-768",
      benchmarks: "Compile time: 0.4ms client-side | Native GitHub Actions jq gate",
      metrics: [
        { k: "Output Formats", v: "JSON & YAML" },
        { k: "CI Gate", v: "jq / GitHub Actions" },
        { k: "Audit Trail", v: "Immutable Diff" }
      ]
    },
    {
      id: "breaker",
      code: "05",
      name: "Atomic Global Circuit Breaker",
      brief: "One-click master kill switch freezing all active workloads simultaneously.",
      miniTitle: "FAILSAFE // CIRCUIT_BREAKER",
      miniType: "breaker",
      summary: "Broadcasts an immediate fleet-wide containment freeze across all enrolled agents while preserving full eBPF execution traces for post-mortem audit.",
      syscallSpec: "breaker.trip({ reason: \"OPERATOR_OVERRIDE\", atomic: true })\n  .then(snapshot => audit.seal(snapshot));",
      benchmarks: "Fleet-wide halt broadcast: 11.2ms across 64 concurrent agents",
      metrics: [
        { k: "Blast Scope", v: "100% Active Fleet" },
        { k: "State Freeze", v: "Atomic (< 12ms)" },
        { k: "Trace Retention", v: "Full Snapshot" }
      ]
    }
  ];

  let reducedMotion = false;
  let pointerX = -200;
  let pointerY = -200;
  let prevPointerX = -200;
  let ringX = -200;
  let ringY = -200;
  let screenX = -420;
  let screenY = -420;
  let screenTilt = 0;
  let hoverActive = false;

  function applyReducedMotion(enabled, persist) {
    reducedMotion = Boolean(enabled);
    document.documentElement.classList.toggle("reduced-motion", reducedMotion);
    const btn = document.getElementById("reducedMotionBtn");
    if (btn) {
      btn.classList.toggle("active", reducedMotion);
      btn.setAttribute("aria-pressed", String(reducedMotion));
      btn.textContent = reducedMotion ? "Motion: Reduced" : "Motion: Kinetic";
    }
    if (persist) {
      try { localStorage.setItem(STORAGE_KEY, reducedMotion ? "1" : "0"); } catch (_) {}
    }
  }

  function initReducedMotion() {
    let saved = null;
    try { saved = localStorage.getItem(STORAGE_KEY); } catch (_) {}
    if (saved !== null) {
      applyReducedMotion(saved === "1", false);
    } else {
      const osPref = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      applyReducedMotion(osPref, false);
    }

    const btn = document.getElementById("reducedMotionBtn");
    if (btn) {
      btn.addEventListener("click", function () {
        applyReducedMotion(!reducedMotion, true);
        if (window.AEGIS.toast) {
          window.AEGIS.toast(reducedMotion ? "Reduced Motion enabled (saved)" : "Kinetic Motion restored");
        }
      });
    }
  }

  /* 1. Interactive Neural Containment Mesh Canvas (Hero Backdrop) */
  function initNeuralCanvas() {
    const canvas = document.getElementById("neuralCanvas");
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    let width = 0;
    let height = 0;
    let nodes = [];

    function resize() {
      const rect = canvas.parentElement.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = rect.width;
      height = rect.height;
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      const count = Math.min(58, Math.max(24, Math.floor(width / 24)));
      nodes = [];
      for (let i = 0; i < count; i++) {
        nodes.push({
          x: Math.random() * width,
          y: Math.random() * height,
          vx: (Math.random() - 0.5) * 0.48,
          vy: (Math.random() - 0.5) * 0.48,
          r: 1.6 + Math.random() * 1.8
        });
      }
    }

    resize();
    window.addEventListener("resize", resize);

    function draw() {
      if (!reducedMotion) {
        ctx.clearRect(0, 0, width, height);
        const rect = canvas.getBoundingClientRect();
        const mx = pointerX - rect.left;
        const my = pointerY - rect.top;
        const isRed = document.body.classList.contains("circuit-open");
        const rgb = isRed ? "244, 63, 94" : "16, 185, 129";
        const rgb2 = isRed ? "251, 113, 133" : "56, 189, 248";

        for (let i = 0; i < nodes.length; i++) {
          const n = nodes[i];
          n.x += n.vx;
          n.y += n.vy;
          if (n.x < 0 || n.x > width) n.vx *= -1;
          if (n.y < 0 || n.y > height) n.vy *= -1;

          // Gentle pointer repulsion/attraction halo
          const dxm = n.x - mx;
          const dym = n.y - my;
          const distM = Math.hypot(dxm, dym);
          if (distM < 150 && distM > 1) {
            const push = (150 - distM) / 150 * 0.45;
            n.x += (dxm / distM) * push;
            n.y += (dym / distM) * push;
          }

          for (let j = i + 1; j < nodes.length; j++) {
            const m = nodes[j];
            const d = Math.hypot(n.x - m.x, n.y - m.y);
            if (d < 135) {
              const alpha = (1 - d / 135) * 0.24;
              ctx.strokeStyle = "rgba(" + rgb + "," + alpha.toFixed(3) + ")";
              ctx.lineWidth = 1;
              ctx.beginPath();
              ctx.moveTo(n.x, n.y);
              ctx.lineTo(m.x, m.y);
              ctx.stroke();
            }
          }

          if (distM < 185) {
            const alphaM = (1 - distM / 185) * 0.45;
            ctx.strokeStyle = "rgba(" + rgb2 + "," + alphaM.toFixed(3) + ")";
            ctx.lineWidth = 1.1;
            ctx.beginPath();
            ctx.moveTo(n.x, n.y);
            ctx.lineTo(mx, my);
            ctx.stroke();
          }

          ctx.fillStyle = "rgba(" + rgb2 + ",0.75)";
          ctx.beginPath();
          ctx.arc(n.x, n.y, n.r, 0, Math.PI * 2);
          ctx.fill();
        }
      }
      requestAnimationFrame(draw);
    }
    requestAnimationFrame(draw);
  }

  /* 2. Elastic Character-Split Hero WITH Interactive Hover-Wave Physics */
  function initKineticHero() {
    const el = document.getElementById("heroHeadline");
    if (!el) return;
    const words = [
      { text: "Contain", accent: false },
      { text: "Autonomous", accent: false },
      { text: "AI", accent: true },
      { text: "Agents", accent: true },
      { text: "Before", accent: false },
      { text: "Drift", accent: false },
      { text: "Hits", accent: false },
      { text: "Production.", accent: false }
    ];

    el.innerHTML = "";
    const chars = [];
    let idx = 0;

    words.forEach(function (w, wIdx) {
      const wrap = document.createElement("span");
      wrap.className = "word-wrap";
      Array.from(w.text).forEach(function (ch) {
        const span = document.createElement("span");
        span.className = "kinetic-char" + (w.accent ? " is-accent" : "");
        span.textContent = ch;
        span.style.animationDelay = (idx * 18) + "ms";
        idx++;
        wrap.appendChild(span);
        chars.push(span);
      });
      el.appendChild(wrap);
      if (wIdx < words.length - 1) {
        el.appendChild(document.createTextNode(" "));
      }
    });

    // Clear reveal animation lock after entrance so hover transforms run cleanly
    setTimeout(function () {
      chars.forEach(function (c) {
        c.style.animation = "none";
        c.style.opacity = "1";
        c.style.transform = "translate3d(0,0,0)";
      });
    }, 1400);

    el.addEventListener("mousemove", function (e) {
      if (reducedMotion) return;
      chars.forEach(function (c) {
        const r = c.getBoundingClientRect();
        const cx = r.left + r.width / 2;
        const cy = r.top + r.height / 2;
        const dx = e.clientX - cx;
        const dy = e.clientY - cy;
        const dist = Math.hypot(dx, dy);
        if (dist < 115) {
          const power = 1 - dist / 115;
          const lift = -18 * power;
          const pushX = -dx * 0.14 * power;
          const rot = (dx * 0.08) * power;
          const scale = 1 + 0.14 * power;
          c.style.transition = "transform 0.12s cubic-bezier(0.22,1,0.36,1), color 0.15s";
          c.style.transform = "translate3d(" + pushX.toFixed(1) + "px," + lift.toFixed(1) + "px,0) rotate(" + rot.toFixed(1) + "deg) scale(" + scale.toFixed(3) + ")";
          c.classList.add("is-excited");
        } else if (c.classList.contains("is-excited")) {
          c.style.transition = "transform 0.45s cubic-bezier(0.22,1,0.36,1), color 0.25s";
          c.style.transform = "translate3d(0,0,0) rotate(0deg) scale(1)";
          c.classList.remove("is-excited");
        }
      });
    });

    el.addEventListener("mouseleave", function () {
      chars.forEach(function (c) {
        c.style.transition = "transform 0.55s cubic-bezier(0.22,1,0.36,1), color 0.25s";
        c.style.transform = "translate3d(0,0,0) rotate(0deg) scale(1)";
        c.classList.remove("is-excited");
      });
    });
  }

  /* 3. Cyber-Decode Links */
  function initCyberDecodeLinks() {
    document.querySelectorAll(".decode-link").forEach(function (link) {
      const original = link.dataset.text || link.textContent.trim();
      link.dataset.text = original;
      let timer = null;
      link.addEventListener("mouseenter", function () {
        if (reducedMotion) return;
        let iter = 0;
        clearInterval(timer);
        timer = setInterval(function () {
          link.textContent = original
            .split("")
            .map(function (ch, i) {
              if (ch === " ") return " ";
              if (i < iter) return original[i];
              return SCRAMBLE_CHARS[Math.floor(Math.random() * SCRAMBLE_CHARS.length)];
            })
            .join("");
          iter += 0.6;
          if (iter >= original.length) {
            clearInterval(timer);
            link.textContent = original;
          }
        }, 24);
      });
    });
  }

  /* 4. Magnetic Buttons */
  function initMagneticButtons() {
    document.querySelectorAll(".mag-btn").forEach(function (btn) {
      btn.addEventListener("mousemove", function (e) {
        if (reducedMotion) return;
        const r = btn.getBoundingClientRect();
        const dx = (e.clientX - (r.left + r.width / 2)) * 0.2;
        const dy = (e.clientY - (r.top + r.height / 2)) * 0.24;
        btn.style.transform = "translate3d(" + dx.toFixed(1) + "px," + dy.toFixed(1) + "px,0)";
      });
      btn.addEventListener("mouseleave", function () {
        btn.style.transform = "translate3d(0,0,0)";
      });
    });
  }

  /* 5. True 3D Perspective-Tilt + Spotlight Bento Cards */
  function initSpotlightBento() {
    document.querySelectorAll(".bento-card").forEach(function (card) {
      card.addEventListener("mousemove", function (e) {
        if (reducedMotion) return;
        const r = card.getBoundingClientRect();
        const x = e.clientX - r.left;
        const y = e.clientY - r.top;
        card.style.setProperty("--mx", x + "px");
        card.style.setProperty("--my", y + "px");
        const rx = ((y / r.height) - 0.5) * -7;
        const ry = ((x / r.width) - 0.5) * 7;
        card.style.transform = "rotateX(" + rx.toFixed(2) + "deg) rotateY(" + ry.toFixed(2) + "deg) translateY(-4px)";
      });
      card.addEventListener("mouseleave", function () {
        card.style.transform = "rotateX(0deg) rotateY(0deg) translateY(0)";
      });
    });
  }

  /* 6. Floating Hover Screen Mini-UI Renderers (5 Distinct Live Views) */
  function buildHoverScreenUI(spec) {
    if (spec.miniType === "ebpf") {
      return (
        '<div style="display:flex;justify-content:space-between;align-items:center">' +
          '<span style="color:#f8fafc;font-weight:700">' + spec.name + '</span>' +
          '<span class="status-pill status-nominal">8.4ms p99</span>' +
        '</div>' +
        '<div class="hs-code">' +
          '<div>[HOOK] sys_enter_connect -&gt; pid:4821</div>' +
          '<div style="color:#fb7185">[DENY] prod-k8s-api.internal:6443</div>' +
          '<div style="color:#7dd3fc">[ACT ] SIGSTOP_CONTAINED :: OK</div>' +
        '</div>' +
        '<div class="hs-bars">' +
          [42, 74, 58, 92, 65, 84, 96, 70, 52, 88].map(function (h, i) {
            return '<span style="height:' + h + '%;animation-delay:' + (i * 90) + 'ms"></span>';
          }).join("") +
        '</div>'
      );
    }
    if (spec.miniType === "drift") {
      return (
        '<div style="display:flex;justify-content:space-between;align-items:center">' +
          '<span style="color:#f8fafc;font-weight:700">' + spec.name + '</span>' +
          '<span class="status-pill status-throttled">GUARD ARMED</span>' +
        '</div>' +
        '<svg viewBox="0 0 340 76" style="width:100%;height:76px;margin-top:10px;background:#03060c;border-radius:8px;border:1px solid rgba(148,163,184,0.16)">' +
          '<line x1="0" y1="24" x2="340" y2="24" stroke="#f59e0b" stroke-dasharray="4 4" stroke-width="1"/>' +
          '<path d="M6 66 L42 60 L78 52 L114 56 L150 34 L186 42 L222 18 L258 30 L294 26 L332 22" fill="none" stroke="#38bdf8" stroke-width="2.2"/>' +
          '<circle cx="222" cy="18" r="4" fill="#fbbf24"/>' +
        '</svg>' +
        '<div class="hs-code" style="color:#fde68a">loop_depth: 2/3 &nbsp;|&nbsp; budget_cap: 12,000 tok/m</div>'
      );
    }
    if (spec.miniType === "pqc") {
      return (
        '<div style="display:flex;justify-content:space-between;align-items:center">' +
          '<span style="color:#f8fafc;font-weight:700">' + spec.name + '</span>' +
          '<span class="status-pill status-nominal">FIPS-203</span>' +
        '</div>' +
        '<div style="display:flex;align-items:center;gap:14px;margin-top:12px">' +
          '<div class="pqc-ring-mini" style="width:58px;height:58px"><span style="font-size:0.62rem;color:#34d399">KEM</span></div>' +
          '<div class="hs-code" style="flex:1;margin-top:0">' +
            '<div>suite: X25519MLKEM768</div>' +
            '<div style="color:#7dd3fc">attest: SPIFFE verified</div>' +
            '<div>downgrade: HARD_BLOCK</div>' +
          '</div>' +
        '</div>'
      );
    }
    if (spec.miniType === "policy") {
      return (
        '<div style="display:flex;justify-content:space-between;align-items:center">' +
          '<span style="color:#f8fafc;font-weight:700">' + spec.name + '</span>' +
          '<span class="status-pill status-nominal">CI GATE PASS</span>' +
        '</div>' +
        '<div class="hs-code">' +
          '<div style="color:#7dd3fc">"apiVersion": <span style="color:#34d399">"aegis.run/v1alpha1"</span>,</div>' +
          '<div style="color:#7dd3fc">"blockProdWrites": <span style="color:#fbbf24">true</span>,</div>' +
          '<div style="color:#7dd3fc">"cipherFloor": <span style="color:#34d399">"ML-KEM-768"</span>,</div>' +
          '<div style="color:#7dd3fc">"autoQuarantine": <span style="color:#fbbf24">true</span></div>' +
        '</div>'
      );
    }
    return (
      '<div style="display:flex;justify-content:space-between;align-items:center">' +
        '<span style="color:#f8fafc;font-weight:700">' + spec.name + '</span>' +
        '<span class="status-pill status-quarantined">ATOMIC HALT</span>' +
      '</div>' +
      '<div class="hs-nodes">' +
        '<div class="hs-node">secops-01<br/>ARMED</div>' +
        '<div class="hs-node">finops-02<br/>ARMED</div>' +
        '<div class="hs-node">rag-03<br/>ARMED</div>' +
        '<div class="hs-node locked">deploy-04<br/>LOCKED</div>' +
        '<div class="hs-node">synth-05<br/>ARMED</div>' +
        '<div class="hs-node">mesh-06<br/>ARMED</div>' +
      '</div>'
    );
  }

  function renderArchList() {
    const list = document.getElementById("archList");
    const screen = document.getElementById("hoverScreen");
    const screenTitle = document.getElementById("hoverScreenTitle");
    const screenBody = document.getElementById("hoverScreenBody");
    const drawer = document.getElementById("specDrawer");
    if (!list) return;

    list.innerHTML = ARCH_SPECS.map(function (item) {
      return (
        '<div class="arch-row" data-spec="' + item.id + '" data-cursor="PREVIEW" tabindex="0" role="button">' +
          '<div class="arch-num">' + item.code + '</div>' +
          '<div class="arch-name">' + item.name + '</div>' +
          '<div class="arch-brief">' + item.brief + '</div>' +
          '<div class="arch-action">PIN SPEC &rarr;</div>' +
        '</div>'
      );
    }).join("");

    function openSpec(specId) {
      const spec = ARCH_SPECS.find(function (s) { return s.id === specId; });
      if (!spec || !drawer) return;
      list.querySelectorAll(".arch-row").forEach(function (r) {
        r.classList.toggle("is-pinned", r.dataset.spec === specId);
      });
      drawer.classList.add("open");
      drawer.innerHTML =
        '<div class="spec-drawer-head">' +
          '<div>' +
            '<span class="mono" style="color:var(--emerald-bright);font-size:0.72rem;letter-spacing:0.1em">PINNED SUBSYSTEM // ' + spec.code + '</span>' +
            '<h3 style="margin-top:4px;font-family:var(--font-display);font-size:1.42rem;">' + spec.name + '</h3>' +
          '</div>' +
          '<button class="mini-btn" id="closeSpecBtn">CLOSE [ESC]</button>' +
        '</div>' +
        '<div class="spec-tabs">' +
          '<button class="mini-btn active" data-stab="overview">OVERVIEW</button>' +
          '<button class="mini-btn" data-stab="contract">RUNTIME CONTRACT</button>' +
          '<button class="mini-btn" data-stab="bench">BENCHMARKS</button>' +
        '</div>' +
        '<div id="specTabBody"><p style="color:var(--text-secondary);font-size:0.95rem;">' + spec.summary + '</p></div>' +
        '<div class="spec-metrics">' +
          spec.metrics.map(function (m) {
            return '<div class="spec-metric"><div class="kpi-label">' + m.k + '</div><div class="mono" style="color:var(--cyan-bright);font-weight:700;">' + m.v + '</div></div>';
          }).join("") +
        '</div>';

      const tabBody = document.getElementById("specTabBody");
      drawer.querySelectorAll("[data-stab]").forEach(function (btn) {
        btn.addEventListener("click", function () {
          drawer.querySelectorAll("[data-stab]").forEach(function (b) { b.classList.remove("active"); });
          btn.classList.add("active");
          if (btn.dataset.stab === "overview") {
            tabBody.innerHTML = '<p style="color:var(--text-secondary);font-size:0.95rem;">' + spec.summary + '</p>';
          } else if (btn.dataset.stab === "contract") {
            tabBody.innerHTML = '<pre class="hs-code" style="margin-top:0;white-space:pre-wrap">' + spec.syscallSpec + '</pre>';
          } else {
            tabBody.innerHTML = '<div class="hs-code" style="margin-top:0;color:var(--cyan-bright)">' + spec.benchmarks + '</div>';
          }
        });
      });

      const closeBtn = document.getElementById("closeSpecBtn");
      if (closeBtn) {
        closeBtn.addEventListener("click", function () {
          drawer.classList.remove("open");
          list.querySelectorAll(".arch-row").forEach(function (r) { r.classList.remove("is-pinned"); });
        });
      }
    }

    list.querySelectorAll(".arch-row").forEach(function (row) {
      const spec = ARCH_SPECS.find(function (s) { return s.id === row.dataset.spec; });
      row.addEventListener("mouseenter", function () {
        if (!spec || reducedMotion || !screen) return;
        hoverActive = true;
        screenTitle.textContent = spec.miniTitle;
        screenBody.innerHTML = buildHoverScreenUI(spec);
        screen.classList.add("visible");
      });
      row.addEventListener("mouseleave", function () {
        hoverActive = false;
        if (screen) screen.classList.remove("visible");
      });
      row.addEventListener("click", function () { openSpec(row.dataset.spec); });
      row.addEventListener("keydown", function (e) {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          openSpec(row.dataset.spec);
        }
      });
    });
  }

  /* 7. Dual-Layer Contextual Cursor + Velocity-Skewed Hover Screen Loop */
  function initCursorAndScrollLoop() {
    const dot = document.getElementById("cursorDot");
    const ring = document.getElementById("cursorRing");
    const label = document.getElementById("cursorLabel");
    const screen = document.getElementById("hoverScreen");
    const progress = document.getElementById("scrollProgress");

    window.addEventListener("mousemove", function (e) {
      pointerX = e.clientX;
      pointerY = e.clientY;
    }, { passive: true });

    document.addEventListener("mouseover", function (e) {
      if (!ring) return;
      const labeled = e.target.closest("[data-cursor]");
      const interactive = e.target.closest("a, button, .arch-row, .bento-card, .hm-cell");
      if (labeled && label) {
        label.textContent = labeled.dataset.cursor;
        ring.classList.add("has-label");
        ring.classList.remove("is-hover");
      } else {
        ring.classList.remove("has-label");
        ring.classList.toggle("is-hover", Boolean(interactive));
      }
    });

    window.addEventListener("scroll", function () {
      if (!progress) return;
      const max = document.documentElement.scrollHeight - window.innerHeight;
      const pct = max > 0 ? (window.scrollY / max) * 100 : 0;
      progress.style.width = pct.toFixed(2) + "%";
    }, { passive: true });

    // Scroll Reveal Observer
    if ("IntersectionObserver" in window) {
      const io = new IntersectionObserver(function (entries) {
        entries.forEach(function (ent) {
          if (ent.isIntersecting) {
            ent.target.classList.add("in-view");
            io.unobserve(ent.target);
          }
        });
      }, { threshold: 0.1 });
      document.querySelectorAll(".reveal").forEach(function (el) { io.observe(el); });
    } else {
      document.querySelectorAll(".reveal").forEach(function (el) { el.classList.add("in-view"); });
    }

    function tick() {
      if (!reducedMotion) {
        const vx = pointerX - prevPointerX;
        prevPointerX = pointerX;

        if (dot) {
          dot.style.transform = "translate3d(" + pointerX + "px," + pointerY + "px,0)";
        }
        ringX += (pointerX - ringX) * 0.18;
        ringY += (pointerY - ringY) * 0.18;
        if (ring) {
          ring.style.transform = "translate3d(" + ringX.toFixed(1) + "px," + ringY.toFixed(1) + "px,0)";
        }

        if (screen && hoverActive) {
          const targetX = Math.min(pointerX + 28, window.innerWidth - 418);
          const targetY = Math.max(82, Math.min(pointerY - 96, window.innerHeight - 255));
          screenX += (targetX - screenX) * 0.14;
          screenY += (targetY - screenY) * 0.14;
          const targetTilt = Math.max(-5, Math.min(5, vx * 0.22));
          screenTilt += (targetTilt - screenTilt) * 0.14;
          screen.style.transform = "translate3d(" + screenX.toFixed(1) + "px," + screenY.toFixed(1) + "px,0) rotate(" + screenTilt.toFixed(2) + "deg) scale(1)";
        }
      }
      requestAnimationFrame(tick);
    }
    requestAnimationFrame(tick);
  }

  /* Live Bento Micro-Ticker */
  function initBentoMicroTicker() {
    const el = document.getElementById("bentoHexStream");
    if (!el) return;
    const hooks = [
      "ebpf_94a2c :: sys_enter_connect -> ALLOW (3.2ms)",
      "ebpf_71f0e :: sys_enter_openat  -> VERIFIED (2.8ms)",
      "ebpf_55c1a :: pqc_mlkem_verify  -> PASS (1.4ms)",
      "ebpf_88b9d :: token_guard_hop   -> NOMINAL (0.9ms)"
    ];
    let i = 0;
    setInterval(function () {
      i = (i + 1) % hooks.length;
      el.textContent = hooks[i];
    }, 2400);
  }

  return {
    init: function () {
      initReducedMotion();
      initNeuralCanvas();
      initKineticHero();
      initCyberDecodeLinks();
      initMagneticButtons();
      initSpotlightBento();
      renderArchList();
      initCursorAndScrollLoop();
      initBentoMicroTicker();
    },
    toggleReducedMotion: function () {
      applyReducedMotion(!reducedMotion, true);
    }
  };
})();
