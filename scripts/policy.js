/* ==========================================================================
   AEGIS.RUN v2.0 — Policy-as-Code Studio (Health Score Ring + Highlighted Compiler)
   ========================================================================== */
window.AEGIS = window.AEGIS || {};

window.AEGIS.Policy = (function () {
  const PRESETS = {
    zerotrust: {
      name: "production-zero-trust",
      maxTokensPerMinute: 12000,
      autoThrottleOnSpike: true,
      blockUnauthorizedProdWrites: true,
      enforcePostQuantumTLS: true,
      autoQuarantineCritical: true,
      globalCircuitBreakerArmed: true
    },
    finops: {
      name: "finops-strict-budget",
      maxTokensPerMinute: 4500,
      autoThrottleOnSpike: true,
      blockUnauthorizedProdWrites: true,
      enforcePostQuantumTLS: false,
      autoQuarantineCritical: true,
      globalCircuitBreakerArmed: true
    },
    sandbox: {
      name: "research-sandbox",
      maxTokensPerMinute: 25000,
      autoThrottleOnSpike: true,
      blockUnauthorizedProdWrites: false,
      enforcePostQuantumTLS: false,
      autoQuarantineCritical: false,
      globalCircuitBreakerArmed: true
    }
  };

  let state = Object.assign({}, PRESETS.zerotrust);
  let format = "json";

  function buildSchema() {
    return {
      apiVersion: "aegis.run/v1alpha1",
      kind: "AgentContainmentPolicy",
      metadata: {
        name: state.name,
        environment: "prod-edge"
      },
      spec: {
        budgets: {
          maxTokensPerMinute: Number(state.maxTokensPerMinute),
          autoThrottleOnSpike: Boolean(state.autoThrottleOnSpike)
        },
        security: {
          blockUnauthorizedProdWrites: Boolean(state.blockUnauthorizedProdWrites),
          enforcePostQuantumTLS: Boolean(state.enforcePostQuantumTLS),
          cipherFloor: state.enforcePostQuantumTLS ? "ML-KEM-768" : "TLS-1.3-STANDARD"
        },
        containment: {
          autoQuarantineCritical: Boolean(state.autoQuarantineCritical),
          globalCircuitBreakerArmed: Boolean(state.globalCircuitBreakerArmed)
        }
      }
    };
  }

  function toYaml(s) {
    return [
      "apiVersion: " + s.apiVersion,
      "kind: " + s.kind,
      "metadata:",
      "  name: " + s.metadata.name,
      "  environment: " + s.metadata.environment,
      "spec:",
      "  budgets:",
      "    maxTokensPerMinute: " + s.spec.budgets.maxTokensPerMinute,
      "    autoThrottleOnSpike: " + s.spec.budgets.autoThrottleOnSpike,
      "  security:",
      "    blockUnauthorizedProdWrites: " + s.spec.security.blockUnauthorizedProdWrites,
      "    enforcePostQuantumTLS: " + s.spec.security.enforcePostQuantumTLS,
      "    cipherFloor: " + s.spec.security.cipherFloor,
      "  containment:",
      "    autoQuarantineCritical: " + s.spec.containment.autoQuarantineCritical,
      "    globalCircuitBreakerArmed: " + s.spec.containment.globalCircuitBreakerArmed
    ].join("\n");
  }

  function computeScore() {
    let score = 20;
    if (state.maxTokensPerMinute <= 15000) score += 12;
    if (state.autoThrottleOnSpike) score += 14;
    if (state.blockUnauthorizedProdWrites) score += 18;
    if (state.enforcePostQuantumTLS) score += 14;
    if (state.autoQuarantineCritical) score += 12;
    if (state.globalCircuitBreakerArmed) score += 10;
    return Math.min(100, score);
  }

  function updateScoreRing() {
    const score = computeScore();
    const valEl = document.getElementById("policyScoreVal");
    const gradeEl = document.getElementById("policyScoreGrade");
    const circle = document.getElementById("policyScoreCircle");
    const circ = 2 * Math.PI * 24;
    if (valEl) valEl.textContent = score + "%";
    if (circle) {
      circle.style.strokeDasharray = circ.toFixed(1);
      circle.style.strokeDashoffset = (circ * (1 - score / 100)).toFixed(1);
      circle.style.stroke = score >= 85 ? "#10b981" : (score >= 60 ? "#f59e0b" : "#f43f5e");
    }
    if (gradeEl) {
      gradeEl.textContent = score >= 90 ? "ZERO-TRUST HARDENED" : (score >= 70 ? "PRODUCTION STANDARD" : "PERMISSIVE SANDBOX");
    }
  }

  function formatWithLines(text, isJson) {
    return text.split("\n").map(function (line, idx) {
      let hl = line;
      if (isJson) {
        hl = line.replace(/("(\\u[a-zA-Z0-9]{4}|\\[^u]|[^\\"])*"(\s*:)?|\b(true|false|null)\b|-?\d+)/g, function (m) {
          let cls = "tok-num";
          if (/^"/.test(m)) cls = /:$/.test(m) ? "tok-key" : "tok-str";
          else if (/true|false|null/.test(m)) cls = "tok-bool";
          return '<span class="' + cls + '">' + m + '</span>';
        });
      } else {
        hl = line.replace(/^(\s*[a-zA-Z0-9_-]+:)(.*)$/, function (_, k, v) {
          let valSpan = v;
          if (/^\s*(true|false)$/.test(v)) valSpan = '<span class="tok-bool">' + v + '</span>';
          else if (/^\s*\d+$/.test(v)) valSpan = '<span class="tok-num">' + v + '</span>';
          else if (v.trim()) valSpan = '<span class="tok-str">' + v + '</span>';
          return '<span class="tok-key">' + k + '</span>' + valSpan;
        });
      }
      return '<span class="tok-ln">' + (idx + 1) + '</span>' + hl;
    }).join("\n");
  }

  function syncInputs() {
    const map = {
      polTokenLimit: state.maxTokensPerMinute,
      polAutoThrottle: state.autoThrottleOnSpike,
      polBlockProd: state.blockUnauthorizedProdWrites,
      polPqc: state.enforcePostQuantumTLS,
      polAutoQuarantine: state.autoQuarantineCritical,
      polBreakerArmed: state.globalCircuitBreakerArmed
    };
    Object.keys(map).forEach(function (id) {
      const el = document.getElementById(id);
      if (!el) return;
      if (el.type === "checkbox") el.checked = Boolean(map[id]);
      else el.value = map[id];
    });
    const label = document.getElementById("polTokenLimitVal");
    if (label) label.textContent = Number(state.maxTokensPerMinute).toLocaleString() + " tok/min";
  }

  function render() {
    const out = document.getElementById("policyOutput");
    const schema = buildSchema();
    const raw = format === "json" ? JSON.stringify(schema, null, 2) : toYaml(schema);
    if (out) out.innerHTML = formatWithLines(raw, format === "json");
    document.querySelectorAll("[data-pol-fmt]").forEach(function (btn) {
      btn.classList.toggle("active", btn.dataset.polFmt === format);
    });
    updateScoreRing();
  }

  function downloadPolicy() {
    const schema = buildSchema();
    const content = format === "json" ? JSON.stringify(schema, null, 2) : toYaml(schema);
    const filename = format === "json" ? "aegis.policy.json" : "aegis.policy.yaml";
    const blob = new Blob([content], { type: "application/octet-stream" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    a.remove();
    URL.revokeObjectURL(url);
    if (window.AEGIS.toast) window.AEGIS.toast("Exported " + filename);
  }

  function copyPolicy() {
    const schema = buildSchema();
    const raw = format === "json" ? JSON.stringify(schema, null, 2) : toYaml(schema);
    if (navigator.clipboard) {
      navigator.clipboard.writeText(raw).then(function () {
        if (window.AEGIS.toast) window.AEGIS.toast("Policy (" + format.toUpperCase() + ") copied");
      });
    }
  }

  return {
    init: function () {
      const bindings = [
        ["polTokenLimit", "maxTokensPerMinute", "number"],
        ["polAutoThrottle", "autoThrottleOnSpike", "bool"],
        ["polBlockProd", "blockUnauthorizedProdWrites", "bool"],
        ["polPqc", "enforcePostQuantumTLS", "bool"],
        ["polAutoQuarantine", "autoQuarantineCritical", "bool"],
        ["polBreakerArmed", "globalCircuitBreakerArmed", "bool"]
      ];
      bindings.forEach(function (b) {
        const el = document.getElementById(b[0]);
        if (!el) return;
        el.addEventListener("input", function () {
          state[b[1]] = b[2] === "bool" ? el.checked : Number(el.value);
          syncInputs();
          render();
        });
      });

      document.querySelectorAll("[data-preset]").forEach(function (btn) {
        btn.addEventListener("click", function () {
          const p = PRESETS[btn.dataset.preset];
          if (!p) return;
          state = Object.assign({}, p);
          syncInputs();
          render();
          if (window.AEGIS.toast) window.AEGIS.toast("Loaded preset: " + p.name);
        });
      });

      document.querySelectorAll("[data-pol-fmt]").forEach(function (btn) {
        btn.addEventListener("click", function () {
          format = btn.dataset.polFmt;
          render();
        });
      });

      const copyBtn = document.getElementById("copyPolicyBtn");
      if (copyBtn) copyBtn.addEventListener("click", copyPolicy);
      const dlBtn = document.getElementById("downloadPolicyBtn");
      if (dlBtn) dlBtn.addEventListener("click", downloadPolicy);

      syncInputs();
      render();
    },
    downloadPolicy: downloadPolicy
  };
})();
