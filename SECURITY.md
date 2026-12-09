# Security Policy

## Reporting a Vulnerability

If you discover a security vulnerability in this repository, please report it privately by email to [info@commandlinecoding.in](mailto:info@commandlinecoding.in). Please do not open a public issue. We appreciate responsible disclosure and will acknowledge your report as soon as possible.

## Scope

Reports are especially welcome for:

- The Django API (`backend/`): authentication, JWT handling, OAuth and settings
- The React client (`frontend/`): token storage and anything that could expose what a user types
- The build and deployment workflows (`.github/workflows/`)

Fashio is in early development and the API is not deployed. Known gaps are listed under [Known limitations](README.md#known-limitations); in addition, there is no rate limiting or password strength check yet, and the frontend keeps tokens in `localStorage`.

Thank you for helping to keep Fashio secure!
