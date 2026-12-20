# Contributing to AEGIS.RUN

Thank you for contributing to **AEGIS.RUN**. Every improvement—from kinetic motion refinements to new autonomous anomaly simulations—helps strengthen this reference control plane.

## Engineering Principles

1. **Zero Build Overhead:** Keep the core runtime dependency-free (native HTML5, CSS3 Custom Properties, ES6+) unless an RFC explicitly approves a modular build pipeline.
2. **60fps Compositing Budget:** Animate only `transform` and `opacity` inside `requestAnimationFrame` loops; avoid layout-triggering reads/writes inside pointer handlers.
3. **Accessibility Is Non-Negotiable:** Every new kinetic effect must respect both `prefers-reduced-motion: reduce` and the persistent in-app **Reduced Motion** toggle.

## Workflow

1. Fork or branch from `main` using a clear slug:
   ```bash
   git checkout -b feat/command-palette
   ```
2. Keep commits scoped and follow [Conventional Commits](https://www.conventionalcommits.org/):
   - `feat:` — New control-plane capability, anomaly vector, or policy switch
   - `fix:` — Bug fix, layout correction, or state machine edge case
   - `perf:` — Frame-rate, memory, or paint optimization
   - `docs:` — README, SVG visual assets, or specification updates
   - `refactor:` — Modularization without changing observable behavior
3. Test locally in both default motion and **Reduced Motion** modes with zero console errors.
4. Open a Pull Request against `main` using the repository PR template.
