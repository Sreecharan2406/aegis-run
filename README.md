<div align="center">

  <a href="https://aegis-run.vercel.app">
    <picture>
      <source media="(prefers-color-scheme: dark)" srcset="./assets/hero-dark.svg" />
      <source media="(prefers-color-scheme: light)" srcset="./assets/hero-light.svg" />
      <img alt="AEGIS.RUN — Autonomous AI Agent Governance, Containment and Observability Control Plane" src="./assets/hero-dark.svg" width="100%" />
    </picture>
  </a>

  <br /><br />

  <p>
    <a href="https://aegis-run.vercel.app"><img src="https://img.shields.io/badge/LIVE_DEMO-VERCEL_EDGE-0B1324?style=flat-square&logo=vercel&logoColor=10B981&labelColor=04070D" alt="Live Demo on Vercel" /></a>
    <a href="https://github.com/Sreecharan2406/aegis-run/blob/main/LICENSE"><img src="https://img.shields.io/github/license/Sreecharan2406/aegis-run?style=flat-square&color=10B981&labelColor=04070D" alt="MIT License" /></a>
    <img src="https://img.shields.io/badge/DEPENDENCIES-ZERO-38BDF8?style=flat-square&labelColor=04070D" alt="Zero Dependencies" />
    <img src="https://img.shields.io/badge/MOTION-60FPS_KINETIC_UI-818CF8?style=flat-square&labelColor=04070D" alt="60fps Kinetic UI" />
    <a href="https://github.com/Sreecharan2406/aegis-run/commits/main"><img src="https://img.shields.io/github/last-commit/Sreecharan2406/aegis-run?style=flat-square&color=6366F1&labelColor=04070D" alt="Last Commit" /></a>
  </p>

  <p>
    <strong><a href="https://aegis-run.vercel.app">Launch Control Plane ↗</a></strong>
    &nbsp;&nbsp;·&nbsp;&nbsp;
    <a href="#the-problem-we-model">Thesis</a>
    &nbsp;&nbsp;·&nbsp;&nbsp;
    <a href="#control-plane-showcase">Interface</a>
    &nbsp;&nbsp;·&nbsp;&nbsp;
    <a href="#architecture--motion-pipeline">Architecture</a>
    &nbsp;&nbsp;·&nbsp;&nbsp;
    <a href="#threat-model--fault-injection">Threat Model</a>
    &nbsp;&nbsp;·&nbsp;&nbsp;
    <a href="#engineering-specifications">Specs</a>
    &nbsp;&nbsp;·&nbsp;&nbsp;
    <a href="#roadmap">Roadmap</a>
  </p>

</div>

<br />

<img src="./assets/divider.svg" alt="" width="100%" />

## The Problem We Model

Autonomous AI agents have moved past read-only chat interfaces into **privileged execution loops**—issuing pull requests, mutating cloud state, querying internal databases, and calling metered APIs without continuous human oversight. Traditional prompt filters operate *before* execution and fail silently when multi-step tool chains drift, recurse, or attempt out-of-scope network egress.

**AEGIS.RUN** is a zero-dependency frontend reference control plane for **L7 Runtime Containment and AI Fleet Observability**. It pairs deterministic operational workflows—anomaly fault injection, per-agent quarantine, structured eBPF-style trace inspection, live Policy-as-Code compilation, and an atomic Global Circuit Breaker—with a 60fps kinetic interface engineered in pure HTML5, CSS3, and ES6+.

<br />

## Control Plane Showcase

<div align="center">
  <a href="https://aegis-run.vercel.app">
    <img src="./assets/control-plane-preview.svg" alt="AEGIS.RUN Live Containment Sandbox, Floating Hover Screen Viewport, and Policy-as-Code Studio" width="100%" />
  </a>
  <br />
  <sub>
    <em>AEGIS.RUN Control Plane: 6-Agent Containment Sandbox (left), Cursor-Tracked Floating Hover Screen with live eBPF JSON payload (top right), and real-time Policy-as-Code Compiler (bottom right).</em>
  </sub>
</div>

<br />

## Why AEGIS.RUN

| Capability Dimension | Static Prompt Guardrails | Generic APM Dashboards | **AEGIS.RUN Control Plane** |
| :--- | :---: | :---: | :---: |
| **Runtime Fault Injection** | None | External scripts only | **Built-in 4-vector simulator (`ANOM-01`..`04`)** |
| **Blast-Radius Isolation** | Request-level reject | Alert-only (passive) | **Per-agent Throttle/Quarantine + Global Breaker** |
| **Trace Visibility** | Text logs | Distributed HTTP spans | **Structured eBPF-style syscall & hook payloads** |
| **Policy Authoring** | Hardcoded YAML files | None | **Interactive Studio -> live JSON / YAML export** |
| **Interaction Model** | Static forms | Dense tables | **Cursor-tracked Hover Screens & 3D Spotlight UI** |
| **Build & Runtime Footprint** | Heavy SDK/proxy stack | Multi-MB SPA bundle | **0 npm dependencies · instant edge static load** |
| **Accessibility Contract** | Varies | Varies | **Persistent `localStorage` Reduced-Motion override** |

<br />

<img src="./assets/divider.svg" alt="" width="100%" />

## Core Modules

<table>
  <tr>
    <td width="50%" valign="top">
      <h3><code>01</code> Kinetic Typography &amp; Tactile Surfaces</h3>
      <p>Every interactive element responds with calibrated physics while staying strictly GPU-composited.</p>
      <ul>
        <li><strong>Hover-Reactive Kinetic Hero &amp; Neural Mesh:</strong> Interactive HTML5 Canvas particle mesh paired with per-letter elastic repulsion physics when sweeping your cursor across the headline.</li>
        <li><strong>Cyber-Decode Links:</strong> Deterministic character-scramble resolution on hover for navigation and actions.</li>
        <li><strong>Magnetic Split-Text Buttons:</strong> Vertical-roll typography paired with a fluid pointer follower.</li>
        <li><strong>3D Perspective-Tilt Spotlight Bento:</strong> Real <code>rotateX/rotateY</code> tilt physics, dual-layer radial border glow, and live animated micro-widgets.</li>
        <li><strong>Accessibility First:</strong> One-click <strong>Reduced Motion</strong> toggle persisted in <code>localStorage</code>.</li>
      </ul>
    </td>
    <td width="50%" valign="top">
      <h3><code>02</code> Cursor-Tracked Hover Screens</h3>
      <p>Spatial inspection for the <strong>2027 Core Architecture</strong> subsystem matrix.</p>
      <ul>
        <li><strong>Kinetic Row Displacement:</strong> Hovering any subsystem entry shifts typographic hierarchy smoothly.</li>
        <li><strong>Velocity-Tilting Floating Viewports:</strong> Spawns a cursor-tracked glassmorphic Hover Screen with inertial tilt rendering 5 distinct live animated mini-interfaces (eBPF feed, drift curve, PQC ring, policy diff, breaker node grid).</li>
        <li><strong>Pin-to-Inspect Drawers:</strong> Clicking any row locks open its full architectural spec drawer for uninterrupted reading.</li>
      </ul>
    </td>
  </tr>
  <tr>
    <td width="50%" valign="top">
      <h3><code>03</code> Live Containment Sandbox</h3>
      <p>Browser-native fleet simulator for stress-testing autonomous failure scenarios.</p>
      <ul>
        <li><strong>6 Autonomous Agents:</strong> Continuous telemetry covering token burn velocity, trust scores, and execution state.</li>
        <li><strong>Deterministic Fault Injection:</strong> Trigger <em>Prompt Drift</em>, <em>Runaway Token Loop</em>, <em>Unauthorized Prod Push</em>, or <em>Quantum Downgrade</em>.</li>
        <li><strong>Granular Mitigation:</strong> Inspect structured eBPF JSON traces, throttle, quarantine, restore, or trip the <strong>Global Circuit Breaker</strong>.</li>
      </ul>
    </td>
    <td width="50%" valign="top">
      <h3><code>04</code> Policy-as-Code Studio &amp; Release Matrix</h3>
      <p>Live guardrail authoring paired with transparent open-source cadence.</p>
      <ul>
        <li><strong>Real-Time Compiler:</strong> Toggle security and budget switches to emit valid <strong>JSON</strong> or <strong>YAML</strong> instantaneously.</li>
        <li><strong>Portable Policy Export:</strong> Copy to clipboard or download directly as <code>aegis.policy.json</code>.</li>
        <li><strong>Release &amp; Activity Tracker:</strong> Filterable module roadmap paired with an interactive contribution heatmap.</li>
      </ul>
    </td>
  </tr>
</table>

<br />

<img src="./assets/divider.svg" alt="" width="100%" />

## Architecture & Motion Pipeline

### Client-Side Signal & Rendering Pipeline

<div align="center">
  <img src="./assets/motion-pipeline.svg" alt="AEGIS.RUN Zero-Dependency Runtime and Kinetic Motion Pipeline" width="100%" />
</div>

### Agent Containment State Machine

```mermaid
stateDiagram-v2
    direction LR
    [*] --> Nominal: Agent Enrolled
    Nominal --> DriftDetected: Anomaly Injected / Policy Threshold Breached
    DriftDetected --> Throttled: Rate Limit Enforced
    DriftDetected --> Quarantined: Critical IAM / PQC Violation
    Throttled --> Nominal: Trace Verified &amp; Restored
    Throttled --> Quarantined: Escalated Burn / Egress Attempt
    Quarantined --> Nominal: Post-Audit Operator Restore
    Nominal --> CircuitOpen: Global Circuit Breaker Tripped
    Throttled --> CircuitOpen: Global Circuit Breaker Tripped
    Quarantined --> CircuitOpen: Global Circuit Breaker Tripped
    CircuitOpen --> Nominal: Fleet Reset Authorized
```

<br />

## Threat Model & Fault Injection

Each anomaly injector in the Live Containment Sandbox models a concrete failure vector observed in autonomous tool-calling systems:

| Incident Code | Failure Vector | Simulated Runtime Telemetry Signal | Severity | Containment Action |
| :--- | :--- | :--- | :---: | :--- |
| **`ANOM-01`** | **Prompt Drift** | Output schema divergence &amp; system-prompt boundary decay | `MEDIUM` | Throttle + eBPF Trace Inspection |
| **`ANOM-02`** | **Runaway Token Loop** | Recursive tool-call spike breaching per-minute budget ceiling | `HIGH` | Auto-Throttle -> Quarantine |
| **`ANOM-03`** | **Unauthorized Prod Push** | Out-of-scope write/egress attempt to `prod-k8s-api.internal:6443` | `CRITICAL` | Immediate `SIGSTOP` Quarantine |
| **`ANOM-04`** | **Quantum Downgrade** | Handshake fallback attempt below `ML-KEM-768` cipher floor | `CRITICAL` | Atomic Global Circuit Breaker |

<br />

<img src="./assets/divider.svg" alt="" width="100%" />

## Engineering Specifications

<details>
<summary><strong>1. Structured eBPF Runtime Trace Payload (JSON)</strong></summary>

Inspecting any agent in the Containment Sandbox surfaces deterministic runtime telemetry modeled on kernel syscall hooks:

```json
{
  "trace_id": "ebpf_94a2c8f10e",
  "timestamp": "2027-01-14T09:42:18.402Z",
  "agent": {
    "id": "agt-deploy-04",
    "role": "CI/CD Release Orchestrator",
    "state": "QUARANTINED"
  },
  "anomaly": {
    "code": "ANOM-03",
    "vector": "UNAUTHORIZED_PROD_PUSH",
    "confidence": 0.994
  },
  "runtime_hook": {
    "syscall": "connect_egress",
    "target": "prod-k8s-api.internal:6443",
    "action_taken": "SIGSTOP_CONTAINED",
    "containment_latency_ms": 8.4
  }
}
```

</details>

<details>
<summary><strong>2. Compiled Policy-as-Code Artifact (<code>aegis.policy.json</code> / YAML) &amp; CI Gate Usage</strong></summary>

Exported guardrails follow a clean declarative schema designed to slot into CI/CD verification checks or agent gateways:

```yaml
apiVersion: aegis.run/v1alpha1
kind: AgentContainmentPolicy
metadata:
  name: production-zero-trust
  environment: prod-edge
spec:
  budgets:
    maxTokensPerMinute: 12000
    autoThrottleOnSpike: true
  security:
    blockUnauthorizedProdWrites: true
    enforcePostQuantumTLS: true
    cipherFloor: ML-KEM-768
  containment:
    autoQuarantineCritical: true
    globalCircuitBreakerArmed: true
```

Example GitHub Actions policy validation gate using the downloaded artifact:

```yaml
- name: Verify AEGIS Containment Policy
  run: |
    jq -e '.security.blockUnauthorizedProdWrites == true and .security.enforcePostQuantumTLS == true' aegis.policy.json
```

</details>

<details>
<summary><strong>3. Kinetic Motion &amp; Accessibility Contract</strong></summary>

All pointer and scroll effects honor both the OS-level `prefers-reduced-motion` media query and the in-app persistent override:

| Surface | Default Kinetic Behavior | Reduced-Motion Fallback |
| :--- | :--- | :--- |
| Hero Headline | Character-split elastic spring entrance | Instant static opacity render |
| Navigation &amp; Action Links | Cyber-decode character scramble | Crisp color &amp; underline transition |
| Primary CTA Buttons | Magnetic pointer pull + split vertical roll | Standard subtle elevation |
| 2027 Architecture Rows | Cursor-following floating glassmorphic viewport | Direct click-to-open specification drawer |
| Bento Capability Grid | Pointer-tracked 3D radial spotlight | Clean static border accent |

</details>

<details>
<summary><strong>4. Performance Budget &amp; Zero-Build Engineering Profile</strong></summary>

| Metric / Constraint | Target Specification |
| :--- | :--- |
| **External Runtime Dependencies** | `0` npm packages, `0` client frameworks |
| **Build Step** | None — raw HTML5, CSS3 Custom Properties, Vanilla ES6+ |
| **Animation Compositing** | `transform` &amp; `opacity` only via `requestAnimationFrame` (zero layout thrashing) |
| **Edge Security Headers** | Enforced via `vercel.json` (`X-Content-Type-Options`, `X-Frame-Options`, `Referrer-Policy`) |
| **Asset Caching** | Immutable long-term cache headers on `/assets/*` SVGs |

</details>

<details>
<summary><strong>5. 60-Second Interactive QA Verification Protocol</strong></summary>

1. **Test Hover Screens:** Scroll to **2027 Core Architecture**, sweep across all 5 subsystem rows to verify live cursor-tracked mini-viewports, then click any row to pin its spec drawer.
2. **Inject Critical Faults:** Jump to **Live Containment Sandbox** and fire `ANOM-02` (**Runaway Token Loop**) and `ANOM-03` (**Unauthorized Prod Push**).
3. **Contain &amp; Audit:** Open the affected agent's **eBPF JSON Trace**, quarantine the agent, then pull and reset the **Global Circuit Breaker**.
4. **Compile &amp; Export:** In **Policy-as-Code Studio**, flip policy toggles, switch between **JSON** and **YAML**, and export `aegis.policy.json`.
5. **Audit Accessibility:** Enable **Reduced Motion**, reload the browser tab, and verify the preference persists cleanly from `localStorage`.

</details>

<br />

<img src="./assets/divider.svg" alt="" width="100%" />

## Quick Start & Edge Deployment

### Local Development (Zero Install)

```bash
git clone https://github.com/Sreecharan2406/aegis-run.git
cd aegis-run
npx serve .
```

> [!TIP]
> No Node.js installed? Run `python3 -m http.server 8080` or double-click `index.html` directly in any modern browser.

### One-Click Vercel Deployment

[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new/clone?repository-url=https%3A%2F%2Fgithub.com%2FSreecharan2406%2Faegis-run)

| Vercel Configuration | Setting |
| :--- | :--- |
| **Framework Preset** | `Other` |
| **Root Directory** | `./` |
| **Build Command** | *(leave empty)* |
| **Output Directory** | *(leave empty)* |
| **Security &amp; Cache Headers** | Automatically applied from `vercel.json` |

### Repository Topology

```text
aegis-run/
├── .github/
│   ├── ISSUE_TEMPLATE/
│   │   ├── bug_report.md               # Structured defect reporting template
│   │   └── feature_request.md          # Enhancement & RFC proposal template
│   └── pull_request_template.md        # PR checklist (including Reduced Motion QA)
├── assets/
│   ├── hero-dark.svg                   # Dark-theme adaptive animated SVG hero
│   ├── hero-light.svg                  # Light-theme adaptive animated SVG hero
│   ├── control-plane-preview.svg       # Vector UI showcase of Sandbox + Studio
│   ├── motion-pipeline.svg             # Zero-dependency runtime & motion diagram
│   ├── divider.svg                     # Subtle glowing section separator
│   └── favicon.svg                     # Brand hex-shield SVG favicon
├── styles/
│   ├── tokens.css                      # Design tokens & Reduced Motion contract
│   └── layout.css                      # Kinetic UI, Hover Screens & responsive layout
├── scripts/
│   ├── motion.js                       # Elastic hero, decode links, cursor & Hover Screens
│   ├── sandbox.js                      # 6-agent telemetry, fault injectors & eBPF traces
│   ├── policy.js                       # Live JSON/YAML compiler, presets & file export
│   └── app.js                          # Release matrix, contribution heatmap & Cmd+K
├── index.html                          # Modular semantic HTML5 control plane entry
├── vercel.json                         # Edge security headers & immutable asset caching
├── .gitignore                          # Clean static repository ignore rules
├── CONTRIBUTING.md                     # Contribution workflow & commit standards
├── SECURITY.md                         # Responsible vulnerability disclosure policy
├── LICENSE                             # MIT License
└── README.md                           # Flagship project documentation
```

<br />

## Roadmap

| Version | Milestone | Scope &amp; Deliverables | Status |
| :---: | :--- | :--- | :---: |
| **`v1.0`** | **Core Control Plane** | Kinetic UI, Floating Hover Screens, 6-Agent Containment Sandbox, Policy Studio, Reduced Motion contract | `Shipped` |
| **`v1.1`** | **Modular Architecture** | Decoupled `styles/` tokens/layout & `scripts/` motion, sandbox, policy, and `Cmd+K` modules | `Shipped` |
| **`v1.2`** | **Compliance Profiles** | One-click *Zero-Trust Prod*, *FinOps Strict*, and *Research Sandbox* live compiler presets | `Shipped` |
| **`v2.0`** | **Kinetic Ultra UX** | Neural Canvas Mesh, per-letter hover-wave typography, 3D tilt Bento, velocity Hover Screens, live Fleet Waveform &amp; Auto-Chaos Drill | `Shipped` |
| **`v2.1`** | **Incident Replay** | Scrubbable anomaly timeline recorder with exportable Markdown &amp; JSON post-mortem reports | `Next` |
| **`v1.4`** | **Command Palette** | `Cmd/Ctrl + K` keyboard navigation for instant fault injection, policy export, and circuit-breaker dispatch | `Shipped` |
| **`v1.5`** | **Edge PWA &amp; Metadata** | Web App Manifest, custom SVG favicon suite, and dynamic Open Graph social preview cards | `Backlog` |

<br />

## Governance & Community

- **Contributing:** Read [`CONTRIBUTING.md`](./CONTRIBUTING.md) for branching rules, Conventional Commits, and motion-accessibility QA requirements.
- **Security:** Review [`SECURITY.md`](./SECURITY.md) for responsible disclosure procedures and scope.
- **License:** Distributed under the [`MIT License`](./LICENSE).

<br />

<img src="./assets/divider.svg" alt="" width="100%" />

<div align="center">
  <sub>Engineered &amp; maintained by <a href="https://github.com/Sreecharan2406"><strong>@Sreecharan2406</strong></a> &nbsp;·&nbsp; Built for sub-second AI runtime containment</sub>
</div>
