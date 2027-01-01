# Security Policy

## Supported Versions

| Version | Supported |
| ------- | --------- |
| 1.0.x   | Yes       |

## Reporting a Vulnerability

Please do **not** open a public GitHub issue for security vulnerabilities.
Instead, report vulnerabilities privately via GitHub Security Advisories or by contacting the maintainer directly.

## Security Practices

- All PRs targeting `dev` and `main` pass through the RepoGuard Pre-Execution Security Gate.
- Local storage payloads are validated and sanitized against prototype pollution and malformed JSON.
- Operational logs redact sensitive keys (`token`, `password`, `secret`, `authorization`) and gate verbose output behind `__DEV__`.
