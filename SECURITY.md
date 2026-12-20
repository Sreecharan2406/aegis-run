# Security Policy

## Scope

**AEGIS.RUN** is a client-side static frontend reference control plane with zero backend persistence or credential storage. All agent telemetry, eBPF traces, and fault injections run locally inside the browser sandbox.

## Reporting a Vulnerability

If you discover a cross-site scripting (XSS) vector, unsafe DOM injection, header misconfiguration, or dependency issue:

1. **Do not** open a public GitHub Issue with exploit details.
2. Report it privately via GitHub's **Security -> Report a vulnerability** advisory flow on `Sreecharan2406/aegis-run`.
3. Include clear reproduction steps, browser/OS version, and potential impact.

We aim to acknowledge valid reports within 72 hours and ship a verified fix promptly.
