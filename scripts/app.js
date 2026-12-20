/* ==========================================================================
   AEGIS.RUN v2.0 — Release Matrix, Interactive Heatmap & Keyboard Cmd+K
   ========================================================================== */
window.AEGIS = window.AEGIS || {};

(function () {
  const RELEASES = [
    { ver: "v1.0", name: "Core Control Plane", category: "core", scope: "Kinetic UI, Hover Screens, 6-Agent Sandbox, Policy Studio", status: "Shipped" },
    { ver: "v1.1", name: "Modular Architecture", category: "core", scope: "Decoupled tokens.css, layout.css, motion.js, sandbox.js, policy.js", status: "Shipped" },
    { ver: "v1.2", name: "Compliance Profiles", category: "policy", scope: "Zero-Trust, FinOps Strict & Research presets + Policy Health Ring", status: "Shipped" },
    { ver: "v2.0", name: "Kinetic Ultra UX", category: "ux", scope: "Neural Canvas Mesh, Hover-Wave Hero Text, 3D Tilt Bento, Velocity Hover Screens, Fleet Waveform & Chaos Drill", status: "Shipped" },
    { ver: "v2.1", name: "Incident Replay Timeline", category: "sandbox", scope: "Scrubbable anomaly timeline & Markdown/JSON post-mortem exports", status: "Next" },
    { ver: "v2.2", name: "Edge PWA & OpenGraph", category: "core", scope: "Offline service worker, Web App Manifest & dynamic OG previews", status: "Planned" }
  ];

  let toastTimer = null;
  window.AEGIS.toast = function (msg) {
    const el = document.getElementById("toast");
    if (!el) return;
    el.textContent = msg;
    el.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () {
      el.classList.remove("show");
    }, 2400);
  };

  function renderReleases(filter) {
    const body = document.getElementById("releaseTableBody");
    if (!body) return;
    const rows = RELEASES.filter(function (r) {
      return filter === "all" || r.category === filter;
    });
    body.innerHTML = rows.map(function (r) {
      const cls = r.status === "Shipped" ? "status-nominal" : (r.status === "Next" ? "status-throttled" : "");
      return (
        "<tr>" +
          '<td class="mono" style="font-weight:700;color:var(--cyan-bright)">' + r.ver + "</td>" +
          '<td style="font-weight:600">' + r.name + "</td>" +
          '<td style="color:var(--text-secondary)">' + r.scope + "</td>" +
          '<td><span class="status-pill ' + cls + '">' + r.status.toUpperCase() + "</span></td>" +
        "</tr>"
      );
    }).join("");
  }

  function initHeatmap() {
    const grid = document.getElementById("heatmapGrid");
    const info = document.getElementById("heatmapInfo");
    if (!grid) return;
    const cells = 182;
    let totalCommits = 0;
    let html = "";
    for (let i = 0; i < cells; i++) {
      const seed = (i * 23 + 11) % 19;
      const lvl = seed > 14 ? 4 : (seed > 10 ? 3 : (seed > 6 ? 2 : (seed > 2 ? 1 : 0)));
      const commits = lvl === 0 ? 0 : lvl * 2 + (i % 3);
      totalCommits += commits;
      html += '<div class="hm-cell hm-l' + lvl + '" data-day="' + (cells - i) + '" data-commits="' + commits + '"></div>';
    }
    grid.innerHTML = html;
    if (info) info.textContent = totalCommits + " commits across 26 weeks · hover any square";
    grid.addEventListener("mouseover", function (e) {
      const cell = e.target.closest(".hm-cell");
      if (!cell || !info) return;
      info.textContent = cell.dataset.commits + " containment commits · " + cell.dataset.day + " days ago";
    });
  }

  function initCommandPalette() {
    const backdrop = document.getElementById("cmdBackdrop");
    const input = document.getElementById("cmdInput");
    const list = document.getElementById("cmdList");
    const openBtn = document.getElementById("cmdOpenBtn");
    if (!backdrop || !input || !list) return;

    const commands = [
      { label: "Jump to 2027 Core Architecture (Floating Hover Screens)", hint: "SECTION", run: function () { location.hash = "#architecture"; } },
      { label: "Jump to Live Containment Sandbox", hint: "SECTION", run: function () { location.hash = "#sandbox"; } },
      { label: "Inject ANOM-02: Runaway Token Loop", hint: "WARNING", run: function () { location.hash = "#sandbox"; window.AEGIS.Sandbox.injectAnomaly("loop"); } },
      { label: "Inject ANOM-03: Unauthorized Prod Push", hint: "CRITICAL", run: function () { location.hash = "#sandbox"; window.AEGIS.Sandbox.injectAnomaly("prod"); } },
      { label: "Pull / Reset Global Circuit Breaker", hint: "FAILSAFE", run: function () { window.AEGIS.Sandbox.toggleCircuitBreaker(); } },
      { label: "Export Policy-as-Code Artifact", hint: "EXPORT", run: function () { window.AEGIS.Policy.downloadPolicy(); } },
      { label: "Toggle Reduced Motion Accessibility Mode", hint: "A11Y", run: function () { window.AEGIS.Motion.toggleReducedMotion(); } }
    ];

    let activeIdx = 0;
    let current = commands.slice();

    function renderList(q) {
      const term = (q || "").toLowerCase();
      current = commands.filter(function (c) { return c.label.toLowerCase().includes(term); });
      if (activeIdx >= current.length) activeIdx = 0;
      list.innerHTML = current.map(function (c, i) {
        return '<li class="' + (i === activeIdx ? "is-active" : "") + '" data-idx="' + i + '"><span>' + c.label + '</span><span class="mono" style="color:var(--text-muted);font-size:0.7rem">' + c.hint + '</span></li>';
      }).join("");
      list.querySelectorAll("li").forEach(function (li) {
        li.addEventListener("click", function () {
          current[Number(li.dataset.idx)].run();
          close();
        });
      });
    }

    function open() {
      backdrop.classList.add("open");
      input.value = "";
      activeIdx = 0;
      renderList("");
      input.focus();
    }

    function close() {
      backdrop.classList.remove("open");
    }

    if (openBtn) openBtn.addEventListener("click", open);
    backdrop.addEventListener("click", function (e) { if (e.target === backdrop) close(); });
    input.addEventListener("input", function () { activeIdx = 0; renderList(input.value); });
    input.addEventListener("keydown", function (e) {
      if (e.key === "ArrowDown") {
        e.preventDefault();
        activeIdx = (activeIdx + 1) % Math.max(1, current.length);
        renderList(input.value);
      } else if (e.key === "ArrowUp") {
        e.preventDefault();
        activeIdx = (activeIdx - 1 + Math.max(1, current.length)) % Math.max(1, current.length);
        renderList(input.value);
      } else if (e.key === "Enter" && current[activeIdx]) {
        e.preventDefault();
        current[activeIdx].run();
        close();
      }
    });

    document.addEventListener("keydown", function (e) {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        backdrop.classList.contains("open") ? close() : open();
      } else if (e.key === "Escape") {
        close();
        const drawer = document.getElementById("specDrawer");
        if (drawer) drawer.classList.remove("open");
      }
    });
  }

  document.addEventListener("DOMContentLoaded", function () {
    window.AEGIS.Motion.init();
    window.AEGIS.Sandbox.init();
    window.AEGIS.Policy.init();
    renderReleases("all");
    initHeatmap();
    initCommandPalette();

    document.querySelectorAll("[data-rel-filter]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        document.querySelectorAll("[data-rel-filter]").forEach(function (b) { b.classList.remove("active"); });
        btn.classList.add("active");
        renderReleases(btn.dataset.relFilter);
      });
    });
  });
})();
